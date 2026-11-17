import { ImageResponse } from 'next/og';
import { currentVersion } from '@/lib/content';
import { AUTHOR, LAYER_HEX } from '@/lib/site';

export const alt = 'ARC, an open study: can a standard way of working make AI coding agents do better work?';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
    const arc = currentVersion('arc');
    const layers = [...arc.layers].sort((a, b) => b.layer - a.layer);
    return new ImageResponse(
        <div
            style={{
                width: '100%',
                height: '100%',
                background: '#f5f2ea',
                color: '#25262b',
                display: 'flex',
                padding: 72,
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
        >
            <div style={{ display: 'flex', flexDirection: 'column', width: 700 }}>
                <div
                    style={{ fontSize: 26, color: '#55565e', letterSpacing: 1 }}
                >{`ARC · an open study`}</div>
                <div
                    style={{
                        fontSize: 60,
                        fontWeight: 700,
                        lineHeight: 1.1,
                        letterSpacing: -1.5,
                        marginTop: 28,
                    }}
                >
                    Can a standard way of working make AI coding agents do better work?
                </div>
                <div style={{ fontSize: 26, color: '#55565e', marginTop: 32 }}>{`By ${AUTHOR.name}`}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {layers.map((l, i) => (
                    <div key={l.layer} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div
                            style={{
                                width: 200,
                                height: 30,
                                marginLeft: i % 2 ? 16 : 0,
                                background: LAYER_HEX[l.layer].mid,
                                border: '2px solid #25262b',
                                borderRadius: 6,
                            }}
                        />
                    </div>
                ))}
            </div>
        </div>,
        size,
    );
}
