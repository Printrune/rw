import { Color3 } from '@babylonjs/core/Maths/math.color';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Scene } from '@babylonjs/core/scene';
import { paintColor, type BotId, type PaintId } from '../../../shared/protocol';

export function makeMaterials(scene: Scene, id: string, botId: BotId, paint: PaintId) {
  function finish(name: string, hex: string, metallic: number, roughness: number) {
    const mat = new PBRMaterial(id + '-' + name, scene);
    mat.albedoColor = Color3.FromHexString(hex);
    mat.metallic = metallic;
    mat.roughness = roughness;
    mat.backFaceCulling = false;
    return mat;
  }
  return {
    paint: finish('enamel', paintColor(botId, paint), 0.38, 0.34),
    white: finish('porcelain', '#e6eddf', 0.22, 0.46),
    steel: finish('alloy', '#acbcc0', 0.8, 0.36),
    black: finish('graphite', '#28333b', 0.58, 0.46),
    rubber: finish('solid-rubber', '#32373b', 0, 0.92),
  };
}
export type ModelMaterials = ReturnType<typeof makeMaterials>;
