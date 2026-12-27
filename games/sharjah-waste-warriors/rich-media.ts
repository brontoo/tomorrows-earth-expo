import petProduct from './photos/textile.webp';
import petMachine from './photos/spin.webp';
import paperMachine from './photos/paper-machine.webp';
import glassMachine from './photos/glass-machine.webp';
import aluminiumMachine from './photos/aluminium-machine.webp';
import compostMachine from './photos/compost-machine.webp';
import paperProduct from './photos/paper-product.webp';
import glassProduct from './photos/glass-product.webp';
import aluminiumProduct from './photos/aluminium-product.webp';
import compostProduct from './photos/compost-product.webp';
import p0 from './photos/paper-0.webp';import p1 from './photos/paper-1.webp';import p2 from './photos/paper-2.webp';import p3 from './photos/paper-3.webp';
import g0 from './photos/glass-0.webp';import g1 from './photos/glass-1.webp';import g2 from './photos/glass-2.webp';import g3 from './photos/glass-3.webp';
import a0 from './photos/aluminium-0.webp';import a1 from './photos/aluminium-1.webp';import a2 from './photos/aluminium-2.webp';import a3 from './photos/aluminium-3.webp';
import c0 from './photos/compost-0.webp';import c1 from './photos/compost-1.webp';import c2 from './photos/compost-2.webp';import c3 from './photos/compost-3.webp';
export const renderArt={
 paper:{machine:paperMachine,product:paperProduct,parts:[p0,p1,p2,p3]},
 glass:{machine:glassMachine,product:glassProduct,parts:[g0,g1,g2,g3]},
 aluminium:{machine:aluminiumMachine,product:aluminiumProduct,parts:[a0,a1,a2,a3]},
 compost:{machine:compostMachine,product:compostProduct,parts:[c0,c1,c2,c3]},
};
export const products=[petProduct,paperProduct,aluminiumProduct,glassProduct,compostProduct];
// The machine at each station, in the same order as products.
export const stationArt=[petMachine,paperMachine,aluminiumMachine,glassMachine,compostMachine];
export const links={
 paper:{name:'American Forest & Paper Association',url:'https://www.afandpa.org/priorities/recycling/paper-recycling-process'},
 glass:{name:'Glass Packaging Institute',url:'https://www.gpi.org/facts-about-glass'},
 aluminium:{name:'Novelis',url:'https://www.novelisrecycling.co.uk/corporate-social-responsibility/the-recycling-process/'},
 compost:{name:'US EPA',url:'https://www.epa.gov/recycle/composting-home'},
};
