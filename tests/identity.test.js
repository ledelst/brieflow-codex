// Development-only specification. Inputs are fictional identifiers, never live paths.
function valid(value) {
  return typeof value === "string" && value.length > 0 && value === value.trim() &&
    !/^(unknown|unverified|unavailable|missing|none|null|n\/a|undefined|\?)$/i.test(value);
}

function compareIdentity(expected = {}, observed = {}) {
  return compareEvidence(expected, observed, ["project", "repository", "checkout",
    "revision", "engine", "environment", "source"]);
}

function compareEvidence(expected, observed, fields, repositoryReview = false) {
  const missing = [];
  const conflicts = [];
  const changed = [];
  function compare(field, left, right) {
    if (!valid(left) || !valid(right)) missing.push(field);
    else if (left !== right) conflicts.push(field);
  }
  // Discard stale observations rather than attributing them to this session.
  if (!valid(expected.session) || expected.session !== observed.session ||
      (repositoryReview && observed.stable !== true)) {
    return {finding: "unverified", missing: ["session"], conflicts, changed};
  }
  for (const field of fields) {
    compare(field, expected[field], observed[field]);
  }
  compare("enginePin", observed.enginePin, observed.engine);
  if (repositoryReview) compare("expectedPin", expected.engine, observed.enginePin);
  for (const field of ["checkoutClean", "engineClean"]) {
    if (observed[field] === false) changed.push(field);
    else if (observed[field] !== true) missing.push(field);
  }
  const finding = conflicts.length ? "mismatch" : (missing.length || changed.length) ? "unverified" : "consistent";
  return {finding, missing, conflicts, changed};
}

// Synthetic model for the reviewed 40-character Git identifiers only.
// These inputs stand for independently collected records, never user assertions.
function reviewRepository(expected, observed) {
  function normalize(record) {
    const fullId = value => typeof value === "string" && /^[0-9a-f]{40}$/.test(value)
      && !/^0+$/.test(value) ? value : undefined;
    return {...record, revision: fullId(record?.revision), engine: fullId(record?.engine),
      enginePin: fullId(record?.enginePin)};
  }
  return compareEvidence(normalize(expected), normalize(observed),
    ["project", "repository", "checkout", "engineRepository", "engineCheckout",
     "revision", "engine"], true);
}

function testIdentity() {
  const expected = Object.freeze({
    session: "review-A", project: "Alpha", repository: "repo-A", checkout: "copy-A",
    revision: "revision-A", engine: "engine-A", environment: "env-A", source: "source-A"
  });
  const current = Object.freeze({
    ...expected, enginePin: "engine-A", checkoutClean: true, engineClean: true,
    version: "same-version", owner: "same-owner"
  });
  let count = 0;
  function check(patch, finding, missing = [], conflicts = [], changed = []) {
    const actual = compareIdentity(expected, {...current, ...patch});
    if (JSON.stringify(actual) !== JSON.stringify({finding, missing, conflicts, changed})) {
      throw Error("Unexpected identity result for " + Object.keys(patch).join(", "));
    }
    count++;
  }
  check({}, "consistent");
  check({version: "different-label"}, "consistent"); // Version review is separate.
  for (const field of Object.keys(expected)) {
    check({[field]: undefined}, "unverified", field === "engine" ? ["engine", "enginePin"] : [field]);
    if (field !== "session") check({[field]: "other"}, "mismatch", [],
      field === "engine" ? ["engine", "enginePin"] : [field]);
  }
  check({enginePin: "other"}, "mismatch", [], ["enginePin"]);
  check({enginePin: null}, "unverified", ["enginePin"]);
  check({checkoutClean: false}, "unverified", [], [], ["checkoutClean"]);
  check({engineClean: false}, "unverified", [], [], ["engineClean"]);
  check({checkoutClean: "true"}, "unverified", ["checkoutClean"]);
  check({engineClean: null}, "unverified", ["engineClean"]);
  check({project: "Beta", engineClean: false}, "mismatch", [], ["project"], ["engineClean"]);
  check({session: "expired", project: "Beta"}, "unverified", ["session"]);
  check({source: "   ", verified: true}, "unverified", ["source"]);
  check({source: "source-B", environment: null}, "mismatch", ["environment"], ["source"]);
  return count;
}
function testRepository() {
  const expected = Object.freeze({
    session: "review-A", project: "Alpha", repository: "screen-A", checkout: "copy-A",
    engineRepository: "engine-A", engineCheckout: "nested-A",
    revision: "a".repeat(40), engine: "b".repeat(40)
  });
  const current = Object.freeze({...expected, enginePin: expected.engine,
    checkoutClean: true, engineClean: true, stable: true});
  const other = "c".repeat(40);
  let count = 0;
  function check(patch, finding, missing = [], conflicts = [], changed = [], plan = expected) {
    const actual = reviewRepository(plan, {...current, ...patch});
    if (JSON.stringify(actual) !== JSON.stringify({finding, missing, conflicts, changed})) {
      throw Error("Repository case " + (count + 1) + " failed");
    }
    count++;
  }
  check({}, "consistent");
  check({branch: null, latestRelease: "different"}, "consistent");
  for (const field of ["project", "repository", "checkout", "engineRepository", "engineCheckout", "revision"]) {
    check({[field]: null}, "unverified", [field]);
    check({[field]: other}, "mismatch", [], [field]);
  }
  check({engine: other}, "mismatch", [], ["engine", "enginePin"]);
  check({enginePin: other}, "mismatch", [], ["enginePin", "expectedPin"]);
  check({enginePin: other, engine: other}, "mismatch", [], ["engine", "expectedPin"]);
  check({enginePin: other, engine: null}, "mismatch", ["engine", "enginePin"], ["expectedPin"]);
  check({enginePin: null}, "unverified", ["enginePin", "expectedPin"]);
  check({engine: null}, "unverified", ["engine", "enginePin"]);
  for (const revision of ["abcdef1", "main", "0".repeat(40), "x".repeat(40)]) {
    check({revision}, "unverified", ["revision"], [], [], {...expected, revision});
  }
  check({stable: false, revision: other}, "unverified", ["session"]);
  check({session: "old"}, "unverified", ["session"]);
  check({engineClean: false, checkoutClean: null}, "unverified", ["checkoutClean"], [], ["engineClean"]);
  check({checkoutClean: false, engine: other}, "mismatch", [], ["engine", "enginePin"], ["checkoutClean"]);
  check({verified: true}, "unverified", ["session"], [], [], null);
  return count;
}

// The plan and repository use the same engineCheckout identities as 6B.2.
// Only normalized fictional observations enter this comparison.
function reviewEnvironment(plan, repository, runtime) {
  const missing = [], conflicts = [];
  function compare(field, expected, actual) {
    if (!valid(expected) || !valid(actual)) missing.push(field);
    else if (expected !== actual) conflicts.push(field);
  }
  if (!valid(plan?.session) || plan.session !== runtime?.session ||
      runtime.stable !== true || !valid(plan.context) || plan.context !== runtime.context) {
    return {finding: "unverified", missing: ["runtimeContext"], conflicts};
  }
  for (const field of ["project", "environment", "interpreter"]) {
    compare(field, plan[field], runtime[field]);
  }
  const series = value => valid(value) && /^[1-9]\d*\.(0|[1-9]\d*)$/.test(value) ? value : null;
  compare("pythonSeries", series(plan.pythonSeries), series(runtime.pythonSeries));
  compare("pythonPrefix", plan.environment, runtime.pythonPrefix);
  compare("activePrefix", runtime.environment, runtime.pythonPrefix);
  // This model covers editable installations only.
  compare("installation", plan.installation === "editable" ? plan.installation : null,
    runtime.installation);
  compare("editableRoot", plan.engineCheckout, runtime.editableRoot);
  compare("loadedRoot", plan.engineCheckout, runtime.loadedRoot);
  compare("sourceAgreement", runtime.editableRoot, runtime.loadedRoot);
  if (repository?.session !== plan.session || repository.stable !== true) {
    missing.push("repositoryContext");
  } else {
    compare("repositoryProject", plan.project, repository.project);
    compare("engineCheckout", plan.engineCheckout, repository.engineCheckout);
    compare("checkoutSource", repository.engineCheckout, runtime.loadedRoot);
  }
  const finding = conflicts.length ? "mismatch" : missing.length ? "unverified" : "consistent";
  return {finding, missing, conflicts};
}

function testEnvironment() {
  const plan = Object.freeze({session: "review-A", context: "batch-A", project: "Alpha",
    environment: "prefix-A", interpreter: "python-A", pythonSeries: "3.12",
    installation: "editable", engineCheckout: "nested-A"});
  const repo = Object.freeze({session: "review-A", stable: true, project: "Alpha", engineCheckout: "nested-A"});
  const runtime = Object.freeze({session: "review-A", context: "batch-A", stable: true,
    project: "Alpha", environment: "prefix-A", interpreter: "python-A", pythonSeries: "3.12",
    pythonPrefix: "prefix-A", installation: "editable", editableRoot: "nested-A",
    loadedRoot: "nested-A", packageVersion: "same", environmentName: "same"});
  let count = 0;
  function check(patch, finding, missing = [], conflicts = [], repoPatch = {}, planPatch = {}) {
    const actual = reviewEnvironment({...plan, ...planPatch}, {...repo, ...repoPatch}, {...runtime, ...patch});
    if (JSON.stringify(actual) !== JSON.stringify({finding, missing, conflicts})) {
      throw Error("Environment case " + (count + 1) + " failed");
    }
    count++;
  }
  check({}, "consistent");
  check({environmentName: "alias", packageVersion: "different"}, "consistent");
  for (const field of ["project", "interpreter", "pythonSeries", "installation"]) {
    check({[field]: null}, "unverified", [field]);
    check({[field]: field === "pythonSeries" ? "3.11" : "other"}, "mismatch", [], [field]);
  }
  for (const field of ["environment", "pythonPrefix"]) {
    check({[field]: "prefix-B"}, "mismatch", [], [field, "activePrefix"]);
    check({[field]: " "}, "unverified", [field, "activePrefix"]);
  }
  check({pythonPrefix: "prefix-B", environment: "prefix-B"}, "mismatch", [], ["environment", "pythonPrefix"]);
  check({editableRoot: "nested-B"}, "mismatch", [], ["editableRoot", "sourceAgreement"]);
  check({loadedRoot: "nested-B"}, "mismatch", [], ["loadedRoot", "sourceAgreement", "checkoutSource"]);
  check({editableRoot: "nested-B", loadedRoot: "nested-B"}, "mismatch", [], ["editableRoot", "loadedRoot", "checkoutSource"]);
  check({loadedRoot: null, verified: true}, "unverified", ["loadedRoot", "sourceAgreement", "checkoutSource"]);
  check({editableRoot: null}, "unverified", ["editableRoot", "sourceAgreement"]);
  check({editableRoot: "nested-B", loadedRoot: null}, "mismatch",
    ["loadedRoot", "sourceAgreement", "checkoutSource"], ["editableRoot"]);
  for (const patch of [{context: "login"}, {context: "notebook"}, {session: "old"}, {stable: false}]) {
    check({...patch, interpreter: "python-B"}, "unverified", ["runtimeContext"]);
  }
  check({}, "unverified", ["repositoryContext"], [], {session: "old", project: "Beta"});
  check({interpreter: "python-B"}, "mismatch", ["repositoryContext"], ["interpreter"], {stable: false});
  check({}, "mismatch", [], ["repositoryProject"], {project: "Beta"});
  check({}, "mismatch", [], ["engineCheckout", "checkoutSource"], {engineCheckout: "nested-B"});
  check({}, "unverified", ["engineCheckout", "checkoutSource"], [], {engineCheckout: null});
  check({}, "unverified", ["editableRoot", "loadedRoot", "engineCheckout"], [], {}, {engineCheckout: null});
  check({}, "unverified", ["installation"], [], {}, {installation: null});
  check({installation: "wheel"}, "unverified", ["installation"], [], {}, {installation: "wheel"});
  check({session: "old"}, "unverified", ["runtimeContext"], [], {session: "old"});
  check({pythonSeries: "3.11"}, "consistent", [], [], {}, {pythonSeries: "3.11"});
  return count;
}

if (typeof module !== "undefined") module.exports = {reviewRepository, reviewEnvironment, valid};
if (typeof module !== "undefined" && require.main === module) {
  console.log(testIdentity() + " synthetic identity cases passed");
  console.log(testRepository() + " synthetic repository cases passed");
  console.log(testEnvironment() + " synthetic environment cases passed");
}
