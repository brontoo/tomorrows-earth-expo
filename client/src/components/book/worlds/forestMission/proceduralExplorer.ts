import * as T from 'three';
import { damping, dampAngle } from './kayakMotion';

/**
 * Original, self-contained Three.js field explorer. No borrowed character or
 * missing GLB animation clips. Every limb is posed from explicit targets,
 * then reset from those targets on EACH tick (never cumulative bone rotation).
 * Local -Z is forward; standing height is ~1.83m.
 */
const Y = new T.Vector3(0, 1, 0);
const TMP = new T.Vector3();
const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const material = (color: number, roughness = 0.88, metalness = 0) =>
  new T.MeshStandardMaterial({ color, roughness, metalness });
const skin = material(0xb98969, 0.79), skinLight = material(0xd4a082, 0.84);
const hair = material(0x211c18, 0.92), beard = material(0x33251f, 0.92);
const shirt = material(0xb7aa8d, 0.96), shirtShadow = material(0x93866b, 0.98);
const olive = material(0x394b3f, 0.96), seams = material(0x778272, 0.96);
const boots = material(0x333733, 0.89), rubber = material(0x222723, 0.99);
const vestMat = material(0xce6737, 0.91), strapMat = material(0x253a38, 0.91);
const white = material(0xe7dac8, 0.56), iris = material(0x382a23, 0.33);
const metal = material(0x5a6665, 0.38, 0.5);
const geometrySphere = new T.SphereGeometry(1, 24, 16);
const geometryCylinder = new T.CylinderGeometry(1, 1, 1, 16, 1);

function sphere(parent: T.Object3D, mat: T.Material, x: number, y: number, z: number,
  sx: number, sy: number, sz: number, detail = false) {
  const m = new T.Mesh(detail ? new T.SphereGeometry(1, 32, 24) : geometrySphere, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  parent.add(m);
  return m;
}
function box(parent: T.Object3D, mat: T.Material, x: number, y: number, z: number,
  sx: number, sy: number, sz: number) {
  const m = new T.Mesh(new T.BoxGeometry(sx, sy, sz), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  parent.add(m);
  return m;
}
function tube(parent: T.Object3D, mat: T.Material, coordinates: number[][], radius: number) {
  const curve = new T.CatmullRomCurve3(coordinates.map(p => V(p[0],p[1],p[2])));
  const mesh = new T.Mesh(new T.TubeGeometry(curve, coordinates.length*5, radius, 6, false), mat);
  parent.add(mesh);
  return mesh;
}

/** Cylindrical clothes with ellipsoid shoulders; joint lengths set each frame. */
function link(parent: T.Object3D, mat: T.Material, topRadius: number, bottomRadius: number) {
  const mesh = new T.Mesh(geometryCylinder, mat);
  parent.add(mesh);
  mesh.castShadow = true;
  return (a: T.Vector3,b: T.Vector3) => {
    TMP.subVectors(b,a);
    mesh.position.copy(a).addScaledVector(TMP,0.5);
    mesh.quaternion.setFromUnitVectors(Y, TMP.clone().normalize());
    mesh.scale.set(topRadius, TMP.length(), bottomRadius);
  };
}
function badge(parent: T.Object3D) {
  const palette = [0xb73d30,0x2a8056,0xf0e8d8,0x2b302e].map(v => new T.MeshBasicMaterial({color:v}));
  const flag = new T.Group(); flag.position.set(-.115,.355,-.239); parent.add(flag);
  box(flag,palette[0],-.026,0,0,.014,.06,.002);
  for(let i=0;i<3;i++) box(flag,palette[i+1],.014,.02-i*.02,0,.062,.02,.002);
}
function createHead(parent: T.Object3D) {
  const head = new T.Group();head.name='EmiratiExplorerHead';
  head.position.set(0,.71,-.012);parent.add(head);
  sphere(head,skin,0,0,-.015,.125,.163,.117,true);
  sphere(head,skinLight,0,-.103,-.047,.091,.066,.093);
  // Ears, sculpted cheek highlights and a structured nose silhouette.
  for(const side of [-1,1]) {
    sphere(head,skin,side*.128,-.014,.004,.025,.044,.021);
    sphere(head,skinLight,side*.105,-.043,-.079,.037,.045,.034);
    sphere(head,white,side*.048,.017,-.116,.027,.013,.012);
    sphere(head,iris,side*.048,.018,-.127,.010,.010,.006);
    sphere(head,white,side*.045,.022,-.132,.003,.003,.003);
    tube(head,hair,[[side*.024,.055,-.119],[side*.046,.061,-.123],[side*.071,.054,-.111]],.006);
    sphere(head,beard,side*.059,-.105,-.087,.045,.017,.015);
  }
  sphere(head,skinLight,0,-.024,-.132,.022,.051,.031);
  for(const side of [-1,1]) sphere(head,beard,side*.013,-.065,-.139,.008,.004,.007);
  sphere(head,beard,0,-.085,-.122,.038,.011,.012);
  sphere(head,skinLight,0,-.093,-.135,.035,.008,.010);
  sphere(head,beard,0,-.142,-.081,.058,.012,.025);
  // Hair cap and clumps; no network-loaded hair texture.
  const cap=sphere(head,hair,0,.117,.004,.132,.089,.120,true);
  cap.rotation.x=-.12;
  for(let i=0;i<24;i++) {
    const a=(i/24)*Math.PI*2;
    const x=Math.sin(a)*.109, z=Math.cos(a)*.096;
    sphere(head,hair,x,.140+Math.sin(i*1.7)*.012,z,.030,.045,.033);
  }
  for(let i=0;i<8;i++) {
    const x=-.10+i*.029;
    const curl=sphere(head,hair,x,.18-(i%3)*.008,-.071,.024,.029,.034);
    curl.rotation.z=(i-4)*.10;
  }
  return head;
}

/** Contemporary Gulf field explorer with fabric and equipment details. */
function torsoGroup(body:T.Group) {
  const chest=new T.Group();chest.name='ExplorerTorso';chest.position.y=.98;body.add(chest);
  sphere(chest,shirt,0,.285,0,.267,.347,.159,true);
  sphere(chest,shirtShadow,0,.038,.017,.198,.105,.125);
  sphere(chest,shirt,0,.568,0,.115,.09,.110);
  tube(chest,shirtShadow,[[-.10,.57,-.092],[-.06,.49,-.159],[0,.46,-.161],[.06,.49,-.159],[.10,.57,-.092]],.011);
  tube(chest,shirtShadow,[[0,.43,-.165],[0,.28,-.163],[0,.13,-.154]],.004);
  for(const y of [.39,.32,.25,.18]) sphere(chest,metal,0,y,-.166,.006,.006,.004);
  for(const side of [-1,1]) {
    const pocket=box(chest,shirtShadow,side*.13,.326,-.150,.104,.096,.014);
    pocket.rotation.z=side*.036;
    tube(chest,seams,[[side*.082,.35,-.158],[side*.13,.344,-.158],[side*.18,.35,-.158]],.003);
    sphere(chest,shirt,side*.21,.50,-.012,.092,.093,.118);
  }
  sphere(chest,olive,0,.32,.183,.198,.254,.094);
  for(const side of [-1,1]) {
    tube(chest,strapMat,[[side*.19,.54,-.01],[side*.19,.4,-.135],[side*.17,.20,-.155]],.020);
    sphere(chest,metal,side*.17,.22,-.160,.016,.012,.009);
  }
  badge(chest);
  const vest=new T.Group();vest.name='KayakLifeVest';chest.add(vest);
  for(const side of [-1,1]) {
    sphere(vest,vestMat,side*.115,.31,-.172,.100,.248,.07);
    sphere(vest,strapMat,side*.115,.52,-.12,.072,.085,.06);
    box(vest,white,side*.113,.39,-.24,.09,.024,.006);
  }
  box(vest,strapMat,0,.155,-.17,.37,.038,.042);
  sphere(vest,metal,0,.152,-.198,.041,.023,.014);
  vest.visible=false;
  const neck = createHead(chest);
  return {chest,vest,neck};
}
function createPaddle(parent:T.Group) {
  const paddle=new T.Group();paddle.name='PaddleHeldByExplorer';
  parent.add(paddle);paddle.position.set(0,1.23,-.36);
  const shaft=new T.Mesh(new T.CylinderGeometry(.016,.016,1.96,14),metal);
  shaft.rotation.z=Math.PI/2;shaft.castShadow=true;paddle.add(shaft);
  for(const side of [-1,1]) {
    sphere(paddle,strapMat,side*.37,0,0,.115,.019,.019);
    const blade = sphere(paddle,material(0x34494c,.45),side*1.07,0,0,.175,.021,.080,true);
    blade.rotation.y=side*.15;
    sphere(paddle,metal,side*.92,0,0,.065,.025,.027);
  }
  paddle.visible=false;
  return paddle;
}
export function createProceduralExplorer() {
  const root = new T.Group();root.name='OriginalUAEFieldExplorer';
  const figure = new T.Group();figure.name='FullBodyRig';root.add(figure);
  sphere(figure,olive,0,.95,0,.19,.14,.135);
  const {chest,vest,neck}=torsoGroup(figure);
  const arms: Array<{side:number,upper:(a:T.Vector3,b:T.Vector3)=>void,
    lower:(a:T.Vector3,b:T.Vector3)=>void,elbow:T.Mesh,hand:T.Mesh,cuff:T.Mesh}> = [];
  const legs: Array<{side:number,upper:(a:T.Vector3,b:T.Vector3)=>void,
    lower:(a:T.Vector3,b:T.Vector3)=>void,knee:T.Mesh,shoe:T.Group}> = [];
  for(const side of [-1,1]) {
    const upper=link(figure,shirt,.080,.075),lower=link(figure,skin,.058,.055);
    const elbow=sphere(figure,shirtShadow,0,0,0,.070,.073,.071);
    const hand=sphere(figure,skin,0,0,0,.049,.068,.039);
    const cuff=sphere(figure,shirtShadow,0,0,0,.065,.039,.063);
    arms.push({side,upper,lower,elbow,hand,cuff});
    const thigh=link(figure,olive,.102,.087),shin=link(figure,olive,.080,.074);
    const knee=sphere(figure,olive,0,0,0,.088,.086,.092);
    const shoe=new T.Group();figure.add(shoe);
    sphere(shoe,boots,0,.067,-.058,.083,.073,.156);
    sphere(shoe,rubber,0,.022,-.075,.092,.032,.168);
    tube(shoe,seams,[[-.045,.105,-.095],[0,.106,-.097],[.045,.105,-.095]],.005);
    legs.push({side,upper:thigh,lower:shin,knee,shoe});
  }
  const paddle=createPaddle(figure);
  const neckDefault = neck.rotation.y;
  const handGrip=[V(-.37,0,0),V(.37,0,0)];
  const scratch2=new T.Vector3(),dir=new T.Vector3();
  const elbowTarget=new T.Vector3(),kneeTarget=new T.Vector3();
  let boarded=false,phase=0,locomotion=0,seatMix=0;
  let transitionTime=1.3, transitionStart=0, transitionTo=0;
  let paddleStrength=0,paddleWave=0;
  let repairCount=-1,interactionTime=0;
  let gaze=0;
  const elapsed={value:0};
  const smooth=(x:number)=>{const v=T.MathUtils.clamp(x,0,1);return v*v*(3-2*v);};
  const solveJoint=(start:T.Vector3,end:T.Vector3,bias:T.Vector3,lengthA:number,lengthB:number,target:T.Vector3)=>{
    dir.subVectors(end,start);const d=Math.max(.00001,dir.length());dir.multiplyScalar(1/d);
    const reach=Math.min(d,lengthA+lengthB-.0001);
    const x=(reach*reach+lengthA*lengthA-lengthB*lengthB)/(2*reach);
    const h=Math.sqrt(Math.max(0,lengthA*lengthA-x*x));
    scratch2.copy(bias).addScaledVector(dir,-bias.dot(dir));
    if(scratch2.lengthSq()<.001) scratch2.set(0,0,-1);
    scratch2.normalize();target.copy(start).addScaledVector(dir,x).addScaledVector(scratch2,h);
  };
  const updatePaddle=()=>{
    paddle.rotation.set(.10 + .29*Math.cos(paddleWave)*paddleStrength,
      .12*Math.sin(paddleWave)*paddleStrength,.13*Math.sin(paddleWave)*paddleStrength,'YXZ');
    paddle.visible=seatMix>.76;
  };
  const updatePose=(dt:number,moving:boolean,reduced:boolean,repairs:number)=>{
    const delta=Math.min(.05,Math.max(0,dt));elapsed.value+=delta;
    const rate=damping(11,delta);
    const target=boarded?1:0;
    if(transitionTime<1.25) {
      transitionTime=Math.min(1.25,transitionTime+delta);
      seatMix=T.MathUtils.lerp(transitionStart,transitionTo,smooth(transitionTime/1.25));
    } else seatMix=target;
    locomotion+=(Number(moving&&!boarded)-locomotion)*rate;
    phase+=delta*(1.4+5.8*locomotion);
    if(repairs!==repairCount){if(repairCount>=0&&repairs>repairCount)interactionTime=.72;repairCount=repairs;}
    interactionTime=Math.max(0,interactionTime-delta);
    const stride=Math.sin(phase);
    figure.position.y=-.948*seatMix + .026*Math.sin(phase*2)*locomotion*(1-seatMix);
    chest.rotation.set(.045*seatMix + .019*Math.sin(elapsed.value*1.5),
      .055*Math.sin(paddleWave)*paddleStrength*seatMix, .025*locomotion*stride);
    neck.rotation.y=neckDefault+gaze*.25*(1-seatMix);
    neck.rotation.x=-.028*Math.sin(elapsed.value*.75);
    vest.visible=seatMix>.72;
    updatePaddle();
    for(const arm of arms) {
      const side=arm.side;
      const shoulder=V(side*.255,1.465,.004);
      const walkHand=V(side*(.27+.025*locomotion),.967 + .075*locomotion*Math.max(0,-stride*side),
        side*stride*.21*locomotion-.008);
      if(interactionTime>0&&side>0)walkHand.set(.31,1.20,-.34);
      handGrip[side>0?1:0].set(side*.37,0,0).applyEuler(paddle.rotation).add(paddle.position);
      const goal=walkHand.lerp(handGrip[side>0?1:0],seatMix);
      solveJoint(shoulder,goal,V(side, -.13,.5),.325,.312,elbowTarget);
      arm.upper(shoulder,elbowTarget);
      arm.lower(elbowTarget,goal);
      arm.elbow.position.copy(elbowTarget);
      arm.hand.position.copy(goal);arm.cuff.position.copy(elbowTarget).lerp(goal,.18);
    }
    for(const leg of legs) {
      const side=leg.side,hip=V(side*.145,.952,0);
      const step=Math.sin(phase+(side>0?Math.PI:0));
      const walkFoot=V(side*.155,.068+Math.max(0,step)*.105*locomotion,-.07+step*.20*locomotion);
      const sitFoot=V(side*.225,.71,-.81);
      const ankle=walkFoot.lerp(sitFoot,seatMix);
      solveJoint(hip,ankle,V(side*.14,.01,-1),.472,.446,kneeTarget);
      leg.upper(hip,kneeTarget);leg.lower(kneeTarget,ankle);
      leg.knee.position.copy(kneeTarget);
      leg.shoe.position.copy(ankle);
      leg.shoe.rotation.x=-.10*seatMix;
    }
  };
  updatePose(.016,false,false,0);
  return {
    root,
    setBoarded(next:boolean){
      if(next===boarded)return;
      boarded=next;transitionStart=seatMix;transitionTo=Number(next);transitionTime=0;
      if(!next)paddleStrength=0;
    },
    isTransitioning(){return transitionTime<1.24;},
    setPaddle(strength:number,wave:number){
      paddleStrength=T.MathUtils.clamp(strength,0,1);paddleWave=wave;
      updatePaddle();
    },
    paddleBladeWorld(side:number,target:T.Vector3){
      root.updateWorldMatrix(true,true);
      return paddle.localToWorld(target.set(side*.94,0,0));
    },
    update(dt:number,moving:boolean,reduced:boolean,repairs:number){
      updatePose(dt,moving,reduced,repairs);
      if(boarded){
        root.position.lerp(V(0,0,0),damping(reduced?14:5.2,Math.min(dt,.05)));
        root.rotation.y=dampAngle(root.rotation.y,0,damping(7,Math.min(dt,.05)));
      }
    },
    dispose(){ /* General scene cleanup owns geometry and materials. */ },
  };
}
