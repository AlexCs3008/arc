'use client';

import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface SceneLayer {
    layer: number;
    name: string;
}

const PLATE = new THREE.BoxGeometry(3.2, 0.06, 2.2);
const EDGES = new THREE.EdgesGeometry(PLATE);

function labelTexture(text: string): { texture: THREE.CanvasTexture; aspect: number } {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const family = getComputedStyle(document.body).getPropertyValue('--font-geist-mono') || 'monospace';
    const font = `500 44px ${family}`;
    if (ctx) ctx.font = font;
    canvas.width = Math.ceil((ctx?.measureText(text).width ?? 200) + 16);
    canvas.height = 64;
    if (ctx) {
        ctx.font = font;
        ctx.fillStyle = '#d2d2d7';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 8, 32);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return { texture, aspect: canvas.width / canvas.height };
}

function Plate({
    layer,
    index,
    count,
    spread,
}: {
    layer: SceneLayer;
    index: number;
    count: number;
    spread: RefObject<number>;
}) {
    const group = useRef<THREE.Group>(null);
    const label = useRef<THREE.SpriteMaterial>(null);
    const { texture, aspect } = useMemo(() => labelTexture(`${layer.layer}  ${layer.name}`), [layer]);
    useEffect(() => () => texture.dispose(), [texture]);
    useFrame(() => {
        if (!group.current || !label.current) return;
        group.current.position.y = (index - (count - 1) / 2) * spread.current;
        label.current.opacity = Math.min(1, Math.max(0, (spread.current - 0.22) / 0.2));
    });
    return (
        <group ref={group}>
            <mesh geometry={PLATE}>
                <meshStandardMaterial
                    color="#dfe6ff"
                    transparent
                    opacity={0.16}
                    roughness={0.2}
                    metalness={0.1}
                />
            </mesh>
            <lineSegments geometry={EDGES}>
                <lineBasicMaterial color="#ffffff" transparent opacity={0.5} />
            </lineSegments>
            <sprite position={[1.8, 0.04, 1.1]} center={[0, 0.5]} scale={[0.2 * aspect, 0.2, 1]}>
                <spriteMaterial ref={label} map={texture} transparent depthWrite={false} opacity={0} />
            </sprite>
        </group>
    );
}

function Stack({
    layers,
    progress,
    still,
}: {
    layers: SceneLayer[];
    progress: RefObject<number>;
    still: boolean;
}) {
    const group = useRef<THREE.Group>(null);
    const spread = useRef(0.18);
    useFrame((state, delta) => {
        const target = still ? 0.42 : 0.18 + progress.current * 0.45;
        spread.current += (target - spread.current) * Math.min(1, delta * 6);
        if (group.current) group.current.rotation.y = still ? 0.45 : 0.45 + state.clock.elapsedTime * 0.08;
    });
    return (
        <group ref={group} position={[-0.4, 0, 0]}>
            {layers.map((l, i) => (
                <Plate key={l.layer} layer={l} index={i} count={layers.length} spread={spread} />
            ))}
        </group>
    );
}

// The six layers of ARC as glass plates that come apart as the hero scrolls (direction A, D-013).
export default function LayersScene({ layers, track }: { layers: SceneLayer[]; track: string }) {
    const progress = useRef(0);
    const [still, setStill] = useState(false);

    useEffect(() => {
        const media = matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setStill(media.matches);
        update();
        media.addEventListener('change', update);
        const el = document.getElementById(track);
        const onScroll = () => {
            if (!el) return;
            const room = el.offsetHeight - window.innerHeight;
            progress.current =
                room > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room)) : 1;
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            media.removeEventListener('change', update);
            window.removeEventListener('scroll', onScroll);
        };
    }, [track]);

    return (
        <Canvas
            camera={{ position: [5.6, 4.0, 6.9], fov: 34 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
        >
            <ambientLight intensity={0.6} />
            <directionalLight position={[3, 6, 4]} intensity={1.6} color="#bfd0ff" />
            <Stack layers={layers} progress={progress} still={still} />
        </Canvas>
    );
}
