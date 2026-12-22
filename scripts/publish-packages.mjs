import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { buildContentRegistry, verifyRegistryArtifact } from './build-content-registry.mjs';

const repo = 'chyinan/Kokoro-Registry';
if (process.env.GITHUB_REPOSITORY !== repo || process.env.GITHUB_REF !== 'refs/heads/main') {
  throw new Error('Publish only from the official main branch.');
}
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' });
const { entries } = await buildContentRegistry();
const releases = JSON.parse(gh('api', 'repos/' + repo + '/releases?per_page=100'));
if (!releases.some(r => r.tag_name === 'packages')) {
  gh('release', 'create', 'packages', '--target', process.env.GITHUB_SHA,
    '--title', 'Kokoro Engine content packages', '--notes', 'Versioned downloads for the in-app market. See registry/v1/index.json for checksums.');
}
function assets() {
  const release = JSON.parse(gh('api', 'repos/' + repo + '/releases/tags/packages'));
  return new Map(JSON.parse(gh('api','--paginate','--slurp','repos/' + repo + '/releases/' + release.id + '/assets?per_page=100')).flat().map(a => [a.name, a]));
}
function check(entry, asset) {
  if (!asset || asset.size !== entry.archive_size || asset.browser_download_url !== entry.download_url) throw new Error('Missing or unexpected asset: ' + entry.id);
  const bytes = execFileSync('gh', ['api','repos/' + repo + '/releases/assets/' + asset.id,
    '-H','Accept: application/octet-stream'], {maxBuffer:entry.archive_size + 1024});
  const result = verifyRegistryArtifact(entry, bytes);
  if (!result.valid) throw new Error('Bump the package version: ' + entry.id + ' ' + result.error);
}
const previous = assets();
const upload = [];
for (const entry of entries) {
  const name = entry.id + '-' + entry.version + '.zip';
  const path = 'registry/packages/' + name;
  if (!verifyRegistryArtifact(entry,readFileSync(path)).valid) throw new Error(name);
  if (previous.has(name)) check(entry,previous.get(name));
  else upload.push(path);
}
for (const path of upload) gh('release','upload','packages',path);
const published = assets();
for (const entry of entries) {
  const name = entry.id + '-' + entry.version + '.zip';
  if (!previous.has(name)) check(entry,published.get(name));
}
console.log('Verified', entries.length, 'packages, uploaded', upload.length);
