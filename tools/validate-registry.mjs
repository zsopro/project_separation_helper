#!/usr/bin/env node
/**
 * Dependency-free structural validator for project, module, file,
 * dependency and reuse registries.
 * Run: node tools/validate-registry.mjs
 */
import { readFileSync } from "node:fs";

const readJson = (relativeUrl) => JSON.parse(readFileSync(new URL(relativeUrl, import.meta.url), "utf8"));
const errors = [];
const fail = (message) => errors.push(message);
const unique = (values) => new Set(values).size === values.length;

const projects = readJson("../config/project_registry.json");
const modules = readJson("../config/module_registry.json");
const files = readJson("../config/file_registry_stl_generators.json");
const dependencies = readJson("../config/dependency_registry.json");
const reuse = readJson("../config/reuse_registry.json");

if (projects.schema_version !== 2 || !Array.isArray(projects.projects)) fail("project_registry: invalid schema version or projects array");
else {
  if (!unique(projects.projects.map((p) => p.project_id))) fail("project_registry: duplicate project_id");
  if (!unique(projects.projects.map((p) => p.identity_id))) fail("project_registry: duplicate identity_id");
  for (const p of projects.projects) if (!p.project_id || !p.identity_id || !p.repository) fail("project_registry: missing identity fields");
}

if (modules.registry_type !== "module_registry" || !Array.isArray(modules.modules)) fail("module_registry: invalid structure");
const moduleIds = new Set((modules.modules || []).map((m) => m.module_id));
if (moduleIds.size !== (modules.modules || []).length) fail("module_registry: duplicate module_id");

if (files.registry_type !== "file_registry" || !Array.isArray(files.files)) fail("file_registry: invalid structure");
else {
  if (files.indexed_file_count !== files.files.length || files.expected_file_count !== files.files.length) fail("file_registry: count mismatch");
  if (!unique(files.files.map((f) => f.file_id))) fail("file_registry: duplicate file_id");
  if (!unique(files.files.map((f) => f.path))) fail("file_registry: duplicate path");
  const filePaths = new Set(files.files.map((f) => f.path));
  for (const f of files.files) {
    if (!/^FILE-[A-Z0-9-]+$/.test(f.file_id)) fail("invalid file_id: " + f.path);
    if (!/^[a-f0-9]{40}$/.test(f.git_blob_sha) || !/^[a-f0-9]{40}$/.test(f.last_seen_commit)) fail("invalid Git SHA: " + f.path);
    if (f.repository !== files.repository || f.branch !== files.branch) fail("repository/branch mismatch: " + f.path);
    if (f.module_id !== null) {
      if (!moduleIds.has(f.module_id)) fail("unknown module_id: " + f.path);
      if (f.module_status !== "verified" || typeof f.classification_evidence !== "string" || !f.classification_evidence) fail("module assignment lacks evidence: " + f.path);
    }
    if (f.origin_project_id === null && f.origin_status === "verified") fail("origin marked verified without origin_project_id: " + f.path);
    if (f.origin_project_id !== null && f.origin_status !== "verified") fail("origin assigned without verified status: " + f.path);
  }
  const dependencyIds = (dependencies.relationships || []).map((r) => r.relationship_id);
  if (!unique(dependencyIds)) fail("dependency_registry: duplicate relationship_id");
  for (const r of dependencies.relationships || []) {
    if (!filePaths.has(r.from_file_path) || !filePaths.has(r.to_file_path)) fail("dependency references unknown file: " + r.relationship_id);
    if (!r.evidence?.source_path || !Number.isInteger(r.evidence?.line)) fail("dependency evidence missing: " + r.relationship_id);
  }
  const reuseIds = (reuse.relationships || []).map((r) => r.reuse_id);
  if (!unique(reuseIds)) fail("reuse_registry: duplicate reuse_id");
  for (const r of reuse.relationships || []) {
    if (!filePaths.has(r.provider_file)) fail("reuse provider missing: " + r.reuse_id);
    for (const consumer of r.consumer_files || []) if (!filePaths.has(consumer)) fail("reuse consumer missing: " + r.reuse_id + " -> " + consumer);
  }
}

if (errors.length) {
  console.error("Registry validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exitCode = 1;
} else {
  console.log("Registry validation passed.");
  console.log("Projects: " + projects.projects.length);
  console.log("Modules: " + modules.modules.length);
  console.log("Files: " + files.files.length + " (" + files.files.filter((f) => f.module_id).length + " classified)");
  console.log("Verified dependency edges: " + dependencies.relationships.length + " (" + dependencies.scan_status + ")");
  console.log("Verified reuse relationships: " + reuse.relationships.length + " (" + reuse.scan_status + ")");
}
