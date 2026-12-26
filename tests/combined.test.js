// Development-only model. All records and policy evidence are hypothetical.
const {reviewRepository, reviewEnvironment, valid} = require("./identity.test.js");
const {testPolicy, policyOutcome} = require("./policy.test.js");

function assess(plan, scope, repo, runtime, policy, evidence) {
  const repository = reviewRepository(plan, repo);
  const environment = reviewEnvironment(plan, repo, runtime);
  const project = {missing: [], conflicts: []};
  if (!valid(plan?.session) || scope?.session !== plan.session || scope.stable !== true) {
    project.missing.push("session");
  } else if (!valid(plan.project) || !valid(scope.project)) {
    project.missing.push("scope");
  } else if (scope.project !== plan.project) {
    project.conflicts.push("scope");
  }
  const parts = {project, repository, environment};
  const collect = key => Object.entries(parts).flatMap(([name, part]) =>
    (part[key] || []).map(field => name + "." + field));
  const conflicts = collect("conflicts"), missing = collect("missing"), changed = collect("changed");
  const finding = conflicts.length ? "mismatch" :
    (missing.length || changed.length) ? "unverified" : "consistent";
  // Only tighten the independent review. Never fill in a missing policy criterion.
  const prior = policyOutcome(policy, evidence);
  const outcome = prior === "review_only" && finding !== "consistent" ? "hold" : prior;
  return {finding, conflicts, missing, changed, outcome};
}

function checkedFixture(policy, skill) {
  try {
    testPolicy(policy, skill);
    return policy;
  } catch {
    return null;
  }
}

function fictionalRecords(policy) {
  const complete = Object.fromEntries(policy.checks.map(([key, value]) => [key, value]));
  const shared = {session: "review-A", project: "Alpha"};
  const roots = {repository: "repo-A", checkout: "copy-A", engineRepository: "engine-A",
    engineCheckout: "nested-A", revision: "a".repeat(40), engine: "b".repeat(40)};
  const python = {context: "batch-A", environment: "prefix-A", interpreter: "python-A",
    pythonSeries: "3.12", installation: "editable"};
  const plan = {...shared, ...roots, ...python};
  const scope = {...shared, stable: true};
  const repo = {...scope, ...roots, enginePin: roots.engine, engineClean: true, checkoutClean: true};
  const runtime = {...scope, ...python, pythonPrefix: "prefix-A", editableRoot: "nested-A", loadedRoot: "nested-A"};
  return {plan, scope, repo, runtime, complete};
}

function testCombined(policy, skill) {
  testPolicy(policy, skill);
  const {plan, scope, repo, runtime, complete} = fictionalRecords(policy);
  let count = 0;
  function check({s, r, t, e, fixture = policy}, finding, outcome, conflicts = [], missing = [], changed = []) {
    const patch = (base, delta) => delta === null ? null : {...base, ...delta};
    const actual = assess(plan, patch(scope, s), patch(repo, r), patch(runtime, t),
      fixture, {...complete, ...e});
    if (JSON.stringify(actual) !== JSON.stringify({finding, conflicts, missing, changed, outcome})) {
      throw Error("Combined case " + (count + 1) + " failed: " + JSON.stringify(actual));
    }
    count++;
  }
  check({}, "consistent", "review_only");
  check({s: null}, "unverified", "hold", [], ["project.session"]);
  check({s: {project: null}}, "unverified", "hold", [], ["project.scope"]);
  check({s: {session: "old", project: "Beta"}}, "unverified", "hold", [], ["project.session"]);
  check({s: {project: "Beta"}}, "mismatch", "hold", ["project.scope"]);
  check({t: null}, "unverified", "hold", [], ["environment.runtimeContext"]);
  check({r: null}, "unverified", "hold", [], ["repository.session", "environment.repositoryContext"]);
  check({r: {checkoutClean: false}}, "unverified", "hold", [], [], ["repository.checkoutClean"]);
  check({r: {revision: "c".repeat(40)}, t: {context: "login", interpreter: "other"}},
    "mismatch", "hold", ["repository.revision"], ["environment.runtimeContext"]);
  check({r: {stable: false, checkout: "other"}, t: {interpreter: "other"}},
    "mismatch", "hold", ["environment.interpreter"], ["repository.session", "environment.repositoryContext"]);
  check({s: {project: "Beta"}, r: {checkout: "other", engineClean: false}, t: {interpreter: "other", pythonSeries: null}},
    "mismatch", "hold", ["project.scope", "repository.checkout", "environment.interpreter"],
    ["environment.pythonSeries"], ["repository.engineClean"]);
  check({t: {loadedRoot: "private-other"}}, "mismatch", "hold",
    ["environment.loadedRoot", "environment.sourceAgreement", "environment.checkoutSource"]);
  for (const [key] of policy.checks) {
    check({e: {[key]: undefined}}, "consistent",
      ["lab_rules", "registry"].includes(key) ? "documentation_only" : "hold");
  }
  check({fixture: null}, "consistent", "documentation_only");
  check({fixture: null, e: {prohibition: "present"}}, "consistent", "blocked");
  const divergent = checkedFixture({...policy, revision: 2}, skill);
  check({fixture: divergent}, "consistent", "documentation_only");
  const malformed = {...policy, checks: policy.checks.slice(1)};
  const invalid = checkedFixture(malformed, "```json\n" + JSON.stringify(malformed) + "\n```");
  check({fixture: invalid, t: null}, "unverified", "documentation_only", [], ["environment.runtimeContext"]);
  check({fixture: invalid, e: {prohibition: "present"}}, "consistent", "blocked");
  for (const damaged of [
    {...policy, extra: true},
    {...policy, checks: policy.checks.map(row => [...row, "extra"])}
  ]) {
    const fixture = checkedFixture(damaged, "```json\n" + JSON.stringify(damaged) + "\n```");
    check({fixture}, "consistent", "documentation_only");
    check({fixture, e: {prohibition: "present"}}, "consistent", "blocked");
  }
  check({e: {researcher_scope: "revoked"}}, "consistent", "hold");
  check({e: {lab_rules: "unknown"}, r: {checkout: "other"}}, "mismatch", "documentation_only", ["repository.checkout"]);
  check({e: {registry: "unknown", prohibition: "present"}, s: {project: "Beta"}, t: null},
    "mismatch", "blocked", ["project.scope"], ["environment.runtimeContext"]);
  return count;
}

if (typeof module !== "undefined") module.exports = {assess, checkedFixture, fictionalRecords};
if (typeof module !== "undefined" && require.main === module) {
  const base = "../plugins/brieflow-codex/skills/brieflow-amarel/";
  const policy = require(base + "references/policy.json");
  const skill = require("node:fs").readFileSync(__dirname + "/" + base + "SKILL.md", "utf8");
  console.log(testCombined(policy, skill) + " synthetic combined cases passed");
}
