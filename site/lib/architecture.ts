// Types of content/architecture.json and where each node sits in the scene.
export interface ArchNode {
    id: string;
    label: string;
    kind: string;
    layer: number | null;
    section: string;
    quote: string;
    sectionSlug: string;
}

export interface ArchLink {
    id: string;
    from: string;
    to: string;
    kind: string;
}

export interface Ritual {
    id: string;
    name: string;
    section: string;
    quote: string;
    sectionSlug: string;
    steps: { link: string; caption: string }[];
}

export interface Architecture {
    version: string;
    layers: { layer: number; name: string }[];
    nodes: ArchNode[];
    links: ArchLink[];
    rituals: Ritual[];
}

export type Vec3 = [number, number, number];

export const PLATE = { width: 8, depth: 3.4 };

// Plates are `gap` apart; actors stand in a row above the top plate.
export function layout(arch: Architecture, gap: number): Record<string, Vec3> {
    const top = arch.layers.length - 1;
    const plateY = (layer: number) => (layer - top / 2) * gap;
    const positions: Record<string, Vec3> = {};
    const row = (ids: string[], y: number, width: number, stagger: number) =>
        ids.forEach((id, i) => {
            const x = ids.length === 1 ? 0 : -width / 2 + (i * width) / (ids.length - 1);
            positions[id] = [x, y, i % 2 === 0 ? stagger : -stagger];
        });
    for (const { layer } of arch.layers) {
        const ids = arch.nodes.filter((n) => n.layer === layer).map((n) => n.id);
        row(ids, plateY(layer) + 0.12, PLATE.width - 1.6, ids.length > 3 ? 0.6 : 0.2);
    }
    row(
        arch.nodes.filter((n) => n.layer === null).map((n) => n.id),
        plateY(top) + Math.max(1.4, gap * 1.2),
        PLATE.width + 3,
        0.5,
    );
    return positions;
}

export function plateHeight(arch: Architecture, layer: number, gap: number): number {
    return (layer - (arch.layers.length - 1) / 2) * gap;
}
