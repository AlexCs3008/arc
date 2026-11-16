import Window from '@/components/Window';
import { VersionReader, versionLabel } from '@/components/Reader';
import { versionsOf } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
    return versionsOf('arc').map((v) => ({ version: v.version }));
}

export default async function VersionWindow({ params }: { params: Promise<{ version: string }> }) {
    const { version } = await params;
    return (
        <Window label={versionLabel('arc', version)}>
            <VersionReader product="arc" version={version} />
        </Window>
    );
}
