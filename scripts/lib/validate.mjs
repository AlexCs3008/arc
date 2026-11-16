// Checks a data file against its schema: { "<array>": { "<field>": "<type>[|null]" } }.
// Returns a list of problems; empty means valid. Unknown and missing fields are both problems,
// except a missing field marked "optional": true.

export function validate(data, schema) {
    const problems = [];
    for (const [table, fields] of Object.entries(schema.tables)) {
        const rows = data[table];
        if (!Array.isArray(rows)) {
            problems.push(`${table}: missing or not a list`);
            continue;
        }
        rows.forEach((row, i) => {
            for (const [field, spec] of Object.entries(fields)) {
                const types = spec.type.split('|');
                const value = row[field];
                if (value === undefined && spec.optional) continue;
                const actual = value === null ? 'null' : typeof value;
                if (!types.includes(actual)) {
                    problems.push(`${table}[${i}].${field}: expected ${spec.type}, found ${actual}`);
                }
            }
            for (const field of Object.keys(row)) {
                if (!(field in fields)) problems.push(`${table}[${i}].${field}: not in the schema`);
            }
        });
    }
    return problems;
}
