import { ImageResponse } from 'next/og';
import { currentVersion } from '@/lib/content';

export const alt = 'ARC: run every project like a small organization.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
    const arc = currentVersion('arc');
    return new ImageResponse(
        <div
            style={{
                width: '100%',
                height: '100%',
                background: '#000',
                color: '#f5f5f7',
                display: 'flex',
                padding: 80,
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
        >
            <div style={{ display: 'flex', flexDirection: 'column', width: 640 }}>
                <div
                    style={{ fontSize: 26, color: '#86868b', letterSpacing: 2 }}
                >{`ARC v${arc.version}`}</div>
                <div
                    style={{
                        fontSize: 76,
                        fontWeight: 700,
                        lineHeight: 1.04,
                        letterSpacing: -3,
                        marginTop: 24,
                    }}
                >
                    Run every project like a
                </div>
                <div
                    style={{
                        fontSize: 76,
                        fontWeight: 700,
                        lineHeight: 1.04,
                        letterSpacing: -3,
                        color: '#9aa8ff',
                    }}
                >
                    small organization.
                </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 26, transform: 'skewY(-18deg)' }}>
                {arc.layers.map((l) => (
                    <div
                        key={l.layer}
                        style={{
                            width: 300,
                            height: 14,
                            border: '2px solid rgba(255,255,255,0.55)',
                            background: 'rgba(200,210,255,0.12)',
                            borderRadius: 3,
                        }}
                    />
                ))}
            </div>
        </div>,
        size,
    );
}
