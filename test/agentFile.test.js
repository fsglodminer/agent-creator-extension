const assert = require('node:assert/strict');
const test = require('node:test');
const { buildAgentFile, slugifyAgentName } = require('../src/agentFile');

test('creates a safe filename slug from an agent name', () => {
  assert.equal(slugifyAgentName('Senior Code Reviewer'), 'senior-code-reviewer');
  assert.equal(slugifyAgentName('  '), 'custom-agent');
});

test('writes required frontmatter and preserves multiline instructions', () => {
  const result = buildAgentFile({
    name: 'Reviewer: "Senior"',
    description: 'Review code',
    instructions: 'Check behavior.\nReport findings.'
  });

  assert.match(result, /^---\nname: "Reviewer: \\"Senior\\""\ndescription: "Review code"\n---\n\n/);
  assert.ok(result.endsWith('Check behavior.\nReport findings.\n'));
});

test('rejects empty agent fields', () => {
  assert.throws(
    () => buildAgentFile({ name: 'Reviewer', description: ' ', instructions: 'Review code' }),
    /description must be a non-empty string/
  );
});
