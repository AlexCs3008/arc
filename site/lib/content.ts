// The site reads the repo only through these generated files (code standard 7, D-014).
import versionsFile from '@/content/versions.json';
import proposalsFile from '@/content/proposals.json';
import architectureFile from '@/content/architecture.json';
import evidenceFile from '@/content/evidence.json';
import type { Project } from '@/lib/evidence';
import type { Architecture } from '@/lib/architecture';

export type Product = 'arc' | 'reviewer';

export interface Layer {
    layer: number;
    name: string;
    what: string;
    when: string;
}

export interface Hunk {
    fromLine: number;
    toLine: number;
    lines: { op: string; text: string }[];
}

export interface Version {
    product: string;
    version: string;
    date: string | null;
    title: string | null;
    notes: string | null;
    proposals: string[];
    current: boolean;
    layers: Layer[];
    intro: string[];
    text: string;
    diff: { added: number; removed: number; hunks: Hunk[] } | null;
}

export interface Proposal {
    id: string;
    date: string;
    title: string;
    status: string;
    statusText: string;
    appliedIn: { product: string; version: string } | null;
    fields: { label: string; text: string }[];
}

const versions: Version[] = versionsFile.versions;
const proposals: Proposal[] = proposalsFile.proposals;

export const productName: Record<Product, string> = { arc: 'ARC', reviewer: 'Session reviewer' };

export function versionsOf(product: Product): Version[] {
    return versions.filter((v) => v.product === product);
}

export function currentVersion(product: Product): Version {
    const v = versions.find((x) => x.product === product && x.current);
    if (!v) throw new Error(`no current version of ${product}`);
    return v;
}

export function findVersion(product: Product, version: string): Version | undefined {
    return versions.find((v) => v.product === product && v.version === version);
}

export function allProposals(): Proposal[] {
    return proposals;
}

export function findProposal(id: string): Proposal | undefined {
    return proposals.find((p) => p.id === id);
}

export function versionPath(v: { product: string; version: string }): string {
    return `/${v.product}/${v.version}`;
}

export function architecture(): Architecture {
    return architectureFile;
}

export function evidence(): Project {
    return evidenceFile.projects[0];
}

export const sessionIds = new Set(evidence().sessions.map((s) => s.id));
