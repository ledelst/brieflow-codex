// Synthetic specification test. No project inspection, permission grants or actions.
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
  const restrictions = {blocked: 3, documentation_only: 2, hold: 1, review_only: 0};
  function check(condition, name) {
    if (!condition) throw Error(name);
  }
  check(policy.revision === 1 && policy.default === "documentation_only" &&
    policy.all_checks_met === "review_only", "unsafe defaults");
  check(policy.checks.length === Object.keys(complete).length &&
    new Set(policy.checks.map(row => row[0])).size === policy.checks.length, "field count");
  for (const [key, expected, result] of policy.checks) {
    check(Object.hasOwn(complete, key) && complete[key] === expected &&
      Object.hasOwn(restrictions, result), key);
  }
  let count = 0;
  function expect(label, input, expected) {
    let actual = policy.all_checks_met;
    for (const [key, value, result] of policy.checks) {
      if (input[key] !== value && restrictions[result] > restrictions[actual]) actual = result;
    }
    const [field, trigger, override] = policy.override;
    if (input[field] === trigger) actual = override;
    check(actual === expected, label);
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
if (typeof module !== "undefined" && require.main === module) {
  const policy = require("../plugins/brieflow-codex/skills/brieflow-amarel/references/policy.json");
  const skill = require("node:fs").readFileSync(
    __dirname + "/../plugins/brieflow-codex/skills/brieflow-amarel/SKILL.md", "utf8");
  console.log(testPolicy(policy, skill) + " synthetic checklist cases passed");
}
