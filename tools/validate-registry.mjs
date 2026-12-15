#!/usr/bin/env node
/**
 * Dependency-free structural validator for the project separation registries.
 * Run from any working directory: node tools/validate-registry.mjs
 */
import { readFileSync } from "node:fs";

const readJson = (relativeUrl) => JSON.parse(readFileSync(new URL(relativeUrl, import.meta.url), "utf8"));
const errors = [];
const projects = readJson("../config/project_registry.json");
const modules = readJson("../config/module_registry.json");
const files = readJson("../config/file_registry_stl_generators.json");
const dependencies = readJson("../config/dependency_registry.json");
const reuse = readJson("../config/reuse_registry.json");

const fail = (message) => errors.push(message);
const unique = (values) => new Set(values).size === values.length;

if (projects.schema_version !== 2) fail("project_registry.json: schema_version must be 2");
if (!Array.isArray(projects.projects)) fail("project_registry.json: projects must be an array");
else {
  const ids = projects.projects.map((p) => p.project_id);
  if (!unique(ids)) fail("project_registry.json: duplicate project_id");
  for (const p of projects.projects) {
    if (!p.project_id || !p.identity_id || !p.repository) fail("project_registry.json: missing project identity field");
  }
}

if (modules.registry_type !== "module_registry" || !Array.isArray(modules.modules)) fail("module_registry.json: invalid structure");
else if (!unique(modules.modules.map((m) => m.module_id))) fail("module_registry.json: duplicate module_id");

if (files.registry_type !== "file_registry" || !Array.isArray(files.files)) fail("file_registry_stl_generators.json: invalid structure");
else {
  if (files.indexed_file_count !== files.files.length) fail("file registry count does not match files.length");
  if (files.expected_file_count !== files.files.length) fail("file registry does not match expected inventory count");
  if (!unique(files.files.map((f) => f.file_id))) fail("file registry contains duplicate file_id");
  if (!unique(files.files.map((f) => f.path))) fail("file registry contains duplicate path");
  for (const f of files.files) {
    if (!/^FILE-[A-Z0-9-]+$/.test(f.file_id)) fail("invalid file_id: " + f.file_id);
    if (!/^[a-f0-9]{40}$/.test(f.git_blob_sha)) fail("invalid blob SHA: " + f.path);
    if (!/^[a-f0-9]{40}$/.test(f.last_seen_commit)) fail("invalid last_seen_commit: " + f.path);
    if (f.repository !== files.repository || f.branch !== files.branch) fail("repository/branch mismatch: " + f.path);
    if (f.origin_project_id !== null && f.origin_status !== "verified") fail("unverified origin must not be assigned: " + f.path);
    if (f.module_id !== null && f.module_status !== "verified") fail("unverified module must not be assigned: " + f.path);
  }
}
for (const [label, registry] of [["dependency", dependencies], ["reuse", reuse]]) {
  if (!Array.isArray(registry.relationships)) fail(label + " registry: relationships must be an array");
  if (registry.relationships.length === 0 && registry.scan_status !== "not_yet_scanned") fail(label + " registry: empty list must not imply completed scan");
}

if (errors.length) {
  console.error("Registry validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exitCode = 1;
} else {
  console.log("Registry validation passed.");
  console.log("Projects: " + projects.projects.length);
  console.log("Modules: " + modules.modules.length);
  console.log("STL Generators files: " + files.files.length);
  console.log("Dependency scan: " + dependencies.scan_status);
  console.log("Reuse scan: " + reuse.scan_status);
}
