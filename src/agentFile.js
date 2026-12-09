function slugifyAgentName(name) {
  const slug = name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return slug || 'custom-agent';
}

function buildAgentFile({ name, description, instructions }) {
  const fields = { name, description, instructions };
  for (const [field, value] of Object.entries(fields)) {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new TypeError(`${field} must be a non-empty string.`);
    }
  }

  return [
    '---',
    `name: ${JSON.stringify(name.trim())}`,
    `description: ${JSON.stringify(description.trim())}`,
    '---',
    '',
    instructions.trim(),
    ''
  ].join('\n');
}

module.exports = { buildAgentFile, slugifyAgentName };
