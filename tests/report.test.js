// Fictional records only. Build the report from the assessment, never from free text.
const {assess, checkedFixture, fictionalRecords} = require("./combined.test.js");

const labels = {
  session: "current review session", scope: "screen covered by approval",
  project: "screen identity", repository: "screen repository", checkout: "screen working copy",
  engineRepository: "Brieflow repository", engineCheckout: "Brieflow working copy",
  revision: "screen revision", engine: "Brieflow revision",
  enginePin: "recorded versus checked-out Brieflow revision",
  expectedPin: "intended versus recorded Brieflow revision",
  checkoutClean: "screen files", engineClean: "Brieflow files",
  runtimeContext: "current Python session", repositoryContext: "current repository evidence",
  repositoryProject: "screen linked to the repository", environment: "Conda environment",
  interpreter: "Python interpreter", pythonSeries: "Python version",
  pythonPrefix: "Python environment directory", activePrefix: "Conda and Python directories",
  installation: "installation type", editableRoot: "installation target",
  loadedRoot: "source loaded by Python", sourceAgreement: "installation target versus loaded source",
  checkoutSource: "Brieflow working copy versus loaded source"
};
const next = {
  prohibition: "Check whether a restriction applies.",
  conflict: "Resolve the conflicting instructions.",
  lab_rules: "Confirm the applicable laboratory rules.",
  registry: "Confirm the laboratory pipeline listing.",
  project_rules: "Review the screen's own instructions.",
  project_identity: "Confirm which screen the request covers.",
  qualification: "Confirm that the requested capability is qualified.",
  formal_approval: "Confirm the required institutional approvals.",
  researcher_scope: "Confirm current researcher approval for this screen and action.",
  action: "Confirm that approval covers the proposed action.",
  data_access: "Confirm which data may be accessed or shared.",
  resource_limits: "Confirm the permitted computing limits.",
  stop_conditions: "Clarify when work must stop."
};

function report(records, checklist, skill) {
  const {plan, scope, repo, runtime} = records;
  const evidence = records.complete ?? {};
  const policy = checkedFixture(checklist, skill);
  const result = assess(plan, scope, repo, runtime, policy, evidence);
  const unmet = policy ? policy.checks.filter(([key, value]) => evidence[key] !== value &&
    !(key === "prohibition" && evidence[key] === "present"))
    .map(([key]) => key) : ["checklist"];
  const lines = [];
  let reason;
  if (result.outcome === "blocked") reason = "prohibition — The requested action is prohibited.";
  else if (!policy) reason = "checklist — The permission checklist could not be verified.";
  else if (unmet.length) {
    const key = unmet.find(k => k === "lab_rules" || k === "registry") || unmet[0];
    reason = key + " — " + next[key];
  } else if (result.finding === "consistent") reason = "all_checks_met — Review complete.";
  else reason = "project_identity — " + (result.finding === "mismatch"
    ? "The evidence disagrees with the plan." : "Identity still needs confirmation.");
  lines.push(result.outcome + " — " + reason, "Fictional identity review — " + result.finding);
  if (unmet.length) lines.push("Unresolved permission checks — " + unmet.join(", "));
  const sections = {project: "Screen named in the scope record", repository: "Software copies", environment: "Python environment"};
  for (const [area, title] of Object.entries(sections)) {
    const details = [];
    for (const [group, label] of [["conflicts", "Mismatch"], ["missing", "Unverified"], ["changed", "Local edits"]]) {
      const fields = result[group].filter(k => k.startsWith(area + ".")).map(k => {
        const field = k.split(".")[1];
        if (!Object.hasOwn(labels, field)) throw Error("Unmapped identity category");
        return labels[field];
      });
      if (fields.length) details.push(label + " — " + fields.join(", "));
    }
    lines.push(title + " — " + (details.join(". ") || "Consistent"));
  }
  if (result.outcome === "blocked") lines.push("Stop. Approval cannot waive this restriction.");
  else if (!policy) lines.push("Confirm the applicable checklist before reassessment.");
  else if (!unmet.length && result.finding !== "consistent") {
    const first = result.conflicts[0] || result.changed[0] || result.missing[0];
    if (first.startsWith("project.")) lines.push("Confirm the intended screen and its approval.");
    else if (first.startsWith("repository.")) lines.push("Confirm the intended software copies and preserve local edits.");
    else lines.push("Confirm the intended Python environment and Brieflow source.");
  }
  lines.push("Compatibility and scientific quality were not tested. No execution rights granted.");
  return lines.join("\n");
}

function testReport(policy, skill) {
  const base = fictionalRecords(policy);
  let count = 0;
  function check(patch, outcome, phrases, fixture = policy) {
    const records = {...base};
    for (const [key, value] of Object.entries(patch)) {
      records[key] = value === null ? null : {...base[key], ...value};
    }
    const text = report(records, fixture, skill);
    if (!text.startsWith(outcome + " — ") || !text.endsWith("No execution rights granted.") ||
        (outcome === "blocked" && text.includes("Unresolved permission checks — prohibition")) ||
        !phrases.every(p => text.includes(p)) || /PRIVATE|Alpha|prefix-A|nested-A|undefined/.test(text)) {
      throw Error("Report case " + (count + 1) + " failed");
    }
    count++;
  }
  check({}, "review_only", ["all_checks_met", "Fictional identity review — consistent"]);
  check({complete: {researcher_scope: "revoked"}}, "hold",
    ["Confirm current researcher approval", "Screen named in the scope record — Consistent"]);
  check({complete: null}, "documentation_only", ["lab_rules — Confirm", "registry"]);
  check({repo: {engineClean: false}}, "hold", ["Local edits — Brieflow files", "preserve local edits"]);
  for (const [key] of policy.checks) {
    check({complete: {[key]: "PRIVATE"}}, ["lab_rules", "registry"].includes(key) ?
      "documentation_only" : "hold", [key + " — " + next[key]]);
  }
  check({scope: {project: "PRIVATE"}, repo: {engineClean: false}, runtime: null}, "hold",
    ["Mismatch — screen covered by approval", "Local edits — Brieflow files", "Unverified — current Python session"]);
  check({runtime: {loadedRoot: "/PRIVATE", note: "PRIVATE"}}, "hold",
    ["Mismatch — source loaded by Python", "Confirm the intended Python environment"]);
  check({repo: {revision: "c".repeat(40), checkoutClean: false}, runtime: {pythonSeries: null}},
    "hold", ["Mismatch — screen revision", "Local edits — screen files", "Unverified — Python version"]);
  check({repo: null}, "hold", ["Unverified — current review session", "current repository evidence"]);
  check({complete: {researcher_scope: "revoked", registry: null}, runtime: null},
    "documentation_only", ["registry — Confirm", "registry, researcher_scope", "current Python session"]);
  check({complete: {prohibition: "present", registry: null}}, "blocked", ["prohibition — The requested", "Stop."]);
  check({}, "documentation_only", ["checklist — The permission"], null);
  check({complete: {prohibition: "present"}}, "blocked", ["Stop."], null);
  check({}, "documentation_only", ["checklist — The permission"], {...policy, revision: 2});
  // Exercise all twelve combinations through the final researcher-facing text.
  for (const [finding, patch] of [
    ["consistent", {}], ["unverified", {scope: null}], ["mismatch", {scope: {project: "PRIVATE"}}]
  ]) {
    for (const [complete, outcome] of [
      [{prohibition: "present"}, "blocked"], [{lab_rules: null}, "documentation_only"],
      [{stop_conditions: "pending"}, "hold"], [{}, finding === "consistent" ? "review_only" : "hold"]
    ]) {
      check({...patch, complete}, outcome, ["Fictional identity review — " + finding]);
    }
  }
  for (const [field, value] of [["project", "unknown"], ["session", "UNKNOWN"],
    ["pythonSeries", "unknown"], ["pythonSeries", "3.x"], ["interpreter", "n/a"],
    ["context", "unverified"], ["checkout", "unavailable"]]) {
    const patch = {};
    for (const key of ["plan", "repo", "runtime", "scope"]) {
      if (Object.hasOwn(base[key], field)) patch[key] = {[field]: value};
    }
    check(patch, "hold", ["Fictional identity review — unverified"]);
  }
  check({plan: null}, "hold", ["Fictional identity review — unverified"]);
  check({runtime: {pythonSeries: "3.x"}, repo: {revision: "c".repeat(40)}}, "hold",
    ["Mismatch — screen revision", "Unverified — Python version"]);
  return count;
}
if (typeof module !== "undefined" && require.main === module) {
  const base = "../plugins/brieflow-codex/skills/brieflow-amarel/";
  const policy = require(base + "references/policy.json");
  const skill = require("node:fs").readFileSync(__dirname + "/" + base + "SKILL.md", "utf8");
  console.log(testReport(policy, skill) + " synthetic report cases passed");
}
