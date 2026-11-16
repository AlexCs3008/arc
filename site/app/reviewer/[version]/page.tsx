import type { Metadata } from 'next';
import VersionPage from '@/components/VersionPage';
import { findVersion, productName, versionsOf } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
    return versionsOf('reviewer').map((v) => ({ version: v.version }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ version: string }>;
}): Promise<Metadata> {
    const { version } = await params;
    return {
        title: `${productName.reviewer} v${version}`,
        description: findVersion('reviewer', version)?.title ?? undefined,
    };
}

export default async function Page({ params }: { params: Promise<{ version: string }> }) {
    const { version } = await params;
    return <VersionPage product="reviewer" version={version} />;
}
