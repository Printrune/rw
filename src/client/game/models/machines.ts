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
  b.panel('chassis-tub', hull, .44, .10, [0,-.08,0], m.black);
  b.panel('deck-flange', hull, .07, .04, [0,.15,0], m.steel);

  for (const side of [-1, 1]) {
    const pod = b.pivot('fender', [side*.99,.17,-.03]);
    b.registerPart(side < 0 ? 'armor-left' : 'armor-right', pod);
    const shell: Point2[] = [[-.24,-.94],[-.13,-1.14],[.15,-1.14],[.25,-.95],[.24,.73],[.10,1.01],[-.12,1.01],[-.24,.77]];
    b.panel('folded-fender', shell,.16,.18,[0,.35,0],m.paint,pod);
    b.box('fender-rub-rail',[.055,.095,1.51],[side*.22,.32,-.04],m.black,pod);
    b.box('inlaid-stripe',[.074,.012,1.25],[-side*.07,.435,-.12],m.white,pod);
    // The dropped outer lip hides the tire at the shoulder and catches rim light.
    b.panel('outer-fender-lip',[[-.035,-.74],[.035,-.74],[.035,.68],[-.035,.73]],
      .12,.24,[side*.211,.258,-.02],m.paint,pod);
    for (const z of [-.81,.63]) {
      b.bolt([side*.10,.435,z],.057,m.steel,'y',pod);
      b.box('fender-stay',[.29,.30,.10],[-side*.14,.16,z],m.black,pod);
    }
    b.beam('bearing-carrier',[side*.73,.02,.47],[side*.52,.22,1.08],.17,.25,m.black);
    b.cylinder('bearing-seat',.31,.17,[side*.51,.22,1.08],m.steel,'x');
    b.cylinder('bearing-seal',.19,.19,[side*.51,.22,1.08],m.black,'x');
    b.bolt([side*.61,.22,1.08],.10,m.steel,'x');
    b.box('drive-cover',[.19,.14,.95],[side*.69,.204,-.31],m.black);
    for (const z of [-.66,-.50,-.34,-.18,-.02]) {
      b.box('drive-cover-rib',[.18,.029,.032],[side*.69,.279,z],m.steel);
    }
  }

  const rear = b.pivot('rear-bumper',[0,-.07,-1.16]);
  b.registerPart('armor-rear',rear);
  b.box('rear-crossmember',[1.62,.30,.17],[0,0,0],m.paint,rear);
  for (const x of [-.55,.55]) {
    b.box('bumper-pad',[.38,.18,.045],[x,0,-.092],m.black,rear);
    b.bolt([x,0,-.12],.055,m.steel,'z',rear);
  }

  const lid = b.pivot('lifting-hatch',[0,.17,-.95]);
  b.registerPart('armor-top',lid);
  const hatch: Point2[] = [[-.62,.03],[.62,.03],[.61,.86],[.42,1.25],[.17,1.56],[-.17,1.56],[-.42,1.25],[-.61,.86]];
  b.panel('hatch-gasket',hatch,.06,.04,[0,.036,0],m.black,lid);
  b.panel('folded-service-hatch',hatch,.20,.16,[0,.145,0],m.white,lid);
  b.panel('intake-recess',[[-.37,.24],[.37,.24],[.34,.85],[-.34,.85]],.024,.06,[0,.25,0],m.black,lid);
  for (let i=0; i<6; i++) {
    const louver=b.box('intake-louver',[.63,.035,.043],[0,.279,.30+i*.093],m.steel,lid);
    louver.rotation.x = -.29;
  }
  for (const side of [-1,1]) {
    b.cylinder('hinge-knuckle',.14,.27,[side*.37,.085,.035],m.steel,'x',lid);
    for (const z of [.18,.86]) b.bolt([side*.46,.249,z],.062,m.black,'y',lid);
  }
  b.box('hatch-index',[.095,.014,.28],[0,.251,1.12],m.paint,lid);

  b.cylinder('drum-core',.91,.76,[0,0,0],m.black,'x',b.weapon,32);
  for (const x of [-.36,-.12,.12,.36]) {
    b.cylinder('machined-drum-band',.97,.085,[x,0,0],m.steel,'x',b.weapon,32);
  }
  for (let i=0; i<4; i++) {
    const angle=i*Math.PI/2;
    for (const side of [-1,1]) {
      const phase=angle+side*.15;
      const cleat=b.box('drum-insert',[.28,.13,.15],[side*.18,.51*Math.cos(phase),.51*Math.sin(phase)],m.steel,b.weapon);
      cleat.rotation.x=phase;
    }
  }
  return lid;
}

export function buildDaybreak(b: ModelBuilder, m: ModelMaterials) {
  b.cylinder('round-monocoque',2.13,.42,[0,-.12,-.55],m.black,'y',b.root,32);
  b.cylinder('perimeter-seam',2.15,.048,[0,.085,-.55],m.steel,'y',b.root,32);
  for (const side of [-1,1]) {
    const guard=b.pivot('outer-fairing',[side*.97,0,-.48]);
    b.registerPart(side<0 ? 'armor-left' : 'armor-right',guard);
    const rim: Point2[] = [[-.22,-.82],[.18,-.82],[.39,-.50],[.40,.36],[.11,.72],[-.20,.49]];
    const outline: Point2[] = rim.map(([x,z]) => [side*x,z]);
    b.panel('wheel-cowl',outline,.16,.19,[0,.68,0],m.paint,guard);
    b.box('cowl-spine',[.055,.025,.66],[side*.17,.769,-.12],m.white,guard);
    for (const z of [-.54,.25]) {
      b.box('inner-cowl-mount',[.19,.58,.13],[-side*.16,.34,z],m.black,guard);
      b.bolt([side*.06,.763,z],.059,m.steel,'y',guard);
    }
    b.box('side-rub-strip',[.15,.22,.76],[0,-.03,.41],m.white,guard);
  }
  const roof=b.pivot('cap',[0,.17,-.56]);
  b.registerPart('armor-top',roof);
  b.cylinder('undertray',1.94,.10,[0,0,0],m.black,'y',roof);
  // Four pressed shell panels leave a narrow, dark expansion seam between them.
  for (let q=0; q<4; q++) {
    const sector: Point2[] = [[0,0]];
    for (let i=0; i<=7; i++) {
      const a=(q+i/7)*Math.PI/2;
      sector.push([.94*Math.cos(a),.94*Math.sin(a)]);
    }
    const mid=(q+.5)*Math.PI/2;
    b.panel('pressed-shell-quarter',sector,.19,.16,[.016*Math.cos(mid),.11,.016*Math.sin(mid)],m.paint,roof);
    for (const offset of [-.32,.32]) {
      const a=mid+offset;
      b.bolt([.73*Math.cos(a),.208,.73*Math.sin(a)],.058,m.black,'y',roof);
    }
  }
  b.cylinder('inspection-ring',.82,.058,[0,.226,0],m.steel,'y',roof);
  b.cylinder('inspection-cover',.69,.065,[0,.261,0],m.black,'y',roof,24);
  for (let i=0;i<5;i++) {
    const z=(i-2)*.075;
    b.box('cover-louver',[.40-Math.abs(z)*.68,.018,.025],[0,.301,z],m.steel,roof);
  }

  const rear=b.pivot('tail',[0,-.13,-1.48]);
  b.registerPart('armor-rear',rear);
  b.box('tail-guard',[1.1,.28,.23],[0,0,0],m.white,rear);
  for (const x of [-.38,.38]) b.bolt([x,0,-.12],.085,m.black,'z',rear);
  const keel: Point2[] = [[-.77,-.35],[.77,-.35],[.49,.76],[.25,1.78],[-.25,1.78],[-.49,.76]];
  b.panel('keel',keel,.28,.12,[0,.01,0],m.black);
  for (const side of [-1,1]) {
    b.beam('keel-rail',[side*.47,.17,.29],[side*.20,.17,1.62],.085,.085,m.steel);
  }
  const access: Point2[] = [[-.27,.44],[.27,.44],[.19,1.12],[.13,1.21],[-.13,1.21],[-.19,1.12]];
  b.panel('spindle-service-plate',access,.04,.12,[0,.165,0],m.black);
  for (let i=0;i<4;i++) {
    b.box('service-plate-rib',[.31-i*.026,.024,.03],[0,.193,.61+i*.12],m.steel);
  }
  for (const x of [-.17,.17]) b.bolt([x,.192,.51],.057,m.steel);
  b.cylinder('spindle-housing',.50,.24,[0,.06,1.67],m.paint);
  b.cylinder('spindle-cap',.35,.05,[0,.205,1.67],m.steel);
  b.cylinder('rotor-carrier',.80,.20,[0,0,0],m.black,'y',b.weapon);
  const petal: Point2[] = [[-.18,.15],[.25,.13],[.67,.79],[.56,1.4],[.13,1.62],[-.28,1.12],[-.32,.57]];
  for (let i=0;i<3;i++) {
    const angle=i*2*Math.PI/3;
    b.panel('swept-rotor',petal,.17,.095,[0,0,0],m.steel,b.weapon).rotation.y=angle;
    const insert: Point2[] = [[-.15,.41],[.12,.34],[.46,.83],[.36,1.20],[.07,1.31],[-.17,1.02]];
    b.panel('rotor-inlay',insert,.025,.07,[0,.093,0],m.paint,b.weapon).rotation.y=angle;
    for (const r of [.51,1.10]) b.bolt([r*Math.sin(angle),.114,r*Math.cos(angle)],.066,m.black,'y',b.weapon);
  }
}
