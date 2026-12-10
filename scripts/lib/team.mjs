// Counts of how a project's team works, as numbers and agent names only (D-003).

// An inbox line is "- <date> · from <sender> · ...". The team's own agents, the manager and
// everyone else (HR, the outfitter, the founder) are counted apart.
export function inboxRow(agent, text, team) {
    const senders = [...text.matchAll(/^- \d{4}-\d{2}-\d{2} · from ([a-z]+) · /gm)].map((m) => m[1]);
    const fromManager = senders.filter((s) => s === 'manager').length;
    const fromAgents = senders.filter((s) => s !== 'manager' && team.includes(s)).length;
    return { agent, lines: senders.length, fromManager, fromAgents, fromOthers: senders.length - fromManager - fromAgents };
}

// A criterion only the founder can tick is marked "**Founder:**" in a roadmap.
export const founderBoxes = (text) => (text.match(/\*\*Founder:\*\*/g) ?? []).length;

export const decisionFiles = (names) => names.filter((n) => /^D-\d{3}-.*\.md$/.test(n)).length;
