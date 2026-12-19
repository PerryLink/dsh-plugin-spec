/**
 * Machine-readable SSOT clause validator and doctest drift checker for dsh-plugin-spec.
 * @param {{ id?: string, level?: string, summary?: string, executable?: boolean }[] | undefined} clauses
 * @param {string[] | undefined} checkerRuleIds
 */
export function verifySpecDoctestConsistency(clauses, checkerRuleIds) {
  const ruleSet = new Set(checkerRuleIds || []);
  const missingInChecker = [];
  const invalidClauses = [];

  for (const c of clauses || []) {
    if (!c.id || !c.level || !c.summary) {
      invalidClauses.push(String(c?.id || '<unnamed>'));
      continue;
    }
    if (c.executable && !ruleSet.has(c.id)) {
      missingInChecker.push(c.id);
    }
  }

  return {
    inSync: invalidClauses.length === 0 && missingInChecker.length === 0,
    invalidClauses,
    missingInChecker,
  };
}
