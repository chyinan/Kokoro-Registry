import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { buildContentRegistry, validateContentFileNames, validateContentFileSizes, verifyRegistryArtifact } from './build-content-registry.mjs';

// Generated test mesh/skeleton; no downloaded avatar, textures, or voice.
function triangle(name) {
  const layout = [
    ['hips', [0,1,0], [1,3,6]], ['spine', [0,.25,0], [2,9,12]], ['head', [0,.4,0]],
    ['leftUpperLeg',[.1,0,0],[4]], ['leftLowerLeg',[0,-.45,0],[5]], ['leftFoot',[0,-.4,.05]],
    ['rightUpperLeg',[-.1,0,0],[7]], ['rightLowerLeg',[0,-.45,0],[8]], ['rightFoot',[0,-.4,.05]],
    ['leftUpperArm',[.15,.25,0],[10]], ['leftLowerArm',[.2,0,0],[11]], ['leftHand',[.2,0,0]],
    ['rightUpperArm',[-.15,.25,0],[13]], ['rightLowerArm',[-.2,0,0],[14]], ['rightHand',[-.2,0,0]],
  ];
  const vertices = Buffer.alloc(36);
  [0,0,0,1,0,0,0,1,0].forEach((v,i) => vertices.writeFloatLE(v, i * 4));
  const raw = Buffer.from(JSON.stringify({
    asset:{version:'2.0'}, scene:0, scenes:[{nodes:[0,15]}],
    nodes:[...layout.map(([name,translation,children]) => ({name,translation,children})),{mesh:0}],
    buffers:[{byteLength:36}], bufferViews:[{buffer:0,byteLength:36,target:34962}],
    accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3',min:[0,0,0],max:[1,1,0]}],
    meshes:[{primitives:[{attributes:{POSITION:0}}]}], extensionsUsed:['VRMC_vrm'],
    extensions:{VRMC_vrm:{specVersion:'1.0',meta:{name,authors:['Test fixture'],licenseUrl:'https://vrm.dev/licenses/1.0/'},
      humanoid:{humanBones:Object.fromEntries(layout.map(([n],node)=>[n,{node}]))}}},
  }));
  const jsonSize = Math.ceil(raw.length / 4) * 4;
  const glb = Buffer.alloc(28 + jsonSize + vertices.length, 0x20);
  glb.write('glTF'); glb.writeUInt32LE(2,4); glb.writeUInt32LE(glb.length,8);
  glb.writeUInt32LE(jsonSize,12); glb.write('JSON',16); raw.copy(glb,20);
  glb.writeUInt32LE(vertices.length,20+jsonSize); glb.write('BIN\0',24+jsonSize); vertices.copy(glb,28+jsonSize);
  return glb;
}

test('build and verify versioned character bundles without touching the source card', async t => {
  const root = await mkdtemp(join(tmpdir(), 'kokoro-bundle-'));
  t.after(() => rm(root,{recursive:true,force:true}));
  const dir = join(root,'characters','sample');
  await mkdir(dir,{recursive:true});
  const manifest = {schema_version:1,id:'sample',name:'Triangle',version:'1.0.0',engine_version:'>=0.5.1',
    author:'Fixture',license:'CC0-1.0',description:'Generated triangle',persona:'Test.',greeting:'Hello'};
  await writeFile(join(dir,'LICENSE'),'CC0-1.0; applies to the synthetic mesh and card.');
  const source = join(dir,'character.json');
  for (const [version, model] of [['1.0.0',null],['1.1.0',triangle('First')],['1.2.0',triangle('Next')]]) {
    const raw = JSON.stringify({...manifest,version});
    await writeFile(source,raw);
    if (model) await writeFile(join(dir,'model.vrm'),model);
    const {entries:[entry]} = await buildContentRegistry({root});
    const archive = await readFile(join(root,'registry','packages','sample-'+version+'.zip'));
    assert.deepEqual(verifyRegistryArtifact(entry,archive),{valid:true});
    assert.equal(await readFile(source,'utf8'),raw);
    if (model) assert.ok(archive.includes(createHash('sha256').update(model).digest('hex')));
    else assert.equal(archive.includes(Buffer.from('vrm_model')),false);
  }
  await writeFile(source,JSON.stringify({...manifest,runtime:{vrm_model:'0'.repeat(64)}}));
  await assert.rejects(buildContentRegistry({root}),/does not match/);
  await writeFile(source,JSON.stringify(manifest));
  await writeFile(join(dir,'model.vrm'),'not a GLB');
  await assert.rejects(buildContentRegistry({root}),/binary glTF/);
});

test('only the fixed character model gets a separate bounded size allowance', () => {
  assert.equal(validateContentFileNames(['model.vrm'],'character').valid,true);
  for (const name of ['assets/model.vrm','Model.VRM','other.vrm']) assert.equal(validateContentFileNames([name],'character').valid,false);
  assert.equal(validateContentFileNames(['model.vrm'],'mod').valid,false);
  const MiB=1024*1024;
  assert.equal(validateContentFileSizes([{name:'model.vrm',size:256*MiB},{name:'a.png',size:128*MiB}],'character').valid,true);
  for (const size of [0,256*MiB+1]) assert.equal(validateContentFileSizes([{name:'model.vrm',size}],'character').valid,false);
  assert.equal(validateContentFileSizes([{name:'a.png',size:128*MiB+1}],'character').valid,false);
  assert.equal(validateContentFileSizes([{name:'a.png',size:11*MiB}],'mod').valid,false);
});
