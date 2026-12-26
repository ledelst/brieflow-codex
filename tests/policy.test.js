// Synthetic specification test. No project inspection, permission grants or actions.
// Call only with the validated revision 1 fixture, or null for unavailable policy.
function policyOutcome(policy, input) {
  if (input.prohibition === "present") return "blocked";
  if (!policy) return "documentation_only";
  let outcome = policy.all_checks_met;
  for (const [key, value, result] of policy.checks) {
    if (input[key] === value) continue;
    if (result === "documentation_only") return result;
    outcome = result;
  }
  return outcome;
}

function testPolicy(policy, skill) {
  const copy = skill.match(/```json\s+([\s\S]*?)\s+```/);
  if (!copy || JSON.stringify(JSON.parse(copy[1])) !== JSON.stringify(policy))
    throw Error("Embedded checklist differs from policy.json");
  const complete = {
    prohibition: "clear", conflict: "resolved", lab_rules: "verified",
    registry: "matched", project_rules: "reviewed", project_identity: "matched",
    qualification: "approved", formal_approval: "satisfied", researcher_scope: "current",
    action: "covered", data_access: "covered", resource_limits: "covered", stop_conditions: "clear"
  };
  function check(condition, name) {
    if (!condition) throw Error(name);
  }
  check(policy.revision === 1 && policy.default === "documentation_only" &&
    policy.all_checks_met === "review_only", "unsafe defaults");
  check(JSON.stringify(policy.override) === '["prohibition","present","blocked"]', "override");
  check(Object.keys(policy).length === 5 && Array.isArray(policy.checks) &&
    policy.checks.every(row => Array.isArray(row) && row.length === 3), "revision 1 structure");
  check(policy.checks.length === Object.keys(complete).length &&
    new Set(policy.checks.map(row => row[0])).size === policy.checks.length, "field count");
  for (const [key, expected, result] of policy.checks) {
    check(Object.hasOwn(complete, key) && complete[key] === expected &&
      result === (["lab_rules", "registry"].includes(key) ? "documentation_only" : "hold"), key);
  }
  let count = 0;
  function expect(label, input, expected) {
    check(policyOutcome(policy, input) === expected, label);
    count++;
  }
  expect("review is never execution", complete, "review_only");
  for (const key of Object.keys(complete)) {
    const partial = {...complete};
    delete partial[key];
    expect(key, partial,
      ["lab_rules","registry"].includes(key) ? "documentation_only" : "hold");
  }
  expect("issue publication with missing lab and registry", {prohibition:"present"}, "blocked");
  expect("no context", {}, "documentation_only");
  expect("plugin alone", {...complete,lab_rules:"unknown",registry:"unknown"}, "documentation_only");
  expect("stricter checkout", {...complete,prohibition:"present",lab_rules:"unknown"}, "blocked");
  expect("conflicting rules", {...complete,conflict:"unresolved"}, "hold");
  expect("different project", {...complete,project_identity:"different"}, "hold");
  expect("revoked", {...complete,researcher_scope:"revoked"}, "hold");
  expect("new disclosure", {...complete,data_access:"expanded"}, "hold");
  expect("log claims approval", {...complete,action:"unknown",log:"approved"}, "hold");
  expect("suspended", {...complete,qualification:"suspended"}, "hold");
  expect("limit exceeded", {...complete,resource_limits:"exceeded"}, "hold");
  return count;
}
if (typeof module !== "undefined") module.exports = {testPolicy, policyOutcome};
if (typeof module !== "undefined" && require.main === module) {
  const policy = require("../plugins/brieflow-codex/skills/brieflow-amarel/references/policy.json");
  const skill = require("node:fs").readFileSync(
    __dirname + "/../plugins/brieflow-codex/skills/brieflow-amarel/SKILL.md", "utf8");
  console.log(testPolicy(policy, skill) + " synthetic checklist cases passed");
}
