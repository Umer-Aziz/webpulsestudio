import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// Give the LEDs a bright center and a wider blue reflection on the neighboring
// UV texels. Baking the spill keeps it attached to the face during head tracking.
export async function lightHero(model, binaryChunk) {
  const material = model.materials[0];
  const image = model.images[model.textures[material.emissiveTexture.index].source];
  const view = model.bufferViews[image.bufferView];
  const offset = 8 + view.byteOffset;
  const input = binaryChunk.subarray(offset, offset + view.byteLength);
  const { data: leds, info } = await sharp(input).extractChannel("blue").raw().toBuffer({resolveWithObject:true});
  const shoulder = await sharp(fileURLToPath(new URL("./assets/hero-shoulder-led.png", import.meta.url)))
    .greyscale().raw().toBuffer();
  if (leds.length !== shoulder.length) throw new Error("Unexpected hero LED atlas dimensions");
  for (let i = 0; i < leds.length; i++) leds[i] = Math.max(leds[i], shoulder[i]);

  const raw = {width:info.width, height:info.height, channels:1};
  const blur = sigma => sharp(leds, {raw}).blur(sigma).greyscale().raw().toBuffer();
  const [near, far] = await Promise.all([blur(5), blur(17)]);
  const rgb = Buffer.alloc(leds.length * 3);
  for (let i = 0; i < leds.length; i++) {
    const core = leds[i] / 255, halo = near[i] / 255, spill = far[i] / 255;
    // sRGB-encoded emission. Reds are reserved for the hottest cyan centers.
    rgb[3*i] = Math.min(255, 160 * core ** 2.8 + 5 * halo);
    rgb[3*i+1] = Math.min(255, 195 * core ** 1.25 + 78 * halo + 20 * spill);
    rgb[3*i+2] = Math.min(255, 152 * core + 215 * halo ** .72 + 90 * spill ** .85);
  }
  const png = await sharp(rgb,{raw:{...raw,channels:3}}).png().toBuffer();
  const padding = Buffer.alloc((4 - png.length % 4) % 4);
  const start = binaryChunk.length - 8;
  image.bufferView = model.bufferViews.push({buffer:0,byteOffset:start,byteLength:png.length})-1;
  const output = Buffer.concat([binaryChunk,png,padding]);
  output.writeUInt32LE(output.length-8,0);
  model.buffers[0].byteLength = output.length-8;
  material.emissiveFactor = [1,1,1];
  material.extensions.KHR_materials_emissive_strength.emissiveStrength = 3.8;
  material.pbrMetallicRoughness.metallicFactor = .58;
  return output;
}

// A studio reflection map with a broad overhead softbox and blue strip lights.
// Radiance RGBE keeps the brightest reflections above diffuse white.
export function writeStudioEnvironment(path) {
  const width = 256, height = 128, pixels = Buffer.alloc(width*height*4);
  function panel(longitude, latitude, azimuth, elevation, sx, sy) {
    const dx = Math.atan2(Math.sin(longitude-azimuth),Math.cos(longitude-azimuth));
    return Math.exp(-((dx/sx)**4 + ((latitude-elevation)/sy)**4));
  }
  for(let y=0;y<height;y++) for(let x=0;x<width;x++){
    const lon=((x+.5)/width-.5)*2*Math.PI, lat=(.5-(y+.5)/height)*Math.PI;
    const fill=.78+.34*Math.max(0,Math.sin(lat));
    const key=panel(lon,lat,-1.1,.8,.9,.42);
    const rim=panel(lon,lat,1.5,.35,.27,.8);
    const strip=panel(lon,lat,-2.6,.08,.12,.68);
    const values=[fill+key*3.0+rim*.33+strip*.12,fill*1.015+key*3.2+rim*1.55+strip*1.18,fill*1.045+key*3.65+rim*3.3+strip*4.6];
    const exponent=Math.ceil(Math.log2(Math.max(...values)));
    const i=(y*width+x)*4;
    values.forEach((value,channel)=>{pixels[i+channel]=Math.min(255,Math.round(value*2**(8-exponent)))});
    pixels[i+3]=128+exponent;
  }
  writeFileSync(path,Buffer.concat([Buffer.from('#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y '+height+' +X '+width+'\n'),pixels]));
}
