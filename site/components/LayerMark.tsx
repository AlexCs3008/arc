// Six stacked bars, one per layer in its colour: the site's mark.
export default function LayerMark({ size = 22 }: { size?: number }) {
    const bars = [5, 4, 3, 2, 1, 0];
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            {bars.map((layer, i) => (
                <rect
                    key={layer}
                    x={i % 2 ? 3 : 1}
                    y={1 + i * 3.8}
                    width="20"
                    height="2.8"
                    rx="1"
                    fill={`var(--l${layer})`}
                />
            ))}
        </svg>
    );
}
