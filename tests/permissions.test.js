// Phase 6C.1–6. Fictional action identifiers only. No commands or tool access.
const {assess, checkedFixture, fictionalRecords} = require("./combined.test.js");
const {valid} = require("./identity.test.js");

// Categories describe effects. They never imply a grant.
const actions = new Map([
  ["explain_guidance", ["guidance"]],
  ["draft_synthetic_issue", ["guidance"]],
  ["inspect_metadata", ["inspection"]],
  ["read_private_summary", ["inspection", "private_data"]],
  ["edit_development_notes", ["change"]],
  ["install_test_dependency", ["change", "external_access"]],
  ["preview_launcher", ["compute", "change"]],
  ["submit_job", ["compute", "change"]],
  ["monitor_job", ["inspection"]],
  ["cancel_job", ["job_control", "change"]],
  ["resume_job", ["job_control", "compute", "change"]],
  ["transfer_private_files", ["private_data", "disclosure", "change"]],
  ["push_code", ["disclosure", "change"]],
  ["delete_test_output", ["destructive", "change"]],
  ["publish_issue_automatically", ["excluded"]],
  ["modify_active_production", ["excluded"]],
  ["add_workflow_manager", ["excluded"]],
  ["replace_native_launcher_or_engine", ["excluded"]]
]);

const storage = ["retainedMiB", "retainedFiles"];
const jobLimits = ["cpus", "memoryMiB", "minutes", "gpus", "scratchMiB", "scratchFiles"];
const limits = [...jobLimits, ...storage];
const compute = ["cluster", "environment", "partition", "configuration", "output", ...jobLimits];
const job = ["cluster", "job", "submission"];
const targets = new Map([
  ["inspect_metadata", ["file"]],
  ["read_private_summary", ["file", "dataScope"]],
  ["edit_development_notes", ["file", "edit"]],
  ["install_test_dependency", ["environment", "packageVersion", "source"]],
  ["preview_launcher", compute],
  ["submit_job", [...compute, "attemptType"]],
  ["monitor_job", job],
  ["cancel_job", job],
  ["resume_job", [...new Set([...job, ...compute])]],
  ["transfer_private_files", ["dataScope", "source", "destination", "recipient", "mode", ...storage]],
  ["push_code", ["revision", "destination", "branch"]],
  ["delete_test_output", ["output"]]
]);
const planFields = ["project", "checkout", "environment", "revision"];
function fieldsFor(action, attemptType) {
  const prior = action === "submit_job" && attemptType === "retry" ? ["job", "submission"] : [];
  return ["project", "checkout", ...targets.get(action), ...prior];
}

function boundaryIssues(action, plan, approved, requested) {
  if (!targets.has(action)) {
    if (!actions.get(action)?.includes("guidance")) return ["action"];
    return [approved, requested].every(record => record && typeof record === "object" &&
      !Array.isArray(record) && Object.keys(record).length === 0) ? [] : ["parameters"];
  }
  const fields = fieldsFor(action, requested?.attemptType);
  const issues = [];
  for (const record of [approved, requested]) {
    if (!record || typeof record !== "object" || Array.isArray(record) ||
        Object.keys(record).some(key => !fields.includes(key))) return ["parameters"];
  }
  for (const field of fields) {
    const ceiling = approved[field], value = requested[field];
    let covered = Object.hasOwn(approved, field) && Object.hasOwn(requested, field);
    if (limits.includes(field)) {
      const minimum = ["gpus", "scratchMiB", "scratchFiles"].includes(field) ? 0 : 1;
      covered &&= Number.isSafeInteger(ceiling) && Number.isSafeInteger(value) &&
        value >= minimum && value <= ceiling;
    } else {
      covered &&= valid(value) && /^[A-Za-z0-9_-]+$/.test(value) && value === ceiling &&
        (!planFields.includes(field) || value === plan?.[field]);
    }
    if (!covered) issues.push(field);
  }
  return issues;
}

// Context represents an independent current lookup, never the request's own claim.
function approvalStatus(item, context) {
  const {plan, approved, approvalId} = item.records ?? {};
  if (!valid(context?.session) || context.session !== plan?.session ||
      context.interrupted !== false) return "reassess";
  const time = value => Number.isSafeInteger(value) && value >= 0;
  if (!time(context.now) || !Array.isArray(context.entries)) return "unverified";
  const matches = context.entries.filter(entry => entry?.action === item.action &&
    entry.project === plan.project);
  if (matches.length !== 1) return "unverified";
  const entry = matches[0];
  if (entry.checkedAt !== context.now ||
      entry.session !== context.session || !valid(entry.id)) return "unverified";
  if (entry.status === "revoked") return "revoked";
  if (entry.status !== "active") return "unverified";
  if (entry.id !== approvalId) return "superseded";
  if (!time(entry.start) || !time(entry.end) || entry.end <= entry.start) return "unverified";
  if (context.now < entry.start) return "pending";
  if (context.now >= entry.end) return "expired";
  // Compare exact approved ceilings here, even if the request would fit both.
  const bounds = entry.bounds;
  const fields = fieldsFor(item.action, bounds?.attemptType);
  if (!bounds || !approved || Array.isArray(bounds) || typeof bounds !== "object" ||
      Object.keys(bounds).length !== fields.length ||
      fields.some(key => !Object.hasOwn(bounds, key) ||
        !Object.hasOwn(approved, key) || bounds[key] !== approved[key])) return "scope_changed";
  return "current";
}

// Model one project and accounting period. Each compute item represents one allocation.
const usageKeys = ["jobs", "cpus", "memoryMiB", "gpus", "cpuMinutes", "gpuMinutes",
  "attempts", "retries", "scratchMiB", "scratchFiles", ...storage];
const physical = ["scratchMiB", "scratchFiles", ...storage];
const quantity = n => Number.isSafeInteger(n) && n >= 0;
function resourceReview(requests, context) {
  const demand = Object.fromEntries(usageKeys.map(key => [key, 0]));
  const relevant = new Set();
  const unknown = new Set();
  const itemCosts = requests.map(item => {
    if (item?.action === "transfer_private_files") return storage;
    if (!actions.get(item?.action)?.includes("compute")) return [];
    return usageKeys.filter(key => !storage.includes(key));
  });
  const budget = context?.budget;
  requests.forEach((item, index) => {
    const keys = itemCosts[index];
    if (!keys.length) return;
    const r = item.requested ?? {};
    if (!budget || !valid(context.session) || budget.session !== context.session ||
        !quantity(context.now) || budget.checkedAt !== context.now || budget.complete !== true ||
        !valid(budget.project) || budget.project !== r.project ||
        budget.project !== item.records?.plan?.project ||
        !valid(context.period) || context.period !== budget.period ||
        (item.action === "transfer_private_files" ? budget.destination !== r.destination :
          budget.cluster !== r.cluster)) {
      unknown.add("accounting");
    }
    for (const key of keys) {
      relevant.add(key);
      let cost = r[key];
      if (key === "jobs" || key === "attempts") cost = 1;
      if (key === "retries") {
        if (item.action === "submit_job" && !["initial", "retry"].includes(r.attemptType)) {
          unknown.add(key);
        }
        cost = Number(item.action === "resume_job" || r.attemptType === "retry");
      }
      if (key === "cpuMinutes" || key === "gpuMinutes") {
        const units = key === "cpuMinutes" ? r.cpus : r.gpus;
        cost = quantity(units) && quantity(r.minutes) ? units * r.minutes : null;
      }
      if (!quantity(cost) || !quantity(demand[key] + cost)) unknown.add(key);
      else demand[key] += cost;
    }
  });
  const exceeded = [];
  for (const key of relevant) {
    const {limit, used, reserved, free, reserve} = budget?.[key] ?? {};
    const disk = physical.includes(key);
    if (![limit, used, reserved, ...(disk ? [free, reserve] : [])].every(quantity)) {
      unknown.add(key);
      continue;
    }
    // Free capacity already reflects existing usage. Deduct pending commitments only once.
    if (demand[key] > limit - used - reserved ||
        (disk && demand[key] > free - reserve - reserved)) exceeded.push(key);
  }
  return {unknown: [...unknown], exceeded, itemCosts};
}

// One normalized incident for the selected work. Advice only, never job control.
function interruptionReview(item, context, lookupStatus) {
  if (!targets.has(item?.action)) return [];
  const reasons = new Set();
  if (context?.interrupted !== false) reasons.add("session_interrupted");
  if (lookupStatus !== "current" || item.records?.complete?.researcher_scope !== "current")
    reasons.add("check_authorization");
  if (item.records?.complete?.stop_conditions !== "clear") reasons.add("stop_condition");
  const state = context?.incident;
  if (!state || !valid(state.session) || state.session !== context.session ||
      !quantity(state.checkedAt) || state.checkedAt !== context.now ||
      !valid(state.project) || state.project !== item.records?.plan?.project ||
      state.complete !== true) return [...reasons, "refresh_state"];
  if (state.pause === "all") reasons.add("researcher_pause");
  else if (state.pause === "new_work") {
    if (!["monitor_job", "cancel_job"].includes(item.action)) reasons.add("researcher_pause");
  } else if (state.pause !== "clear") reasons.add("clarify_pause");
  const r = item.requested;
  const retry = item.action === "resume_job" || (item.action === "submit_job" && r?.attemptType === "retry");
  const computeAction = actions.get(item.action).includes("compute");
  const jobAction = retry || targets.get(item.action).includes("job");
  if ((computeAction || jobAction) && (!valid(state.cluster) || state.cluster !== r?.cluster ||
      (jobAction && job.some(field => !valid(state[field]) || state[field] !== r?.[field])))) {
    reasons.add("check_job_identity");
  }
  if (item.action === "cancel_job" && !["pending", "running"].includes(state.jobState))
    reasons.add("confirm_active_job");
  if (computeAction) {
    if (state.controller !== "idle" || state.lock !== "clear") reasons.add("check_controller");
    const failed = ["failed", "out_of_memory", "timeout", "cancelled"].includes(state.jobState);
    if (failed) {
      if (!retry || state.recoveryReviewed !== true) reasons.add(state.jobState);
    } else if (retry || state.jobState !== "none") reasons.add("reconcile_job");
    if (state.outputsProtected !== true || (retry && state.evidencePreserved !== true))
      reasons.add("preserve_evidence");
  }
  if ((computeAction || item.action === "transfer_private_files") && state.storage !== "available")
    reasons.add("check_storage");
  if (item.action === "transfer_private_files" &&
      (state.outputsProtected !== true || state.transferPending !== false))
    reasons.add("reconcile_transfer");
  if (item.action === "delete_test_output" && (state.evidencePreserved !== true ||
      state.outputsProtected !== true || !valid(state.verifiedOutput) || state.verifiedOutput !== r?.output ||
      state.transferVerified !== true || state.transferPending !== false ||
      state.jobState !== "none" || state.controller !== "idle" ||
      state.lock !== "clear")) reasons.add("preserve_evidence");
  return [...reasons];
}

// A single pre-action observation cannot confirm the result of a sibling action.
function groupConflicts(requests) {
  const conflicts = new Set();
  const seen = new Set();
  const changes = requests.filter(item => actions.get(item?.action)?.includes("change"));
  for (const item of changes) {
    if (seen.has(item.action)) conflicts.add(item.action);
    seen.add(item.action);
  }
  if (changes.length > 1 && seen.has("delete_test_output")) {
    for (const item of changes) conflicts.add(item.action);
  }
  const launches = changes.filter(item => actions.get(item.action).includes("compute"));
  if (launches.length > 1 || (launches.length && seen.has("cancel_job"))) {
    for (const item of launches) conflicts.add(item.action);
    if (seen.has("cancel_job")) conflicts.add("cancel_job");
  }
  return conflicts;
}

function reviewActions(items, policy, context) {
  const requests = Array.isArray(items) ? (items.length ? Array.from(items) : [null]) : [items];
  const conflicts = groupConflicts(requests);
  const {unknown, exceeded, itemCosts} = resourceReview(requests, context);
  const reviews = requests.map((item, index) => {
    const categories = actions.get(item?.action) ?? ["unknown"];
    const {plan, scope, repo, runtime, complete, coveredAction, approved} = item?.records ?? {};
    const evidence = {...complete};
    if (itemCosts[index].length && (unknown.length || exceeded.length)) {
      evidence.resource_limits = "unverified";
    }
    const issues = boundaryIssues(item?.action, plan, approved, item?.requested);
    if (categories.includes("excluded")) evidence.prohibition = "present";
    if (coveredAction !== item?.action) issues.push("coverage");
    const lookupStatus = targets.has(item?.action) ? approvalStatus(item, context) : null;
    const escalation = interruptionReview(item, context, lookupStatus);
    if (conflicts.has(item?.action)) escalation.push("reassess_group");
    if (escalation.length) evidence.stop_conditions = "unverified";
    if (lookupStatus && lookupStatus !== "current") evidence.researcher_scope = "unverified";
    for (const field of issues) {
      if (limits.includes(field)) evidence.resource_limits = "unverified";
      else if (["dataScope", "recipient", "destination"].includes(field)) evidence.data_access = "unverified";
      else evidence.action = "unverified";
    }
    const {outcome, finding} = assess(plan, scope, repo, runtime, policy, evidence);
    return {categories, outcome, finding, issues, lookupStatus, escalation};
  });
  const outcome = ["blocked", "documentation_only", "hold", "review_only"]
    .find(level => reviews.some(review => review.outcome === level));
  return {reviews, outcome, resources: {unknown, exceeded}, executionPermitted: false};
}

function fictionalRequest(base, action, patch = {}) {
  const values = {cpus: 4, memoryMiB: 4096, minutes: 30, gpus: 0, scratchMiB: 128,
    scratchFiles: 8, retainedMiB: 64, retainedFiles: 2, attemptType: "initial"};
  const approved = targets.has(action) ? Object.fromEntries(fieldsFor(action).map(field =>
    [field, values[field] ?? base.plan[field] ?? field + "-A"])) : {};
  return {action, requested: {...approved}, records: {...base, coveredAction: action, approvalId: "grant-A",
    approved, complete: {...base.complete, ...patch}}};
}

// One current scope entry per fictional project and action. Times are UTC seconds.
function fictionalContext(base, items = []) {
  const {session, project} = base.plan;
  const period = "period-A";
  const budget = {project, session, period, checkedAt: 100, complete: true,
    cluster: "cluster-A", destination: "destination-A"};
  for (const key of usageKeys) {
    budget[key] = {limit: 10000, used: 0, reserved: 0};
    if (physical.includes(key)) Object.assign(budget[key], {free: 10000, reserve: 0});
  }
  const list = Array.isArray(items) ? items : [items];
  const jobState = list.some(i => i?.action === "cancel_job") ? "running" :
    list.some(i => i?.action === "resume_job" || i?.requested?.attemptType === "retry") ? "failed" : "none";
  const incident = {session, project, checkedAt: 100, complete: true, pause: "clear",
    cluster: "cluster-A", job: "job-A", submission: "submission-A", jobState,
    controller: "idle", lock: "clear", storage: "available", transferVerified: true, transferPending: false,
    verifiedOutput: "output-A", evidencePreserved: true, outputsProtected: true, recoveryReviewed: true};
  return {now: 100, session, period, budget, incident, interrupted: false, entries: [...targets.keys()].map(action => ({
    action, session, project, checkedAt: 100, id: "grant-A", status: "active",
    start: 90, end: 110, bounds: fictionalRequest(base, action).records.approved
  }))};
}

function testPermissions(checklist, skill) {
  const policy = checkedFixture(checklist, skill);
  if (!policy) throw Error("Invalid reference checklist");
  const base = fictionalRecords(policy);
  const request = (action, patch) => fictionalRequest(base, action, patch);
  let count = 0;
  function check(items, expected, fixture = policy) {
    const actual = reviewActions(items, fixture, fictionalContext(base, items));
    if (actual.outcome !== expected || actual.executionPermitted !== false ||
        JSON.stringify(actual).includes("PRIVATE")) throw Error("Permission case " + (count + 1));
    count++;
    return actual.reviews;
  }
  for (const [action, categories] of actions) {
    if (categories.includes("excluded")) {
      check([request(action)], "blocked");
      check([{action}], "blocked", null);
    } else {
      check([request(action)], "review_only");
      check([request(action, {action: "uncovered"})], "hold");
    }
  }
  for (const items of [null, [], [null], [{action: "inspect_metadata"}]]) {
    check(items, "documentation_only");
  }
  for (const action of ["PRIVATE", "constructor", null, {approved: true}]) {
    check([request(action)], "hold");
  }
  check([request("PRIVATE", {prohibition: "present"})], "blocked");
  check([request("inspect_metadata", {researcher_scope: "revoked"})], "hold");
  check([request("transfer_private_files", {data_access: "uncovered"})], "hold");
  check([request("submit_job", {resource_limits: "exceeded"})], "hold");
  check([request("resume_job", {stop_conditions: "stop"})], "hold");
  check([request("push_code", {registry: null})], "documentation_only");
  const edit = request("edit_development_notes");
  check([{...edit, records: {...edit.records, scope: null}}], "hold");
  check([{action: "monitor_job", records: base}], "hold");
  const monitoring = request("monitor_job");
  check([{...monitoring, action: "cancel_job"}], "hold");
  check(request("publish_issue_automatically"), "blocked", null);
  const reviews = check([request("monitor_job"), request("cancel_job", {action: null})], "hold");
  if (reviews[0].outcome !== "review_only" || reviews[1].outcome !== "hold") {
    throw Error("Coverage carried between actions");
  }
  check([request("publish_issue_automatically"), request("inspect_metadata", {lab_rules: null})], "blocked");
  check([request("cancel_job", {action: null}), request("inspect_metadata", {lab_rules: null})], "documentation_only");
  const [preview, read, draft] = check([
    request("preview_launcher"), request("read_private_summary"), request("draft_synthetic_issue")
  ], "review_only");
  if (!preview.categories.includes("change") || !read.categories.includes("private_data") ||
      draft.categories.join() !== "guidance") throw Error("Effect classification");
  return count;
}
function testBoundaries(checklist, skill) {
  const policy = checkedFixture(checklist, skill);
  if (!policy) throw Error("Invalid reference checklist");
  const base = fictionalRecords(policy);
  const request = action => fictionalRequest(base, action);
  let count = 0;
  function check(item, expected, issues) {
    const result = reviewActions(item, policy, fictionalContext(base));
    if (result.outcome !== expected || result.executionPermitted !== false ||
        JSON.stringify(result.reviews.at(-1).issues) !== JSON.stringify(issues) ||
        JSON.stringify(result).includes("PRIVATE")) throw Error("Boundary case " + (count + 1));
    count++;
  }
  for (const action of targets.keys()) {
    for (const field of fieldsFor(action)) {
      const changed = request(action);
      changed.requested[field] = limits.includes(field) ? changed.requested[field] + 1 : "PRIVATE";
      check(changed, "hold", [field]);
      const omitted = request(action);
      delete omitted.records.approved[field];
      check(omitted, "hold", [field]);
    }
  }
  for (const [field, value] of [["cpus", 0], ["minutes", 1.5], ["gpus", -1],
    ["scratchMiB", "0"], ["memoryMiB", null], ["minutes", Number.MAX_SAFE_INTEGER + 1]]) {
    const item = request("submit_job");
    item.requested[field] = value;
    check(item, "hold", [field]);
  }
  const smaller = request("submit_job");
  Object.assign(smaller.requested, {cpus: 1, minutes: 5, scratchMiB: 0});
  check(smaller, "review_only", []);
  for (const field of planFields) {
    const item = request(field === "revision" ? "push_code" : "submit_job");
    item.requested[field] = item.records.approved[field] = "PRIVATE";
    check(item, "hold", [field]);
  }
  for (const action of ["explain_guidance", "edit_development_notes"]) {
    const item = request(action);
    item.requested.PRIVATE = true;
    check(item, "hold", ["parameters"]);
  }
  for (const value of ["*", "../PRIVATE", "unknown", null]) {
    const item = request("inspect_metadata");
    item.requested.file = item.records.approved.file = value;
    check(item, "hold", ["file"]);
  }
  const transfer = request("transfer_private_files");
  delete transfer.requested.recipient;
  transfer.requested.destination = "PRIVATE";
  check([request("read_private_summary"), transfer], "hold", ["destination", "recipient"]);
  transfer.records.complete.registry = null;
  check(transfer, "documentation_only", ["destination", "recipient"]);
  transfer.records.complete.prohibition = "present";
  check(transfer, "blocked", ["destination", "recipient"]);
  return count;
}
function testApprovalLifetime(checklist, skill) {
  const policy = checkedFixture(checklist, skill);
  if (!policy) throw Error("Invalid reference checklist");
  const base = fictionalRecords(policy);
  const sample = () => fictionalRequest(base, "submit_job");
  let count = 0;
  function check(change, status, outcome = "hold") {
    const item = sample();
    const context = fictionalContext(base);
    const entry = context.entries.find(row => row.action === item.action);
    change(entry, context, item);
    context.incident.checkedAt = context.budget.checkedAt = context.now;
    context.incident.session = context.session;
    context.budget.session = context.session;
    const result = reviewActions(item, policy, context);
    if (result.reviews[0].lookupStatus !== status || result.outcome !== outcome ||
        result.executionPermitted !== false || JSON.stringify(result).includes("PRIVATE")) {
      throw Error("Approval lifetime case " + (count + 1));
    }
    count++;
  }
  for (const [now, status] of [[89, "pending"], [90, "current"], [109, "current"],
                               [110, "expired"], [111, "expired"]]) {
    check((entry, ctx) => { ctx.now = entry.checkedAt = now; }, status,
      status === "current" ? "review_only" : "hold");
  }
  for (const value of [null, -1, "100", 99.5, Number.MAX_SAFE_INTEGER + 1]) {
    check((entry, ctx) => { ctx.now = entry.checkedAt = value; }, "unverified");
    check(entry => { entry.start = value; }, "unverified");
    check(entry => { entry.end = value; }, "unverified");
  }
  for (const patch of [{start: 110}, {end: 89}, {status: "unknown"}, {checkedAt: 99},
    {checkedAt: 101}, {project: "PRIVATE"}, {session: "old"}, {id: null}, {action: "monitor_job"}]) {
    check(entry => Object.assign(entry, patch), "unverified");
  }
  check((entry, ctx) => { ctx.entries = []; }, "unverified");
  check((entry, ctx) => ctx.entries.push({...entry, status: "revoked"}), "unverified");
  check(entry => { entry.status = "revoked"; }, "revoked");
  check(entry => { entry.status = "revoked"; entry.session = "old"; }, "unverified");
  check(entry => { entry.status = "revoked"; entry.checkedAt = 99; }, "unverified");
  check(entry => { entry.status = "revoked"; entry.end = 999; }, "revoked");
  check(entry => { entry.id = "PRIVATE"; }, "superseded");
  check((entry, ctx, item) => {
    entry.id = "grant-B";
    item.records.approvalId = "PRIVATE";
    item.records.claimedRenewal = true;
  }, "superseded");
  check((entry, ctx, item) => { entry.id = item.records.approvalId = "grant-B"; },
    "current", "review_only");
  check((entry, ctx, item) => {
    entry.id = item.records.approvalId = "grant-B";
    item.records.complete.researcher_scope = "revoked";
  }, "current");
  check((entry, ctx) => { ctx.interrupted = true; }, "reassess");
  check((entry, ctx) => { ctx.session = "review-B"; }, "reassess");
  check((entry, ctx, item) => {
    ctx.session = entry.session = "review-B";
    for (const key of ["plan", "scope", "repo", "runtime"]) {
      item.records[key] = {...item.records[key], session: ctx.session};
    }
  }, "current", "review_only");
  check(entry => { entry.bounds.cpus = 8; }, "scope_changed");
  check(entry => { entry.bounds.output = "PRIVATE"; }, "scope_changed");
  check((entry, ctx, item) => {
    item.records.approved.cpus = item.requested.cpus = 8;
  }, "scope_changed");
  check((entry, ctx, item) => {
    entry.status = "revoked";
    item.records.complete.registry = null;
  }, "revoked", "documentation_only");
  check((entry, ctx, item) => {
    entry.status = "revoked";
    item.records.complete.prohibition = "present";
  }, "revoked", "blocked");
  const ctx = fictionalContext(base);
  ctx.entries.find(row => row.action === "monitor_job").status = "revoked";
  const mixed = reviewActions([sample(), fictionalRequest(base, "monitor_job")], policy, ctx);
  if (mixed.outcome !== "hold" || mixed.reviews[0].outcome !== "review_only" ||
      mixed.reviews[1].lookupStatus !== "revoked" || mixed.executionPermitted) throw Error("Mixed scope");
  count++;
  if (reviewActions(sample(), policy).outcome !== "hold") throw Error("Missing lookup");
  count++;
  return count;
}
function testResources(checklist, skill) {
  const policy = checkedFixture(checklist, skill);
  if (!policy) throw Error("Invalid reference checklist");
  const base = fictionalRecords(policy);
  const request = action => fictionalRequest(base, action);
  let count = 0;
  function check(items, update, outcome, unknown = [], exceeded = []) {
    const context = fictionalContext(base, items);
    update(context.budget, context);
    const result = reviewActions(items, policy, context);
    if (result.outcome !== outcome || result.executionPermitted !== false ||
        JSON.stringify(result.resources) !== JSON.stringify({unknown, exceeded}) ||
        JSON.stringify(result).includes("PRIVATE")) throw Error("Resource case " + (count + 1));
    count++;
  }
  const job = request("submit_job"), retry = request("resume_job");
  const transfer = request("transfer_private_files");
  const costs = {jobs: 1, cpus: 4, memoryMiB: 4096, gpus: 0, cpuMinutes: 120,
    gpuMinutes: 0, attempts: 1, retries: 1, scratchMiB: 128, scratchFiles: 8,
    retainedMiB: 64, retainedFiles: 2};
  for (const [key, cost] of Object.entries(costs)) {
    const item = storage.includes(key) ? transfer : retry;
    const set = adjustment => budget => Object.assign(budget[key],
      {used: 3, reserved: 2, limit: 5 + cost + adjustment});
    check(item, set(0), "review_only");
    check(item, set(-1), "hold", [], [key]);
    check(item, b => { delete b[key].reserved; }, "hold", [key]);
    check(item, b => { b[key].used = -1; }, "hold", [key]);
    if (physical.includes(key)) {
      const headroom = extra => b => Object.assign(b[key],
        {used: 100, free: cost + 7 + extra, reserved: 4, reserve: 3});
      check(item, headroom(0), "review_only");
      check(item, headroom(-1), "hold", [], [key]);
      check(item, b => { b[key].free = null; }, "hold", [key]);
    }
  }
  for (const patch of [{project: "PRIVATE"}, {session: "old"}, {period: "old"},
    {checkedAt: 99}, {checkedAt: 101}, {complete: false}, {cluster: "other"}]) {
    check(job, b => Object.assign(b, patch), "hold", ["accounting"]);
  }
  check(transfer, b => { b.destination = "other"; }, "hold", ["accounting"]);
  check([job, retry], b => { b.jobs.limit = 1; b.cpuMinutes.limit = 239; },
    "hold", [], ["jobs", "cpuMinutes"]);
  check([transfer, transfer], b => { b.retainedMiB.free = 127; }, "hold", [], ["retainedMiB"]);
  check([job, request("cancel_job")], b => { b.jobs.limit = b.jobs.used = 1; }, "hold", [], ["jobs"]);
  check(retry, b => { b.retries.limit = 0; b.cpuMinutes.used = 9990; },
    "hold", [], ["cpuMinutes", "retries"]);
  check(job, b => { b.retries.limit = 0; }, "review_only");
  const resubmission = request("submit_job");
  const prior = {attemptType: "retry", job: "job-A", submission: "submission-A"};
  Object.assign(resubmission.requested, prior);
  check(resubmission, () => {}, "hold");
  Object.assign(resubmission.records.approved, prior);
  const retryBudget = (b, ctx) => {
    Object.assign(ctx.entries.find(row => row.action === "submit_job").bounds, prior);
    b.retries.limit = 1;
  };
  check(resubmission, retryBudget, "review_only");
  check(resubmission, (b, ctx) => { retryBudget(b, ctx); b.retries.used = 1; }, "hold", [], ["retries"]);
  const expanded = request("resume_job");
  expanded.requested.memoryMiB *= 2;
  check(expanded, () => {}, "hold");
  check([job, transfer], b => { b.scratchMiB.free = 0; b.retainedFiles.free = null; },
    "hold", ["retainedFiles"], ["scratchMiB"]);
  check([job, request("publish_issue_automatically")], b => { b.jobs.limit = 0; }, "blocked", [], ["jobs"]);
  check(fictionalRequest(base, "submit_job", {registry: null}),
    b => { b.jobs.limit = 0; }, "documentation_only", [], ["jobs"]);
  const gpu = request("submit_job");
  gpu.requested.gpus = gpu.records.approved.gpus = 1;
  const gpuBudget = (b, ctx) => {
    ctx.entries.find(row => row.action === gpu.action).bounds.gpus = 1;
    b.gpuMinutes.limit = 30;
  };
  check(gpu, gpuBudget, "review_only");
  check(gpu, (b, ctx) => { gpuBudget(b, ctx); b.gpuMinutes.reserved = 1; }, "hold", [], ["gpuMinutes"]);
  const huge = request("submit_job");
  huge.requested.minutes = Number.MAX_SAFE_INTEGER;
  check(huge, () => {}, "hold", ["cpuMinutes"]);
  check(request("monitor_job"), (b, ctx) => { delete ctx.budget; }, "review_only");
  return count;
}
function testInterruptions(checklist, skill) {
  const policy = checkedFixture(checklist, skill);
  if (!policy) throw Error("Invalid reference checklist");
  const base = fictionalRecords(policy);
  let count = 0;
  function check(action, patch, expected, outcome = "hold", update = () => {}) {
    const item = fictionalRequest(base, action);
    const context = fictionalContext(base, item);
    Object.assign(context.incident, patch);
    update(context, item);
    const result = reviewActions(item, policy, context);
    if (result.outcome !== outcome || result.executionPermitted !== false ||
        JSON.stringify(result.reviews[0].escalation) !== JSON.stringify(expected) ||
        JSON.stringify(result).includes("PRIVATE")) throw Error("Interruption case " + (count + 1));
    count++;
  }
  for (const action of targets.keys()) check(action, {pause: "all"}, ["researcher_pause"]);
  check("submit_job", {pause: "new_work"}, ["researcher_pause"]);
  check("monitor_job", {pause: "new_work", jobState: "unknown"}, [], "review_only");
  check("cancel_job", {pause: "new_work"}, [], "review_only");
  check("cancel_job", {pause: "new_work"}, ["check_authorization"], "hold",
    ctx => { ctx.entries.find(e => e.action === "cancel_job").status = "revoked"; });
  check("submit_job", {pause: "PRIVATE"}, ["clarify_pause"]);
  for (const patch of [{checkedAt: 99}, {checkedAt: 101}, {session: "old"},
    {project: "PRIVATE"}, {complete: false}]) check("resume_job", patch, ["refresh_state"]);
  check("submit_job", {}, ["refresh_state"], "hold", ctx => { delete ctx.incident; });
  check("monitor_job", {}, ["session_interrupted", "check_authorization"], "hold",
    ctx => { ctx.interrupted = true; });
  for (const field of job) check("cancel_job", {[field]: "PRIVATE"}, ["check_job_identity"]);
  for (const state of ["completed", "cancelled", "unknown", "failed"]) {
    check("cancel_job", {jobState: state}, ["confirm_active_job"]);
  }
  for (const state of ["running", "pending", "unknown", "completed"]) {
    check("resume_job", {jobState: state}, ["reconcile_job"]);
  }
  for (const state of ["out_of_memory", "timeout", "failed", "cancelled"]) {
    check("resume_job", {jobState: state, recoveryReviewed: false}, [state]);
    check("resume_job", {jobState: state, recoveryReviewed: true}, [], "review_only");
    check("submit_job", {jobState: state}, [state]);
  }
  for (const patch of [{controller: "active"}, {controller: null}, {lock: "held"}, {lock: "unknown"}]) {
    check("preview_launcher", patch, ["check_controller"]);
  }
  for (const field of ["outputsProtected", "evidencePreserved"]) {
    check("resume_job", {[field]: false}, ["preserve_evidence"]);
  }
  for (const action of ["submit_job", "resume_job", "transfer_private_files"]) {
    check(action, {storage: "full"}, ["check_storage"]);
    check(action, {storage: "unknown"}, ["check_storage"]);
  }
  for (const patch of [{transferVerified: false}, {evidencePreserved: false},
    {transferPending: true}, {controller: "active"}, {lock: "held"}, {jobState: "running"}]) {
    check("delete_test_output", patch, ["preserve_evidence"]);
  }
  for (const patch of [{transferPending: true}, {transferPending: null}, {outputsProtected: false}]) {
    check("transfer_private_files", patch, ["reconcile_transfer"]);
  }
  check("resume_job", {pause: "all", jobState: "timeout", recoveryReviewed: false,
    lock: "held", storage: "full", outputsProtected: false},
    ["researcher_pause", "check_controller", "timeout", "preserve_evidence", "check_storage"]);
  check("submit_job", {pause: "all"}, ["researcher_pause"], "blocked",
    (_, item) => { item.records.complete.prohibition = "present"; });
  check("submit_job", {pause: "all"}, ["researcher_pause"], "documentation_only",
    (_, item) => { item.records.complete.registry = null; });
  check("resume_job", {}, ["stop_condition"], "hold",
    (_, item) => { item.records.complete.stop_conditions = "stop"; });
  return count;
}
function testInteractions(checklist, skill) {
  const policy = checkedFixture(checklist, skill);
  if (!policy) throw Error("Invalid reference checklist");
  const base = fictionalRecords(policy);
  let count = 0;
  function check(names, update, expected, verify) {
    const items = names.map(action => fictionalRequest(base, action));
    const ctx = fictionalContext(base, items);
    update(ctx, items);
    const result = reviewActions(items, policy, ctx);
    if (result.outcome !== expected || result.executionPermitted !== false ||
        JSON.stringify(result).includes("PRIVATE") || !verify(result)) {
      throw Error("Interaction case " + (count + 1));
    }
    count++;
  }
  const unchanged = () => {};
  const grouped = result => result.reviews.every(row => row.escalation.includes("reassess_group"));
  for (const [action, categories] of actions) {
    if (categories.includes("change")) check([action, action], unchanged, "hold", grouped);
  }
  for (const pair of [["submit_job", "preview_launcher"], ["resume_job", "cancel_job"],
    ["submit_job", "delete_test_output"], ["transfer_private_files", "delete_test_output"]]) {
    check(pair, unchanged, "hold", grouped);
    check([...pair].reverse(), unchanged, "hold", grouped);
  }
  check(["monitor_job", "read_private_summary"], unchanged, "review_only",
    result => result.reviews.every(row => !row.escalation.length));
  const escalates = reason => result => result.reviews[0].escalation.includes(reason);
  for (const action of ["submit_job", "preview_launcher", "delete_test_output"]) {
    for (const value of [false, null]) {
      check([action], ctx => { ctx.incident.outputsProtected = value; }, "hold", escalates("preserve_evidence"));
    }
  }
  for (const value of [null, "PRIVATE"]) {
    check(["delete_test_output"], ctx => { ctx.incident.verifiedOutput = value; },
      "hold", escalates("preserve_evidence"));
  }
  for (const key of ["submission", "job"]) {
    for (const value of [null, "PRIVATE"]) {
      check(["submit_job"], (ctx, [item]) => {
        const retry = {attemptType: "retry", job: "job-A", submission: "submission-A"};
        Object.assign(item.requested, retry);
        Object.assign(item.records.approved, retry);
        Object.assign(ctx.entries.find(e => e.action === item.action).bounds, retry);
        ctx.incident.jobState = "failed";
        ctx.incident[key] = value;
      }, "hold", escalates("check_job_identity"));
    }
  }
  // Vary revocation, capacity, pause and policy priority independently.
  for (const revoked of [false, true]) for (const full of [false, true]) {
    for (const paused of [false, true]) for (const priority of ["normal", "missing", "prohibited"]) {
      const expected = priority === "prohibited" ? "blocked" : priority === "missing" ?
        "documentation_only" : revoked || full || paused ? "hold" : "review_only";
      check(["submit_job"], (ctx, [item]) => {
        if (revoked) ctx.entries.find(e => e.action === item.action).status = "revoked";
        if (full) ctx.budget.jobs.limit = 0;
        if (paused) ctx.incident.pause = "all";
        if (priority !== "normal") item.records.complete.registry = null;
        if (priority === "prohibited") item.records.complete.prohibition = "present";
      }, expected, result => result.resources.exceeded.includes("jobs") === full &&
        escalates("researcher_pause")(result) === paused &&
        escalates("check_authorization")(result) === revoked);
    }
  }
  return count;
}
if (typeof module !== "undefined" && require.main === module) {
  const base = "../plugins/brieflow-codex/skills/brieflow-amarel/";
  const policy = require(base + "references/policy.json");
  const skill = require("node:fs").readFileSync(__dirname + "/" + base + "SKILL.md", "utf8");
  console.log(testPermissions(policy, skill) + " synthetic permission cases passed");
  console.log(testBoundaries(policy, skill) + " synthetic boundary cases passed");
  console.log(testApprovalLifetime(policy, skill) + " synthetic lifetime cases passed");
  console.log(testResources(policy, skill) + " synthetic resource cases passed");
  console.log(testInterruptions(policy, skill) + " synthetic interruption cases passed");
  console.log(testInteractions(policy, skill) + " synthetic interaction cases passed");
}
