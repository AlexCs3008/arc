'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { LineMaterial, type LineMaterialParameters } from 'three/addons/lines/LineMaterial.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { layout, plateHeight, PLATE, type Architecture, type Vec3 } from '@/lib/architecture';
import { LAYER_HEX } from '@/lib/site';

export interface SceneState {
    selected: string | null;
    activeLink: string | null;
    visited: Set<string>;
    focus: Set<string> | null;
    apart: boolean;
    still: boolean;
    // Ink look only: every file's name at once, not only the ones that matter now.
    every?: boolean;
    // Ink look only: the links of the ritual being played, drawn as a faint hint.
    route?: Set<string>;
}

const INK = new THREE.Color('#25262b');
const GREY = new THREE.Color('#8a857a');
const ACTOR = '#5d5e66';
const GAP = { apart: 1.3, stacked: 0.3 };
const SEGMENTS = 32;

const colourOf = (layer: number | null) => new THREE.Color(layer === null ? ACTOR : LAYER_HEX[layer].mid);

function curve(a: Vec3, b: Vec3): THREE.QuadraticBezierCurve3 {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const mid = va.clone().add(vb).multiplyScalar(0.5);
    mid.y += 0.3 + va.distanceTo(vb) * 0.12;
    return new THREE.QuadraticBezierCurve3(va, mid, vb);
}

// The lab notebook look (notebook-preview.css) draws the same scene in ink on paper: unlit fills,
// pen strokes of a fixed width on screen, and an orthographic camera, so it reads as a drawing.
const PEN = new THREE.Color('#22201c');
const SHEET = new THREE.Color('#fbf8f1');
const NOTE_ACTOR = new THREE.Color('#615c52');
const NOTE_PLATE = 0.14;
// Room kept around the drawing, in CSS pixels: above it for the actors' names, at the side for air.
const ROOM = { top: 46, bottom: 22, side: 22 };
// How far the drawing turns: within 50 degrees either side of where it starts, and never so low
// that the plates are seen edge-on nor so high that they hide each other.
const TURN = {
    azimuth: (50 * Math.PI) / 180,
    minPolar: (60 * Math.PI) / 180,
    maxPolar: (80 * Math.PI) / 180,
};

interface Box {
    x0: number;
    y0: number;
    x1: number;
    y1: number;
}
const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

// Mixes in sRGB, as CSS color-mix does, so the plates match the drawn figures on other pages.
function mix(a: THREE.Color, b: THREE.Color, t: number): THREE.Color {
    const x = a.getRGB({ r: 0, g: 0, b: 0 }, THREE.SRGBColorSpace);
    const y = b.getRGB({ r: 0, g: 0, b: 0 }, THREE.SRGBColorSpace);
    return new THREE.Color().setRGB(
        x.r + (y.r - x.r) * t,
        x.g + (y.g - x.g) * t,
        x.b + (y.b - x.b) * t,
        THREE.SRGBColorSpace,
    );
}

// A shape's edges as pen strokes. A sketched stroke runs a little past its corners and bows a
// little, from a fixed seed, so the drawing looks hand-made and does not shimmer.
function strokes(shape: THREE.BufferGeometry, seed = 0): LineSegmentsGeometry {
    const edges = new THREE.EdgesGeometry(shape);
    const p = edges.getAttribute('position');
    const out: number[] = [];
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const d = new THREE.Vector3();
    const q = new THREE.Vector3();
    const prev = new THREE.Vector3();
    let s = seed * 7919 + 1;
    const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < p.count; i += 2) {
        a.fromBufferAttribute(p, i);
        b.fromBufferAttribute(p, i + 1);
        const length = a.distanceTo(b);
        const sketch = seed > 0 && length > 1;
        d.subVectors(b, a).normalize();
        if (sketch) {
            a.addScaledVector(d, -0.1 * rand());
            b.addScaledVector(d, 0.04 + 0.1 * rand());
        }
        const bow = sketch ? length * 0.005 * (rand() * 2 - 1) : 0;
        const steps = sketch ? 12 : 1;
        prev.copy(a);
        for (let k = 1; k <= steps; k++) {
            const t = k / steps;
            q.lerpVectors(a, b, t);
            q.y += bow * Math.sin(Math.PI * t);
            out.push(prev.x, prev.y, prev.z, q.x, q.y, q.z);
            prev.copy(q);
        }
    }
    edges.dispose();
    return new LineSegmentsGeometry().setPositions(out);
}

// Writes a curve into a stroke in place, so moving the layers allocates no new buffers. The
// running length along it is what a dashed stroke measures its dashes by.
function trace(geometry: LineSegmentsGeometry, points: THREE.Vector3[]) {
    const start = geometry.getAttribute('instanceStart') as THREE.InterleavedBufferAttribute;
    const along = geometry.getAttribute('instanceDistanceStart') as THREE.InterleavedBufferAttribute;
    const array = start.data.array as Float32Array;
    const lengths = along.data.array as Float32Array;
    let length = 0;
    for (let i = 0; i < points.length - 1; i++) {
        points[i].toArray(array, i * 6);
        points[i + 1].toArray(array, i * 6 + 3);
        lengths[i * 2] = length;
        length += points[i].distanceTo(points[i + 1]);
        lengths[i * 2 + 1] = length;
    }
    start.data.needsUpdate = true;
    along.data.needsUpdate = true;
}

// ARC's layers, files and agents in plain three.js (D-017): matte plates in the layer colours, and
// one HTML layer of labels placed by projecting each node every frame.
export default function ArchitectureScene({
    arch,
    state,
    onSelect,
    narrow,
    ink,
}: {
    arch: Architecture;
    state: SceneState;
    onSelect: (id: string) => void;
    narrow: boolean;
    // The lab notebook look: drawn in ink, with names shown only when they matter.
    ink: boolean;
}) {
    const host = useRef<HTMLDivElement>(null);
    const labels = useRef(new Map<string, HTMLElement>());
    const leaders = useRef(new Map<number, SVGLineElement>());
    // Ink on a phone: the layer names stand in a key under the drawing, not in a column beside it.
    const legend = useRef<HTMLDivElement>(null);
    // Ink: the leaders that join a name placed further out to its node.
    const ties = useRef(new Map<string, SVGLineElement>());
    const current = useRef(state);
    const select = useRef(onSelect);
    // Ink only: a layer picked from the layer names, and whether the view has been turned.
    const [picked, setPicked] = useState<number | null>(null);
    const [moved, setMoved] = useState(false);
    const pick = useRef(picked);
    // What the pointer or the keyboard is on, read by the animation loop without re-rendering.
    const near = useRef({
        layer: null as number | null,
        label: null as string | null,
        focus: null as string | null,
    });
    const resetView = useRef<() => void>(() => {});
    useEffect(() => {
        current.current = state;
        select.current = onSelect;
        pick.current = picked;
    });

    useEffect(() => {
        const el = host.current;
        if (!el) return;
        let live = true;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        el.prepend(renderer.domElement);

        const scene = new THREE.Scene();
        scene.add(new THREE.AmbientLight(0xffffff, 1.7));
        const sun = new THREE.DirectionalLight(0xffffff, 1.1);
        sun.position.set(4, 8, 6);
        scene.add(sun);

        const k = narrow ? 1.45 : 1;
        const camera = ink
            ? new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200)
            : new THREE.PerspectiveCamera(38, 1, 0.1, 200);
        // On a phone the plate labels sit left of the plates; the view moves left to make room.
        // In ink the camera's frame is shifted instead (fit, below), so it still turns about the stack.
        const dx = narrow && !ink ? -2.3 : 0;
        camera.position.set(6.5 * k + dx, 5.5 * k, 14.5 * k);
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(dx, 0.5, 0);
        controls.enablePan = false;
        controls.minDistance = 6;
        controls.maxDistance = 40;
        controls.enableDamping = !current.current.still;
        if (ink) {
            // An orthographic camera zooms instead of moving closer. The turn is kept within TURN,
            // so the plates stay a drawing of plates.
            controls.minZoom = 0.6;
            controls.maxZoom = 2.6;
            const home = Math.atan2(6.5, 14.5);
            controls.minAzimuthAngle = home - TURN.azimuth;
            controls.maxAzimuthAngle = home + TURN.azimuth;
            controls.minPolarAngle = TURN.minPolar;
            controls.maxPolarAngle = TURN.maxPolar;
            controls.saveState();
            const away = () =>
                camera.position.distanceToSquared(controls.position0) > 1e-4 ||
                Math.abs(camera.zoom - controls.zoom0) > 1e-3;
            controls.addEventListener('change', () => setMoved(away()));
            resetView.current = () => {
                // Spend any motion still damping out first, so the reset holds.
                controls.enableDamping = false;
                controls.update();
                controls.reset();
                controls.enableDamping = !current.current.still;
            };
        }

        let gap = current.current.apart ? GAP.apart : GAP.stacked;
        let positions = layout(arch, gap);

        // Every pen stroke needs the canvas size to keep its width in CSS pixels.
        const pens: LineMaterial[] = [];
        const pen = (linewidth: number, extra: LineMaterialParameters = {}) => {
            const m = new LineMaterial({ color: PEN, linewidth, ...extra });
            pens.push(m);
            return m;
        };

        const plateGeometry = new THREE.BoxGeometry(PLATE.width, ink ? NOTE_PLATE : 0.05, PLATE.depth);
        const plates = arch.layers.map((l) => {
            const group = new THREE.Group();
            const colour = new THREE.Color(LAYER_HEX[l.layer].mid);
            if (ink) {
                // Like the drawn stack: a pale top, full-colour edges, an ink outline. Colours per
                // vertex keep the fill one draw call (BoxGeometry builds its faces as +x, -x, +y, ...,
                // four vertices each, so 8 to 11 are the top); it sits a hair behind its outline so
                // the outline always wins.
                const fill = plateGeometry.clone();
                const top = mix(colour, SHEET, 0.3);
                const count = fill.getAttribute('position').count;
                const colours = new Float32Array(count * 3);
                for (let i = 0; i < count; i++) (i >= 8 && i < 12 ? top : colour).toArray(colours, i * 3);
                fill.setAttribute('color', new THREE.BufferAttribute(colours, 3));
                const sheet = new THREE.Mesh(
                    fill,
                    new THREE.MeshBasicMaterial({
                        vertexColors: true,
                        polygonOffset: true,
                        polygonOffsetFactor: 1,
                        polygonOffsetUnits: 1,
                    }),
                );
                const edge = pen(1.4);
                group.add(sheet, new LineSegments2(strokes(plateGeometry, l.layer + 1), edge));
                scene.add(group);
                return { layer: l.layer, group, sheet, edge };
            } else {
                group.add(
                    new THREE.Mesh(
                        plateGeometry,
                        new THREE.MeshLambertMaterial({
                            color: colour,
                            transparent: true,
                            opacity: 0.28,
                            depthWrite: false,
                        }),
                    ),
                    new THREE.LineSegments(
                        new THREE.EdgesGeometry(plateGeometry),
                        new THREE.LineBasicMaterial({ color: colour }),
                    ),
                );
            }
            scene.add(group);
            return { layer: l.layer, group, sheet: null, edge: null };
        });

        const shapes: Record<string, THREE.BufferGeometry> = {
            actor: new THREE.SphereGeometry(0.18, 24, 16),
            file: new THREE.BoxGeometry(0.24, 0.3, 0.05),
            folder: new THREE.BoxGeometry(0.32, 0.22, 0.12),
            command: new THREE.OctahedronGeometry(0.18),
        };
        const outlines: Record<string, LineSegmentsGeometry> = {};
        if (ink) for (const kind of ['file', 'folder', 'command']) outlines[kind] = strokes(shapes[kind]);
        const nodes = arch.nodes.map((n) => {
            if (ink) {
                // Paper shapes with an ink outline; a person is a circle, outlined by a slightly
                // larger ink sphere seen from behind. Drawn after the lines (renderOrder 2), so the
                // dashes of a line hidden by a plate never run across a node.
                const kind = shapes[n.kind] ? n.kind : 'file';
                const base = n.layer === null ? mix(NOTE_ACTOR, SHEET, 0.8) : SHEET.clone();
                const material = new THREE.MeshBasicMaterial({
                    color: base,
                    transparent: true,
                    polygonOffset: true,
                    polygonOffsetFactor: 1,
                    polygonOffsetUnits: 1,
                });
                const mesh = new THREE.Mesh(shapes[kind], material);
                mesh.userData.id = n.id;
                let outline: THREE.Color;
                let edge: THREE.Object3D;
                if (kind === 'actor') {
                    const ring = new THREE.MeshBasicMaterial({
                        color: PEN,
                        side: THREE.BackSide,
                        transparent: true,
                    });
                    edge = new THREE.Mesh(shapes.actor, ring);
                    edge.scale.setScalar(1.2);
                    outline = ring.color;
                } else {
                    const line = pen(1.2, { transparent: true });
                    edge = new LineSegments2(outlines[kind], line);
                    outline = line.color;
                }
                mesh.renderOrder = edge.renderOrder = 2;
                mesh.add(edge);
                scene.add(mesh);
                // Faded, a node sinks into its plate: paler than the plate, in diluted ink.
                const under = n.layer === null ? SHEET : mix(colourOf(n.layer), SHEET, 0.3);
                const faded = { fill: mix(under, SHEET, 0.45), line: mix(under, PEN, 0.3) };
                return { node: n, mesh, material, base, faded, outline };
            }
            const material = new THREE.MeshLambertMaterial({ color: colourOf(n.layer), transparent: true });
            const mesh = new THREE.Mesh(shapes[n.kind] ?? shapes.file, material);
            mesh.userData.id = n.id;
            scene.add(mesh);
            return { node: n, mesh, material, base: colourOf(n.layer), faded: null, outline: null };
        });

        const links = ink
            ? []
            : arch.links.map((l) => {
                  const geometry = new THREE.BufferGeometry();
                  geometry.setAttribute(
                      'position',
                      new THREE.BufferAttribute(new Float32Array((SEGMENTS + 1) * 3), 3),
                  );
                  const material = new THREE.LineBasicMaterial({
                      color: GREY,
                      transparent: true,
                      depthWrite: false,
                  });
                  const line = new THREE.Line(geometry, material);
                  scene.add(line);
                  return { link: l, line, geometry, material };
              });
        // In ink, a link is a pen stroke whose width and strength say how much it matters now.
        // Where a plate hides it, its twin carries on dashed, as hidden lines are drawn. Both come
        // after the plates and before the nodes (renderOrder 1).
        const strokesOf = (n: number, linewidth: number, extra: LineMaterialParameters = {}) => {
            const geometry = new LineSegmentsGeometry().setPositions(new Float32Array(n * 6));
            const line = new LineSegments2(
                geometry,
                pen(linewidth, { transparent: true, depthWrite: false, ...extra }),
            );
            line.computeLineDistances();
            // The points move with the layers, so a stale bounding sphere must not cull it.
            line.frustumCulled = false;
            line.renderOrder = 1;
            scene.add(line);
            return line;
        };
        const hiddenOf = (line: LineSegments2) => {
            const twin = new LineSegments2(
                line.geometry,
                pen(line.material.linewidth, {
                    transparent: true,
                    depthWrite: false,
                    depthFunc: THREE.GreaterDepth,
                    dashed: true,
                    dashSize: 0.09,
                    gapSize: 0.09,
                }),
            );
            twin.frustumCulled = false;
            twin.renderOrder = 1;
            scene.add(twin);
            return twin;
        };
        const inkLinks = ink
            ? arch.links.map((l) => {
                  const line = strokesOf(SEGMENTS, 1);
                  return { link: l, line, hidden: hiddenOf(line) };
              })
            : [];
        const placeLinks = () => {
            for (const { link, geometry } of links) {
                const a = positions[link.from];
                const b = positions[link.to];
                if (!a || !b) continue;
                const attr = geometry.getAttribute('position') as THREE.BufferAttribute;
                curve(a, b)
                    .getPoints(SEGMENTS)
                    .forEach((p, i) => attr.setXYZ(i, p.x, p.y, p.z));
                attr.needsUpdate = true;
                geometry.computeBoundingSphere();
            }
            for (const { link, line } of inkLinks) {
                const a = positions[link.from];
                const b = positions[link.to];
                if (a && b) trace(line.geometry, curve(a, b).getPoints(SEGMENTS));
            }
        };

        const tubeMaterial = new THREE.MeshBasicMaterial({ color: INK });
        let tube: THREE.Mesh | null = null;
        let tubeFor = '';
        const particleGeometry = new THREE.SphereGeometry(0.06, 12, 8);
        const particleMaterial = new THREE.MeshBasicMaterial({ color: INK });
        const particles = (ink ? [] : [0, 1, 2, 3]).map(() => {
            const m = new THREE.Mesh(particleGeometry, particleMaterial);
            scene.add(m);
            return m;
        });
        // In ink, the active link is a firm stroke with an arrowhead, and what moves along it is
        // a few short dashes of heavier ink.
        const DASHES = 4;
        let pointer: {
            stroke: LineSegments2;
            hidden: LineSegments2;
            dashes: LineSegments2;
            head: THREE.Mesh;
        } | null = null;
        if (ink) {
            const stroke = strokesOf(SEGMENTS, 2.4);
            // The moving ink shows even under a plate, so the eye can follow it through the layers.
            const dashes = strokesOf(DASHES, 5, { depthTest: false });
            const head = new THREE.Mesh(
                new THREE.ConeGeometry(0.075, 0.24, 16),
                new THREE.MeshBasicMaterial({ color: PEN, transparent: true }),
            );
            head.renderOrder = 2;
            scene.add(head);
            pointer = { stroke, hidden: hiddenOf(stroke), dashes, head };
            pointer.hidden.material.opacity = 0.6;
        }
        const dash = new THREE.Vector3();
        const up = new THREE.Vector3(0, 1, 0);

        const timer = new THREE.Timer();
        timer.connect(document);
        const v = new THREE.Vector3();
        let width = 0;
        let height = 0;

        // In ink, the frame is fitted to the drawing as it first stands, layers apart: the plates'
        // corners and the actors, seen from the starting view, measured once in view space.
        const span = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
        if (ink) {
            const probe = new THREE.OrthographicCamera();
            probe.position.copy(camera.position);
            probe.lookAt(controls.target);
            probe.updateMatrixWorld();
            const spread = layout(arch, GAP.apart);
            const points: THREE.Vector3[] = [];
            for (const l of arch.layers) {
                const y = plateHeight(arch, l.layer, GAP.apart);
                for (const sx of [-1, 1])
                    for (const sy of [-1, 1])
                        for (const sz of [-1, 1])
                            points.push(
                                new THREE.Vector3(
                                    (sx * PLATE.width) / 2,
                                    y + (sy * NOTE_PLATE) / 2,
                                    (sz * PLATE.depth) / 2,
                                ),
                            );
            }
            for (const n of arch.nodes) {
                const p = spread[n.id];
                if (n.layer === null && p) points.push(new THREE.Vector3(...p));
            }
            for (const p of points) {
                p.applyMatrix4(probe.matrixWorldInverse);
                span.x0 = Math.min(span.x0, p.x);
                span.x1 = Math.max(span.x1, p.x);
                span.y0 = Math.min(span.y0, p.y);
                span.y1 = Math.max(span.y1, p.y);
            }
        }
        // The layer names stand in a column at the left, or on a phone in a key along the bottom;
        // the drawing keeps clear of either.
        const key = ink && narrow;
        let gutter = 0;
        let floor = 0;
        const sizes = new Map<string, { w: number; h: number }>();
        const sizeOf = (id: string, label: HTMLElement) => {
            let size = sizes.get(id);
            if (!size) {
                size = { w: label.offsetWidth, h: label.offsetHeight };
                sizes.set(id, size);
            }
            return size;
        };
        const fit = (frame: THREE.OrthographicCamera) => {
            sizes.clear();
            floor = key ? (legend.current?.offsetHeight ?? 0) : 0;
            el.style.setProperty('--key', `${floor}px`);
            gutter = key
                ? 0
                : 12 +
                  Math.max(
                      0,
                      ...arch.layers.map((l) => {
                          const label = labels.current.get(`plate-${l.layer}`);
                          return label ? sizeOf(`plate-${l.layer}`, label).w : 0;
                      }),
                  );
            const left = key ? ROOM.side - 10 : gutter + ROOM.side + 12;
            const side = key ? ROOM.side - 10 : ROOM.side;
            const bottom = ROOM.bottom + floor;
            const scale = Math.min(
                (width - left - side) / (span.x1 - span.x0),
                (height - ROOM.top - bottom) / (span.y1 - span.y0),
            );
            // Place the middle of the drawing in the middle of the free paper.
            const x = left + (width - left - side) / 2;
            const y = ROOM.top + (height - ROOM.top - bottom) / 2;
            frame.left = (span.x0 + span.x1) / 2 - x / scale;
            frame.right = frame.left + width / scale;
            frame.top = (span.y0 + span.y1) / 2 + y / scale;
            frame.bottom = frame.top - height / scale;
        };

        const resize = () => {
            width = el.clientWidth;
            height = el.clientHeight;
            renderer.setSize(width, height);
            const aspect = width / Math.max(1, height);
            if (camera instanceof THREE.PerspectiveCamera) {
                camera.aspect = aspect;
            } else {
                fit(camera);
            }
            camera.updateProjectionMatrix();
            for (const m of pens) m.resolution.set(width, height);
        };
        const observer = new ResizeObserver(resize);
        observer.observe(el);
        resize();

        const project = (p: THREE.Vector3, label: HTMLElement | undefined, anchor = '-50%') => {
            if (!label) return;
            v.copy(p).project(camera);
            const hidden = v.z > 1;
            label.style.transform = `translate(${anchor}, -50%) translate(${((v.x + 1) / 2) * width}px, ${((1 - v.y) / 2) * height}px)`;
            label.style.visibility = hidden ? 'hidden' : '';
        };

        const raycaster = new THREE.Raycaster();
        let down = { x: 0, y: 0 };
        const onDown = (e: PointerEvent) => (down = { x: e.clientX, y: e.clientY });
        const onUp = (e: PointerEvent) => {
            if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 4) return;
            const r = renderer.domElement.getBoundingClientRect();
            raycaster.setFromCamera(
                new THREE.Vector2(
                    ((e.clientX - r.left) / r.width) * 2 - 1,
                    -((e.clientY - r.top) / r.height) * 2 + 1,
                ),
                camera,
            );
            // Not recursive: an ink outline is a child of its node and must not catch the click.
            const hit = raycaster.intersectObjects(
                nodes.map((n) => n.mesh),
                false,
            )[0];
            if (hit) select.current(hit.object.userData.id as string);
        };
        renderer.domElement.addEventListener('pointerdown', onDown);
        renderer.domElement.addEventListener('pointerup', onUp);

        // Ink: what the pointer is over in the drawing, found once a frame, never while dragging.
        const sheets = plates.flatMap((p) => (p.sheet ? [p.sheet] : []));
        const marks = nodes.map((n) => n.mesh);
        const sight = new THREE.Raycaster();
        const ndc = new THREE.Vector2();
        const hover = {
            at: null as THREE.Vector2 | null,
            node: null as string | null,
            layer: null as number | null,
        };
        const onMove = (e: PointerEvent) => {
            const r = renderer.domElement.getBoundingClientRect();
            hover.at =
                e.buttons === 0
                    ? new THREE.Vector2(
                          ((e.clientX - r.left) / r.width) * 2 - 1,
                          -((e.clientY - r.top) / r.height) * 2 + 1,
                      )
                    : null;
        };
        const onLeave = () => {
            hover.at = null;
            hover.node = null;
            hover.layer = null;
        };
        if (ink) {
            renderer.domElement.addEventListener('pointermove', onMove);
            renderer.domElement.addEventListener('pointerleave', onLeave);
            // Names are measured for the fit; measure again once the fonts have loaded.
            document.fonts?.ready.then(() => live && resize());
        }
        const sense = () => {
            if (!hover.at) return;
            sight.setFromCamera(hover.at, camera);
            const mark = sight.intersectObjects(marks, false)[0];
            const sheet = mark ? undefined : sight.intersectObjects(sheets, false)[0];
            hover.node = mark ? (mark.object.userData.id as string) : null;
            hover.layer = sheet ? (plates.find((p) => p.sheet === sheet.object)?.layer ?? null) : null;
            renderer.domElement.style.cursor = mark ? 'pointer' : '';
            hover.at = null;
        };
        // A node a plate hides, seen from where the camera now stands.
        const veiled = (mesh: THREE.Object3D) => {
            v.copy(mesh.position).project(camera);
            sight.setFromCamera(ndc.set(v.x, v.y), camera);
            const hit = sight.intersectObjects(sheets, false)[0];
            return hit !== undefined && hit.distance < sight.ray.origin.distanceTo(mesh.position) - 0.05;
        };
        const toScreen = (p: THREE.Vector3) => {
            v.copy(p).project(camera);
            return { x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height };
        };
        const corner = new THREE.Vector3();
        const ends = (ids: Iterable<string>) => {
            const out = new Set<string>();
            for (const id of ids) {
                const l = arch.links.find((x) => x.id === id);
                if (l) out.add(l.from).add(l.to);
            }
            return out;
        };

        // Ink: the layer names in their column, each led to its plate; then the names of the nodes
        // that matter now, placed so that no two overlap.
        // Every name is measured again when the size of the names changes with "Show every name".
        let every: boolean | undefined;
        const drawNames = (s: SceneState, shownLayers: Set<number>) => {
            if (s.every !== every) {
                every = s.every;
                el.toggleAttribute('data-every', Boolean(every));
                for (const id of [...sizes.keys()]) if (!id.startsWith('plate-')) sizes.delete(id);
            }
            // On a phone the key along the bottom is paper the names must keep clear of.
            const obstacles: Box[] = floor ? [{ x0: 0, y0: height - floor, x1: width, y1: height }] : [];
            for (const p of plates) if (p.edge) p.edge.linewidth = shownLayers.has(p.layer) ? 2.6 : 1.4;

            const rows = plates.map((p) => {
                // The plate's top corner furthest left on screen is where its leader ends.
                let ax = Infinity;
                let ay = 0;
                for (const [sx, sz] of [
                    [-1, -1],
                    [-1, 1],
                    [1, -1],
                    [1, 1],
                ]) {
                    corner.set(
                        (sx * PLATE.width) / 2,
                        p.group.position.y + NOTE_PLATE / 2,
                        (sz * PLATE.depth) / 2,
                    );
                    const at = toScreen(corner);
                    if (at.x < ax) {
                        ax = at.x;
                        ay = at.y;
                    }
                }
                return { p, ax, ay, y: ay };
            });
            rows.sort((a, b) => a.ay - b.ay);
            const row = 24;
            rows.forEach((r, i) => (r.y = Math.max(r.ay, i ? rows[i - 1].y + row : row / 2 + 4)));
            for (let i = rows.length - 1; i >= 0; i--)
                rows[i].y = Math.min(
                    rows[i].y,
                    i === rows.length - 1 ? height - row / 2 - 4 : rows[i + 1].y - row,
                );
            for (const r of key ? [] : rows) {
                const id = `plate-${r.p.layer}`;
                const label = labels.current.get(id);
                const line = leaders.current.get(r.p.layer);
                if (!label) continue;
                const { w, h } = sizeOf(id, label);
                label.style.transform = `translate(-100%, -50%) translate(${gutter}px, ${r.y}px)`;
                obstacles.push({ x0: gutter - w, y0: r.y - h / 2, x1: gutter, y1: r.y + h / 2 });
                if (line) {
                    const far = r.ax - 5 > gutter + 14;
                    line.style.visibility = far ? '' : 'hidden';
                    line.setAttribute('x1', String(gutter + 5));
                    line.setAttribute('y1', String(r.y));
                    line.setAttribute('x2', String(r.ax - 5));
                    line.setAttribute('y2', String(r.ay));
                }
            }

            // Who gets a name: the more it matters, the earlier it is placed, and a name that must
            // show is never dropped; any other name that would overlap one already placed is left out.
            const active = ends(s.activeLink ? [s.activeLink] : []);
            const past = ends(s.visited);
            const linked = new Set<string>();
            for (const l of arch.links)
                if (s.selected && (l.from === s.selected || l.to === s.selected))
                    linked.add(l.from).add(l.to);
            const wanted: { n: (typeof nodes)[number]; rank: number; must: boolean; tone: string }[] = [];
            for (const n of nodes) {
                const id = n.node.id;
                let rank = 0;
                let must = false;
                let tone = '';
                if (id === s.selected) [rank, must] = [100, true];
                else if (id === near.current.focus) [rank, must] = [99, true];
                else if (active.has(id)) [rank, must, tone] = [95, true, 'now'];
                else if (n.node.layer === null) [rank, must] = [90, true];
                else if (id === hover.node || id === near.current.label) rank = 85;
                else if (past.has(id)) [rank, tone] = [60, 'past'];
                else if (linked.has(id)) [rank, tone] = [55, 'past'];
                else if (n.node.layer !== null && shownLayers.has(n.node.layer)) rank = 50;
                else if (s.every) rank = 10;
                if (rank > 0 && (must || !veiled(n.mesh))) wanted.push({ n, rank, must, tone });
            }
            wanted.sort((a, b) => b.rank - a.rank);
            const shown = new Set<string>();
            const led = new Set<string>();
            for (const { n, must, tone } of wanted) {
                const id = n.node.id;
                const label = labels.current.get(id);
                if (!label) continue;
                const { w, h } = sizeOf(id, label);
                const at = toScreen(n.mesh.position);
                const r = n.node.layer === null ? 15 : 10;
                const d = r * 0.7;
                const spots = [
                    [at.x, at.y - r - h / 2],
                    [at.x, at.y + r + h / 2],
                    [at.x + r + w / 2, at.y],
                    [at.x - r - w / 2, at.y],
                    [at.x + d + w / 2, at.y - d - h / 2],
                    [at.x - d - w / 2, at.y - d - h / 2],
                    [at.x + d + w / 2, at.y + d + h / 2],
                    [at.x - d - w / 2, at.y + d + h / 2],
                    // Further out, a row away, joined to the node by a short leader.
                    [at.x, at.y - r - h * 1.5 - 6],
                    [at.x, at.y + r + h * 1.5 + 6],
                    [at.x + d + w / 2 + 14, at.y - d - h * 1.5 - 4],
                    [at.x - d - w / 2 - 14, at.y - d - h * 1.5 - 4],
                    [at.x + d + w / 2 + 14, at.y + d + h * 1.5 + 4],
                    [at.x - d - w / 2 - 14, at.y + d + h * 1.5 + 4],
                    [at.x + r + w / 2 + 36, at.y],
                    [at.x - r - w / 2 - 36, at.y],
                ];
                // A spot is taken if it would overlap a name already placed or leave the paper.
                const clamp = ([x, y]: number[]) => [
                    Math.min(Math.max(x, w / 2 + 2), width - w / 2 - 2),
                    Math.min(Math.max(y, h / 2 + 2), height - floor - h / 2 - 2),
                ];
                const boxAt = ([x, y]: number[]) => ({
                    x0: x - w / 2 - 2,
                    y0: y - h / 2 - 2,
                    x1: x + w / 2 + 2,
                    y1: y + h / 2 + 2,
                });
                const free = (p: number[]) => {
                    const [x, y] = clamp(p);
                    return x === p[0] && y === p[1] && !obstacles.some((o) => overlaps(o, boxAt(p)));
                };
                const found = spots.findIndex(free);
                const spot = found >= 0 ? spots[found] : must ? clamp(spots[0]) : null;
                if (!spot) continue;
                obstacles.push(boxAt(spot));
                shown.add(id);
                label.style.transform = `translate(-50%, -50%) translate(${spot[0]}px, ${spot[1]}px)`;
                if (label.dataset.tone !== tone) label.dataset.tone = tone;
                const line = ties.current.get(id);
                if (line && found >= 8) {
                    led.add(id);
                    line.setAttribute('x1', String(at.x));
                    line.setAttribute('y1', String(at.y));
                    line.setAttribute(
                        'x2',
                        String(Math.min(Math.max(at.x, spot[0] - w / 2), spot[0] + w / 2)),
                    );
                    line.setAttribute(
                        'y2',
                        String(Math.min(Math.max(at.y, spot[1] - h / 2), spot[1] + h / 2)),
                    );
                }
            }
            for (const n of nodes) {
                labels.current.get(n.node.id)?.toggleAttribute('data-show', shown.has(n.node.id));
                ties.current
                    .get(n.node.id)
                    ?.style.setProperty('visibility', led.has(n.node.id) ? '' : 'hidden');
            }
        };

        // Ink: the layers and the nodes pointed at, picked or selected, once a frame.
        const lit = new Set<number>();
        const pointed = new Set<string>();
        const layerOf = new Map(arch.nodes.map((n) => [n.id, n.layer]));
        let lastGap = -1;
        renderer.setAnimationLoop((t) => {
            timer.update(t);
            const s = current.current;
            const target = s.apart ? GAP.apart : GAP.stacked;
            gap = s.still ? target : gap + (target - gap) * Math.min(1, timer.getDelta() * 5);
            if (Math.abs(gap - lastGap) > 1e-4) {
                positions = layout(arch, gap);
                for (const p of plates) p.group.position.y = plateHeight(arch, p.layer, gap);
                placeLinks();
                tubeFor = '';
                lastGap = gap;
            }

            for (const n of nodes) {
                const p = positions[n.node.id];
                if (p) n.mesh.position.set(...p);
                const on = s.selected === n.node.id;
                const dim = s.focus !== null && !s.focus.has(n.node.id) && !on;
                if (n.outline && n.faded) {
                    n.material.color.copy(on ? PEN : dim ? n.faded.fill : n.base);
                    n.outline.copy(dim ? n.faded.line : PEN);
                } else {
                    n.material.color.copy(on ? INK : n.base);
                    n.material.opacity = dim ? 0.15 : 1;
                }
                if (ink) continue;
                v.copy(n.mesh.position);
                v.y += 0.36;
                project(v, labels.current.get(n.node.id));
            }
            if (ink) {
                sense();
                lit.clear();
                for (const l of [pick.current, near.current.layer, hover.layer]) if (l !== null) lit.add(l);
                pointed.clear();
                for (const id of [s.selected, hover.node, near.current.label, near.current.focus])
                    if (id) pointed.add(id);
                drawNames(s, lit);
            } else {
                for (const p of plates) {
                    v.set(-PLATE.width / 2 - 0.25, p.group.position.y, PLATE.depth / 2);
                    project(v, labels.current.get(`plate-${p.layer}`), '-100%');
                }
            }

            for (const { link, material } of links) {
                const touches = s.selected !== null && (link.from === s.selected || link.to === s.selected);
                material.color.copy(touches ? INK : GREY);
                material.opacity =
                    link.id === s.activeLink
                        ? 0
                        : touches
                          ? 0.9
                          : s.visited.has(link.id)
                            ? 0.6
                            : s.focus || s.selected
                              ? 0.06
                              : 0.35;
            }
            // Ink: lines on demand. While a ritual plays, only its steps so far are drawn (the current
            // one by the pointer), with a faint hint of the rest of it, and the lines of whatever is
            // pointed at or selected; "Show every line" (no ritual) draws the whole web.
            for (const { link, line, hidden } of inkLinks) {
                const touches =
                    pointed.has(link.from) ||
                    pointed.has(link.to) ||
                    lit.has(layerOf.get(link.from) ?? -1) ||
                    lit.has(layerOf.get(link.to) ?? -1);
                let [width, seen, under] = [1, 0, 0];
                if (link.id === s.activeLink) seen = 0;
                else if (touches) [width, seen, under] = [1.5, 0.85, 0.45];
                else if (s.visited.has(link.id)) [width, seen, under] = [1.3, 0.6, 0.3];
                else if (!s.focus) [seen, under] = s.selected || lit.size ? [0.1, 0] : [0.32, 0.12];
                else if (s.route?.has(link.id)) seen = 0.14;
                line.visible = seen > 0;
                hidden.visible = under > 0;
                line.material.linewidth = hidden.material.linewidth = width;
                line.material.opacity = seen;
                hidden.material.opacity = under;
            }

            const active = arch.links.find((l) => l.id === s.activeLink);
            const a = active && positions[active.from];
            const b = active && positions[active.to];
            if (!a || !b) {
                if (tube) tube.visible = false;
                particles.forEach((m) => (m.visible = false));
                if (pointer) {
                    for (const o of Object.values(pointer)) o.visible = false;
                }
            } else {
                const c = curve(a, b);
                if (tubeFor !== active.id) {
                    if (pointer) {
                        trace(pointer.stroke.geometry, c.getPoints(SEGMENTS));
                        // The arrowhead stops short of the node it points at.
                        const at = 1 - 0.24 / c.getLength();
                        pointer.head.position.copy(c.getPoint(at));
                        pointer.head.quaternion.setFromUnitVectors(up, c.getTangent(at));
                    } else {
                        if (tube) {
                            scene.remove(tube);
                            tube.geometry.dispose();
                        }
                        tube = new THREE.Mesh(new THREE.TubeGeometry(c, SEGMENTS, 0.025, 8), tubeMaterial);
                        scene.add(tube);
                    }
                    tubeFor = active.id;
                }
                if (tube) tube.visible = true;
                const elapsed = timer.getElapsed();
                particles.forEach((m, i) => {
                    m.visible = true;
                    const at = s.still
                        ? (i + 1) / (particles.length + 1)
                        : (elapsed * 0.45 + i / particles.length) % 1;
                    m.position.copy(c.getPoint(at));
                });
                if (pointer) {
                    for (const o of Object.values(pointer)) o.visible = true;
                    // Short dashes, each a straight piece of the curve, stopping before the arrowhead.
                    const start = pointer.dashes.geometry.getAttribute(
                        'instanceStart',
                    ) as THREE.InterleavedBufferAttribute;
                    const array = start.data.array as Float32Array;
                    for (let i = 0; i < DASHES; i++) {
                        const at = s.still ? (i + 0.5) / DASHES : (elapsed * 0.3 + i / DASHES) % 1;
                        c.getPoint(at * 0.9, dash).toArray(array, i * 6);
                        c.getPoint(at * 0.9 + 0.05, dash).toArray(array, i * 6 + 3);
                    }
                    start.data.needsUpdate = true;
                }
            }

            controls.update();
            renderer.render(scene, camera);
        });

        return () => {
            live = false;
            renderer.setAnimationLoop(null);
            observer.disconnect();
            timer.dispose();
            controls.dispose();
            renderer.domElement.removeEventListener('pointerdown', onDown);
            renderer.domElement.removeEventListener('pointerup', onUp);
            renderer.domElement.removeEventListener('pointermove', onMove);
            renderer.domElement.removeEventListener('pointerleave', onLeave);
            scene.traverse((o) => {
                if (o instanceof THREE.Mesh || o instanceof THREE.Line) {
                    o.geometry.dispose();
                    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
                }
            });
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, [arch, narrow, ink]);

    const keep = (id: string) => (node: HTMLElement | null) => {
        if (node) labels.current.set(id, node);
        else labels.current.delete(id);
    };
    const keepLeader = (layer: number) => (line: SVGLineElement | null) => {
        if (line) leaders.current.set(layer, line);
        else leaders.current.delete(layer);
    };
    const keepTie = (id: string) => (line: SVGLineElement | null) => {
        if (line) ties.current.set(id, line);
        else ties.current.delete(id);
    };
    // Ink: pointing at or focusing a name keeps it, so the loop can show it.
    const held = (id: string) =>
        ink
            ? {
                  onPointerEnter: () => (near.current.label = id),
                  onPointerLeave: () => (near.current.label = null),
                  onFocus: () => (near.current.focus = id),
                  onBlur: () => (near.current.focus = null),
              }
            : {};
    // Ink: a layer's name is a control. Pointing at it or focusing it shows the layer's files and
    // lines; pressing it keeps them shown. It reads top to bottom, as the plates stand.
    const layerNames = [...arch.layers].reverse().map((l) => (
        <button
            key={l.layer}
            ref={keep(`plate-${l.layer}`)}
            type="button"
            className="plate-label"
            style={{ color: LAYER_HEX[l.layer].ink }}
            aria-pressed={picked === l.layer}
            onPointerEnter={() => (near.current.layer = l.layer)}
            onPointerLeave={() => (near.current.layer = null)}
            onFocus={() => (near.current.layer = l.layer)}
            onBlur={() => (near.current.layer = null)}
            onClick={() => setPicked((p) => (p === l.layer ? null : l.layer))}
        >
            {l.layer} {l.name}
        </button>
    ));

    return (
        <div ref={host} className="arch-scene">
            {ink && (
                <svg className="arch-leaders" aria-hidden="true">
                    {!narrow &&
                        arch.layers.map((l) => (
                            <line key={l.layer} ref={keepLeader(l.layer)} stroke={LAYER_HEX[l.layer].ink} />
                        ))}
                    {arch.nodes.map((n) => (
                        <line key={n.id} ref={keepTie(n.id)} className="tie" visibility="hidden" />
                    ))}
                </svg>
            )}
            {ink && narrow && (
                <div ref={legend} className="arch-key" role="group" aria-label="Layers">
                    {layerNames}
                </div>
            )}
            <div className="arch-labels">
                {ink
                    ? !narrow && layerNames
                    : arch.layers.map((l) => (
                          <span
                              key={l.layer}
                              ref={keep(`plate-${l.layer}`)}
                              className="plate-label"
                              style={{ color: LAYER_HEX[l.layer].ink }}
                          >
                              {l.layer} {l.name}
                          </span>
                      ))}
                {arch.nodes.map((n) => {
                    const on = state.selected === n.id;
                    const dim = state.focus !== null && !state.focus.has(n.id) && !on;
                    return (
                        <button
                            key={n.id}
                            ref={keep(n.id)}
                            type="button"
                            className={
                                ink
                                    ? `node-label${on ? ' on' : ''}${n.kind === 'actor' ? ' actor' : ''}`
                                    : `node-label${on ? ' on' : ''}${dim ? ' dim' : ''}${state.focus?.has(n.id) ? ' lit' : ''}${n.kind === 'actor' ? ' actor' : ''}`
                            }
                            aria-pressed={on}
                            onClick={() => onSelect(n.id)}
                            {...held(n.id)}
                        >
                            {n.label}
                        </button>
                    );
                })}
            </div>
            {ink && moved && (
                <button type="button" className="chip ghost arch-reset" onClick={() => resetView.current()}>
                    Reset view
                </button>
            )}
        </div>
    );
}
