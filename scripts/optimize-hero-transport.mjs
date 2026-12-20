// Compact the shipped hero GLB without changing its decoded mesh or materials.
// Keep the original asset as the source of truth; run before Next.js hashes assets.
import { readFileSync, writeFileSync } from "node:fs";
import { strict as assert } from "node:assert";

const source = process.argv[2] ?? new URL("../public/webpulse-hero-presenting-optimized.glb", import.meta.url);
const destination = process.argv[3] ?? new URL("../public/webpulse-hero-stream.glb", import.meta.url);
const file = readFileSync(source);
assert.equal(file.toString("ascii", 0, 4), "glTF");
assert.equal(file.readUInt32LE(4), 2);
const jsonEnd = 20 + file.readUInt32LE(12);
const model = JSON.parse(file.toString("utf8", 20, jsonEnd));
assert.equal(file.readUInt32LE(jsonEnd + 4), 0x004e4942);
assert.equal(model.buffers.length, 1);
assert.ok((model.extensionsUsed ?? []).every(e => e === "KHR_materials_emissive_strength"), "Unexpected hero GLB extension");
const binary = file.subarray(jsonEnd + 8);
const views = model.bufferViews;
const data = views.map(v => {
  assert.equal(v.buffer, 0);
  assert.ok((v.byteOffset ?? 0) + v.byteLength <= binary.length);
  return binary.subarray(v.byteOffset ?? 0, (v.byteOffset ?? 0) + v.byteLength);
});
const references = [];
function collect(value) {
  if (!value || typeof value !== "object") return;
  if (Number.isInteger(value.bufferView)) references.push(value);
  for (const child of Object.values(value)) collect(child);
}
collect(model);
const primitive = model.meshes[0].primitives[0];
function narrow(accessorIndex, from, to, components) {
  const a = model.accessors[accessorIndex], v = views[a.bufferView], bytes = data[a.bufferView];
  if (a.componentType !== from || (a.byteOffset ?? 0) !== 0 || a.sparse || v.byteStride ||
    references.filter(r => r.bufferView === a.bufferView).length !== 1) return;
  const originalSize = from === 5125 ? 4 : 2;
  const newSize = to === 5123 ? 2 : 1;
  const count = a.count * components;
  if (bytes.length !== count * originalSize) return;
  const next = Buffer.alloc(count * newSize);
  for (let i = 0; i < count; i++) {
    const value = bytes.readUIntLE(i * originalSize, originalSize);
    if (value >= 2 ** (newSize * 8)) return;
    next.writeUIntLE(value, i * newSize, newSize);
    assert.equal(next.readUIntLE(i * newSize, newSize), value);
  }
  a.componentType = to;
  data[a.bufferView] = next;
}
narrow(primitive.indices, 5125, 5123, 1);
narrow(primitive.attributes.JOINTS_0, 5123, 5121, 4);

// Remove orphaned buffers and keep each retained view four-byte aligned.
const used = new Set(references.map(r => r.bufferView));
const map = new Map(), chunks = [], compactViews = [];
let offset = 0;
for (let i = 0; i < views.length; i++) {
  if (!used.has(i)) continue;
  const bytes = data[i];
  map.set(i, compactViews.length);
  compactViews.push({ ...views[i], byteOffset: offset, byteLength: bytes.length });
  chunks.push(bytes);
  const padding = (4 - bytes.length % 4) % 4;
  if (padding) chunks.push(Buffer.alloc(padding));
  offset += bytes.length + padding;
}
for (const ref of references) {
  assert.ok(map.has(ref.bufferView));
  ref.bufferView = map.get(ref.bufferView);
}
model.bufferViews = compactViews;
model.buffers[0].byteLength = offset;
let json = Buffer.from(JSON.stringify(model));
json = Buffer.concat([json, Buffer.alloc((4 - json.length % 4) % 4, 0x20)]);
const header = Buffer.alloc(20);
header.write("glTF");
header.writeUInt32LE(2, 4);
header.writeUInt32LE(28 + json.length + offset, 8);
header.writeUInt32LE(json.length, 12);
header.writeUInt32LE(0x4e4f534a, 16);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(offset, 0);
binHeader.writeUInt32LE(0x004e4942, 4);
const result = Buffer.concat([header, json, binHeader, ...chunks]);
assert.ok(result.length <= file.length);
writeFileSync(destination, result);
console.log(`Hero GLB: ${file.length} → ${result.length} bytes (lossless compaction)`);
