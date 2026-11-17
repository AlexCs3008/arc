'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { layout, plateHeight, PLATE, type Architecture, type Vec3 } from '@/lib/architecture';
import { LAYER_HEX } from '@/lib/site';

export interface SceneState {
    selected: string | null;
    activeLink: string | null;
    visited: Set<string>;
    focus: Set<string> | null;
    apart: boolean;
    still: boolean;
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

// ARC's layers, files and agents in plain three.js (D-017): matte plates in the layer colours, and
// one HTML layer of labels placed by projecting each node every frame.
export default function ArchitectureScene({
    arch,
    state,
    onSelect,
    narrow,
}: {
    arch: Architecture;
    state: SceneState;
    onSelect: (id: string) => void;
    narrow: boolean;
}) {
    const host = useRef<HTMLDivElement>(null);
    const labels = useRef(new Map<string, HTMLElement>());
    const current = useRef(state);
    const select = useRef(onSelect);
    useEffect(() => {
        current.current = state;
        select.current = onSelect;
    });

    useEffect(() => {
        const el = host.current;
        if (!el) return;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        el.prepend(renderer.domElement);

        const scene = new THREE.Scene();
        scene.add(new THREE.AmbientLight(0xffffff, 1.7));
        const sun = new THREE.DirectionalLight(0xffffff, 1.1);
        sun.position.set(4, 8, 6);
        scene.add(sun);

        const k = narrow ? 1.45 : 1;
        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
        // On a phone the plate labels sit left of the plates; the view moves left to make room.
        const dx = narrow ? -2.3 : 0;
        camera.position.set(6.5 * k + dx, 5.5 * k, 14.5 * k);
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(dx, 0.5, 0);
        controls.enablePan = false;
        controls.minDistance = 6;
        controls.maxDistance = 40;
        controls.enableDamping = !current.current.still;

        let gap = current.current.apart ? GAP.apart : GAP.stacked;
        let positions = layout(arch, gap);

        const plateGeometry = new THREE.BoxGeometry(PLATE.width, 0.05, PLATE.depth);
        const plates = arch.layers.map((l) => {
            const group = new THREE.Group();
            const colour = new THREE.Color(LAYER_HEX[l.layer].mid);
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
            scene.add(group);
            return { layer: l.layer, group };
        });

        const shapes: Record<string, THREE.BufferGeometry> = {
            actor: new THREE.SphereGeometry(0.18, 24, 16),
            file: new THREE.BoxGeometry(0.24, 0.3, 0.05),
            folder: new THREE.BoxGeometry(0.32, 0.22, 0.12),
            command: new THREE.OctahedronGeometry(0.18),
        };
        const nodes = arch.nodes.map((n) => {
            const material = new THREE.MeshLambertMaterial({ color: colourOf(n.layer), transparent: true });
            const mesh = new THREE.Mesh(shapes[n.kind] ?? shapes.file, material);
            mesh.userData.id = n.id;
            scene.add(mesh);
            return { node: n, mesh, material, base: colourOf(n.layer) };
        });

        const links = arch.links.map((l) => {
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
        };

        const tubeMaterial = new THREE.MeshBasicMaterial({ color: INK });
        let tube: THREE.Mesh | null = null;
        let tubeFor = '';
        const particleGeometry = new THREE.SphereGeometry(0.06, 12, 8);
        const particleMaterial = new THREE.MeshBasicMaterial({ color: INK });
        const particles = [0, 1, 2, 3].map(() => {
            const m = new THREE.Mesh(particleGeometry, particleMaterial);
            scene.add(m);
            return m;
        });

        const timer = new THREE.Timer();
        timer.connect(document);
        const v = new THREE.Vector3();
        let width = 0;
        let height = 0;
        const resize = () => {
            width = el.clientWidth;
            height = el.clientHeight;
            renderer.setSize(width, height);
            camera.aspect = width / Math.max(1, height);
            camera.updateProjectionMatrix();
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
            const hit = raycaster.intersectObjects(nodes.map((n) => n.mesh))[0];
            if (hit) select.current(hit.object.userData.id as string);
        };
        renderer.domElement.addEventListener('pointerdown', onDown);
        renderer.domElement.addEventListener('pointerup', onUp);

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
                n.material.color.copy(on ? INK : n.base);
                n.material.opacity = dim ? 0.15 : 1;
                v.copy(n.mesh.position);
                v.y += 0.36;
                project(v, labels.current.get(n.node.id));
            }
            for (const p of plates) {
                v.set(-PLATE.width / 2 - 0.25, p.group.position.y, PLATE.depth / 2);
                project(v, labels.current.get(`plate-${p.layer}`), '-100%');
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

            const active = arch.links.find((l) => l.id === s.activeLink);
            const a = active && positions[active.from];
            const b = active && positions[active.to];
            if (!a || !b) {
                if (tube) tube.visible = false;
                particles.forEach((m) => (m.visible = false));
            } else {
                const c = curve(a, b);
                if (tubeFor !== active.id) {
                    if (tube) {
                        scene.remove(tube);
                        tube.geometry.dispose();
                    }
                    tube = new THREE.Mesh(new THREE.TubeGeometry(c, SEGMENTS, 0.025, 8), tubeMaterial);
                    scene.add(tube);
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
            }

            controls.update();
            renderer.render(scene, camera);
        });

        return () => {
            renderer.setAnimationLoop(null);
            observer.disconnect();
            timer.dispose();
            controls.dispose();
            renderer.domElement.removeEventListener('pointerdown', onDown);
            renderer.domElement.removeEventListener('pointerup', onUp);
            scene.traverse((o) => {
                if (o instanceof THREE.Mesh || o instanceof THREE.Line) {
                    o.geometry.dispose();
                    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
                }
            });
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, [arch, narrow]);

    const keep = (id: string) => (node: HTMLElement | null) => {
        if (node) labels.current.set(id, node);
        else labels.current.delete(id);
    };

    return (
        <div ref={host} className="arch-scene">
            <div className="arch-labels">
                {arch.layers.map((l) => (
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
                            className={`node-label${on ? ' on' : ''}${dim ? ' dim' : ''}${state.focus?.has(n.id) ? ' lit' : ''}${n.kind === 'actor' ? ' actor' : ''}`}
                            aria-pressed={on}
                            onClick={() => onSelect(n.id)}
                        >
                            {n.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
