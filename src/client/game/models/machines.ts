import { BOTS, type BotId } from '../../../shared/protocol';
import { wheelPartId } from '../../../shared/damage';
import { ModelBuilder, type Point2 } from './geometry';
import type { ModelMaterials } from './materials';

export function buildRunningGear(b: ModelBuilder, m: ModelMaterials, id: BotId) {
  const { physics, weapon } = BOTS[id];
  for (const side of [-1, 1]) {
    for (const z of physics.wheelZ) {
      const wheel = b.tire(side * physics.trackWidth / 2, z, physics.wheelRadius,
        physics.wheelWidth, m.rubber, m.black, m.steel, m.paint);
      b.registerPart(wheelPartId(id, side, z), wheel);
    }
  }
  b.weapon.position.set(weapon.mount.x, weapon.mount.y, weapon.mount.z);
}

export function buildCairn(b: ModelBuilder, m: ModelMaterials) {
  const hull: Point2[] = [[-.78,-1.22],[.78,-1.22],[1,-.88],[.91,.52],[.54,.97],[-.54,.97],[-.91,.52],[-1,-.88]];
  b.polygon('crawler-tub', hull, .42, [0,-.08,0], m.black);
  for (const side of [-1, 1]) {
    const pod = b.pivot('fender', [side*.99,.16,-.03]);
    b.registerPart(side < 0 ? 'armor-left' : 'armor-right', pod);
    b.polygon('fender-shell', [[-.19,-1.07],[.19,-1.07],[.19,.76],[0,1.02],[-.19,.76]],
      .17, [0,.19,0], m.paint, 'y', pod);
    b.box('fender-stripe', [.1,.024,.67], [0,.285,-.36], m.white, pod);
    b.beam('drum-bearing', [side*.73,.02,.48], [side*.52,.22,1.12], .16,.23,m.steel);
  }
  const rear = b.pivot('rear-bumper', [0,-.07,-1.16]);
  b.registerPart('armor-rear', rear);
  b.box('bumper', [1.65,.33,.18], [0,0,0], m.paint, rear);
  const lid = b.pivot('lifting-hatch', [0,.17,-.95]);
  b.registerPart('armor-top', lid);
  b.polygon('hatch', [[-.60,0],[.60,0],[.52,.95],[0,1.65],[-.52,.95]], .20,[0,.09,0],m.white,'y',lid);
  for (const z of [.28,.48,.68]) b.box('hatch-vent', [.64,.025,.065], [0,.203,z],m.black,lid);
  b.cylinder('drum', .94,.80,[0,0,0],m.paint,'x',b.weapon,12);
  for (const side of [-1,1]) b.cylinder('drum-rim', 1.04,.08,[side*.37,0,0],m.steel,'x',b.weapon,12);
  for (let i = 0; i < 4; i++) {
    const angle = i * Math.PI / 2;
    const cleat = b.box('drum-cleat',[.66,.14,.22],[0,.53*Math.cos(angle),.53*Math.sin(angle)],m.white,b.weapon);
    cleat.rotation.x = angle;
  }
  return lid;
}

export function buildDaybreak(b: ModelBuilder, m: ModelMaterials) {
  b.cylinder('round-hull',2.13,.45,[0,-.12,-.55],m.black,'y',b.root,16);
  for (const side of [-1,1]) {
    const guard = b.pivot('outer-fairing',[side*.97,0,-.48]);
    b.registerPart(side < 0 ? 'armor-left' : 'armor-right', guard);
    b.polygon('wheel-spat', [[-.23,-.82],[.23,-.82],[.40,-.46],[.40,.38],[0,.81],[-.25,.49]],
      .18,[0,.43,0],m.paint,'y',guard);
    b.box('edge-trim',[.14,.22,.76],[0,-.03,.41],m.white,guard);
  }
  const roof = b.pivot('cap',[0,.17,-.56]);
  b.registerPart('armor-top',roof);
  b.cylinder('sun-cap',1.81,.21,[0,0,0],m.paint,'y',roof,16);
  b.cylinder('cap-inset',1.17,.08,[0,.14,0],m.white,'y',roof,12);
  b.cylinder('hub',.68,.12,[0,.22,0],m.black,'y',roof,6);
  const rear = b.pivot('tail',[0,-.13,-1.48]);
  b.registerPart('armor-rear',rear);
  b.box('tail-guard',[1.1,.30,.23],[0,0,0],m.white,rear);
  b.polygon('keel',[[-.81,-.35],[.81,-.35],[.5,.76],[.26,1.72],[-.26,1.72],[-.5,.76]],.28,[0,.01,0],m.black);
  b.box('keel-inlay',[.21,.035,.93],[0,.17,.86],m.paint);
  b.cylinder('rotor-hub',.80,.19,[0,0,0],m.steel,'y',b.weapon);
  const blade: Point2[] = [[-.18,.15],[.25,.13],[.72,.80],[.57,1.41],[.13,1.62],[-.28,1.12],[-.32,.57]];
  for (let i=0; i<3; i++) {
    const angle=i*2*Math.PI/3;
    b.polygon('rotor-petal',blade,.17,[0,0,0],m.paint,'y',b.weapon).rotation.y=angle;
    const cap=b.cylinder('petal-insert',.28,.035,[1.17*Math.sin(angle),.101,1.17*Math.cos(angle)],m.white,'y',b.weapon,8);
    cap.rotation.y=angle;
  }
}
