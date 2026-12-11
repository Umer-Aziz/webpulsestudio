// Bake the hero's presenting gesture in model space, retaining the head skin,
// texture coordinates, and embedded materials from the original rig.
import { readFileSync, writeFileSync } from "node:fs";

import { lightHero, writeStudioEnvironment } from "./hero-lighting.mjs";

const source = new URL("../public/webpulse-robot-rigged.glb", import.meta.url);
const sourceBytes = readFileSync(source);
const jsonEnd = 20 + sourceBytes.readUInt32LE(12);
const model = JSON.parse(sourceBytes.toString("utf8", 20, jsonEnd));
const binaryChunk = sourceBytes.subarray(jsonEnd);
const attributes = model.meshes[0].primitives[0].attributes;

function floatTriples(index) {
  const accessor = model.accessors[index];
  const view = model.bufferViews[accessor.bufferView];
  if (accessor.componentType !== 5126 || accessor.type !== "VEC3" ||
      (view.byteStride && view.byteStride !== 12)) {
    throw new Error("Unexpected hero vertex layout");
  }
  const start = binaryChunk.byteOffset + 8 + (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  return new Float32Array(binaryChunk.buffer, start, accessor.count * 3);
}

const points = floatTriples(attributes.POSITION);
const normals = floatTriples(attributes.NORMAL);
const pivotY = -0.217;
const pivotZ = 0.015;
const bend = 35 * Math.PI / 180;
const blendLength = 0.10;
for (let i = 0; i < points.length; i += 3) {
  const y = points[i + 1] - pivotY;
  const z = points[i + 2] - pivotZ;
  if (points[i] >= -0.15 || z <= 0) continue;
  const t = Math.min(1, z / blendLength);
  const angle = bend * t * t * (3 - 2 * t);
  const rate = bend * 6 * t * (1 - t) / blendLength;
  const c = Math.cos(angle), s = Math.sin(angle);
  const liftedY = c * y + s * z;
  const liftedZ = -s * y + c * z;
  points[i + 1] = liftedY + pivotY;
  points[i + 2] = liftedZ + pivotZ;
  // Transform normals by the inverse transpose of the smooth bend.
  const dyDz = s + rate * liftedZ, dzDz = c - rate * liftedY;
  const det = c * dzDz + s * dyDz;
  const nx = normals[i];
  const ny = (dzDz * normals[i + 1] + s * normals[i + 2]) / det;
  const nz = (-dyDz * normals[i + 1] + c * normals[i + 2]) / det;
  const length = Math.hypot(nx, ny, nz);
  normals.set([nx / length, ny / length, nz / length], i);
}

const bounds = model.accessors[attributes.POSITION];
bounds.min = [Infinity, Infinity, Infinity];
bounds.max = [-Infinity, -Infinity, -Infinity];
points.forEach((value, i) => {
  const axis = i % 3;
  bounds.min[axis] = Math.min(bounds.min[axis], value);
  bounds.max[axis] = Math.max(bounds.max[axis], value);
});
const litChunk = await lightHero(model, binaryChunk);
writeStudioEnvironment(new URL("../public/hero-studio.hdr", import.meta.url));
let json = JSON.stringify(model);
json += " ".repeat((4 - Buffer.byteLength(json) % 4) % 4);
const header = Buffer.from(sourceBytes.subarray(0, 20));
header.writeUInt32LE(Buffer.byteLength(json), 12);
header.writeUInt32LE(20 + Buffer.byteLength(json) + litChunk.length, 8);
writeFileSync(new URL("../public/webpulse-hero-presenting.glb", import.meta.url),
  Buffer.concat([header, Buffer.from(json), litChunk]));
