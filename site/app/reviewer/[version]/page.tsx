import type { Metadata } from 'next';
import { VersionReader } from '@/components/Reader';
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
        description: `The full text of ${productName.reviewer} v${version}, in its original words: ${findVersion('reviewer', version)?.title ?? ''}.`,
    };
}

export default async function Page({ params }: { params: Promise<{ version: string }> }) {
    const { version } = await params;
    return (
        <article className="wrap">
            <VersionReader product="reviewer" version={version} />
        </article>
    );
}
