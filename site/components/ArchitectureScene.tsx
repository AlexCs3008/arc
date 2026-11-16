'use client';

import { useRef, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { Line2, LineMaterial } from 'three-stdlib';
import {
    layout,
    plateHeight,
    PLATE,
    type ArchLink,
    type ArchNode,
    type Architecture,
    type Vec3,
} from '@/lib/architecture';

export interface SceneState {
    selected: string | null;
    activeLink: string | null;
    visited: Set<string>;
    focus: Set<string> | null;
    apart: boolean;
    still: boolean;
}

type Positions = RefObject<Record<string, Vec3>>;

const ACCENT = new THREE.Color('#9aa8ff');
const WHITE = new THREE.Color('#ffffff');
const BASE = new THREE.Color('#e8e8ed');
const SEGMENTS = 24;
const GAP = { apart: 1.3, stacked: 0.3 };

function curve(a: Vec3, b: Vec3): THREE.QuadraticBezierCurve3 {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const mid = va.clone().add(vb).multiplyScalar(0.5);
    mid.y += 0.3 + va.distanceTo(vb) * 0.12;
    return new THREE.QuadraticBezierCurve3(va, mid, vb);
}

const SHAPES: Record<string, THREE.BufferGeometry> = {
    actor: new THREE.SphereGeometry(0.17, 24, 16),
    file: new THREE.BoxGeometry(0.24, 0.3, 0.04),
    folder: new THREE.BoxGeometry(0.3, 0.22, 0.12),
    command: new THREE.OctahedronGeometry(0.17),
};
const PLATE_GEOMETRY = new THREE.BoxGeometry(PLATE.width, 0.04, PLATE.depth);
const PLATE_EDGES = new THREE.EdgesGeometry(PLATE_GEOMETRY);
const PARTICLE = new THREE.SphereGeometry(0.05, 10, 8);
const START_POINTS = Array.from({ length: SEGMENTS + 1 }, (_, i): Vec3 => [i, 0, 0]);

function Plate({
    arch,
    layer,
    name,
    gap,
}: {
    arch: Architecture;
    layer: number;
    name: string;
    gap: RefObject<number>;
}) {
    const group = useRef<THREE.Group>(null);
    useFrame(() => group.current?.position.setY(plateHeight(arch, layer, gap.current)));
    return (
        <group ref={group}>
            <mesh geometry={PLATE_GEOMETRY}>
                <meshStandardMaterial
                    color="#dfe6ff"
                    transparent
                    opacity={0.07}
                    roughness={0.2}
                    depthWrite={false}
                />
            </mesh>
            <lineSegments geometry={PLATE_EDGES}>
                <lineBasicMaterial color="#ffffff" transparent opacity={0.28} />
            </lineSegments>
            <Html position={[-PLATE.width / 2 - 0.2, 0, PLATE.depth / 2]} center zIndexRange={[5, 0]}>
                <span className="plate-label">
                    {layer} {name}
                </span>
            </Html>
        </group>
    );
}

function Node({
    node,
    positions,
    state,
    onSelect,
}: {
    node: ArchNode;
    positions: Positions;
    state: SceneState;
    onSelect: (id: string) => void;
}) {
    const group = useRef<THREE.Group>(null);
    const material = useRef<THREE.MeshStandardMaterial>(null);
    const on = state.selected === node.id;
    const dim = state.focus !== null && !state.focus.has(node.id) && !on;
    useFrame(() => {
        const p = positions.current[node.id];
        if (p) group.current?.position.set(...p);
        if (material.current) {
            material.current.color.copy(on ? ACCENT : BASE);
            material.current.opacity = dim ? 0.18 : 1;
        }
    });
    return (
        <group ref={group}>
            <mesh geometry={SHAPES[node.kind] ?? SHAPES.file} onClick={() => onSelect(node.id)}>
                <meshStandardMaterial ref={material} roughness={0.4} transparent />
            </mesh>
            <Html position={[0, 0.34, 0]} center zIndexRange={[20, 6]}>
                <button
                    type="button"
                    className={`node-label${on ? ' on' : ''}${dim ? ' dim' : ''}${state.focus?.has(node.id) ? ' lit' : ''}${node.kind === 'actor' ? ' actor' : ''}`}
                    aria-pressed={on}
                    onClick={() => onSelect(node.id)}
                >
                    {node.label}
                </button>
            </Html>
        </group>
    );
}

function LinkLine({ link, positions, state }: { link: ArchLink; positions: Positions; state: SceneState }) {
    const line = useRef<Line2>(null);
    const touches = state.selected !== null && (link.from === state.selected || link.to === state.selected);
    const active = link.id === state.activeLink;
    const opacity = active
        ? 1
        : touches
          ? 0.8
          : state.visited.has(link.id)
            ? 0.45
            : state.focus || state.selected
              ? 0.05
              : 0.16;
    useFrame(() => {
        const a = positions.current[link.from];
        const b = positions.current[link.to];
        if (!line.current || !a || !b) return;
        line.current.geometry.setPositions(
            curve(a, b)
                .getPoints(SEGMENTS)
                .flatMap((p) => [p.x, p.y, p.z]),
        );
        const m = line.current.material as LineMaterial;
        m.color.copy(active || touches ? ACCENT : WHITE);
        m.opacity = opacity;
        m.linewidth = active ? 2.5 : 1;
    });
    return <Line ref={line} points={START_POINTS} transparent depthWrite={false} lineWidth={1} />;
}

function Particles({
    arch,
    positions,
    state,
}: {
    arch: Architecture;
    positions: Positions;
    state: SceneState;
}) {
    const group = useRef<THREE.Group>(null);
    const link = arch.links.find((l) => l.id === state.activeLink);
    useFrame((frame) => {
        const g = group.current;
        if (!g) return;
        const a = link && positions.current[link.from];
        const b = link && positions.current[link.to];
        g.visible = Boolean(a && b);
        if (!a || !b) return;
        const c = curve(a, b);
        g.children.forEach((p, i) => {
            const n = g.children.length;
            const t = state.still ? (i + 1) / (n + 1) : (frame.clock.elapsedTime * 0.45 + i / n) % 1;
            p.position.copy(c.getPoint(t));
        });
    });
    return (
        <group ref={group}>
            {[0, 1, 2, 3].map((i) => (
                <mesh key={i} geometry={PARTICLE}>
                    <meshBasicMaterial color="#c9d2ff" />
                </mesh>
            ))}
        </group>
    );
}

function Scene({
    arch,
    state,
    onSelect,
}: {
    arch: Architecture;
    state: SceneState;
    onSelect: (id: string) => void;
}) {
    const gap = useRef(state.apart ? GAP.apart : GAP.stacked);
    const positions = useRef<Record<string, Vec3>>(layout(arch, state.apart ? GAP.apart : GAP.stacked));
    useFrame((_, delta) => {
        const target = state.apart ? GAP.apart : GAP.stacked;
        gap.current = state.still ? target : gap.current + (target - gap.current) * Math.min(1, delta * 5);
        positions.current = layout(arch, gap.current);
    });
    return (
        <>
            {arch.layers.map((l) => (
                <Plate key={l.layer} arch={arch} layer={l.layer} name={l.name} gap={gap} />
            ))}
            {arch.nodes.map((n) => (
                <Node key={n.id} node={n} positions={positions} state={state} onSelect={onSelect} />
            ))}
            {arch.links.map((l) => (
                <LinkLine key={l.id} link={l} positions={positions} state={state} />
            ))}
            <Particles arch={arch} positions={positions} state={state} />
        </>
    );
}

export default function ArchitectureScene({
    narrow,
    ...props
}: {
    arch: Architecture;
    state: SceneState;
    onSelect: (id: string) => void;
    narrow: boolean;
}) {
    const k = narrow ? 1.9 : 1;
    return (
        <Canvas
            camera={{ position: [6.5 * k, 5.5 * k, 14.5 * k], fov: 38 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
        >
            <ambientLight intensity={0.7} />
            <directionalLight position={[4, 8, 6]} intensity={1.4} color="#bfd0ff" />
            <Scene {...props} />
            <OrbitControls
                target={[0, 0.5, 0]}
                enablePan={false}
                minDistance={6}
                maxDistance={40}
                enableDamping={!props.state.still}
            />
        </Canvas>
    );
}
