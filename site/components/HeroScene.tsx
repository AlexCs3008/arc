'use client';

import dynamic from 'next/dynamic';
import type { SceneLayer } from '@/components/LayersScene';

const LayersScene = dynamic(() => import('@/components/LayersScene'), { ssr: false });

export default function HeroScene({ layers, track }: { layers: SceneLayer[]; track: string }) {
    return (
        <div className="hero-scene" aria-hidden="true">
            <LayersScene layers={layers} track={track} />
        </div>
    );
}
