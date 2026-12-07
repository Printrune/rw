import { Color3 } from '@babylonjs/core/Maths/math.color';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import type { Scene } from '@babylonjs/core/scene';
import { paintColor, type BotId, type PaintId } from '../../../shared/protocol';

export function makeMaterials(scene: Scene, id: string, botId: BotId, paint: PaintId) {
  // A small repeating mill finish gives the metal directional grain at garage zoom.
  const size = 128;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 817;
  function grain() { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; }
  for (let y = 0; y < size; y++) {
    const line = grain() * 12;
    for (let x = 0; x < size; x++) {
      const offset = (y * size + x) * 4;
      const shade = 240 + grain() * 14 - line;
      pixels.fill(shade, offset, offset + 3);
      pixels[offset + 3] = 255;
    }
  }
  const brushed = typeof document === 'undefined' ? null :
    RawTexture.CreateRGBATexture(pixels,size,size,scene,true,false,Texture.TRILINEAR_SAMPLINGMODE);
  if (brushed) { brushed.name = id + '-brushed-grain'; brushed.uScale = 2; brushed.vScale = 3; }
  function finish(name: string, hex: string, metallic: number, roughness: number) {
    const mat = new PBRMaterial(id + '-' + name, scene);
    mat.albedoColor = Color3.FromHexString(hex);
    mat.metallic = metallic;
    mat.roughness = roughness;
    mat.backFaceCulling = false;
    return mat;
  }
  const enamel = finish('powder-coat', paintColor(botId, paint), 0.24, 0.39);
  enamel.clearCoat.isEnabled = true;
  enamel.clearCoat.intensity = 0.38;
  enamel.clearCoat.roughness = 0.29;
  const steel = finish('machined-alloy', '#bcc7ca', 0.84, 0.32);
  steel.albedoTexture = brushed;
  return {
    paint: enamel,
    white: finish('satin-ivory', '#e1e4d9', 0.18, 0.44),
    steel,
    black: finish('graphite', '#28333b', 0.58, 0.46),
    rubber: finish('solid-rubber', '#32373b', 0, 0.92),
  };
}
export type ModelMaterials = ReturnType<typeof makeMaterials>;

