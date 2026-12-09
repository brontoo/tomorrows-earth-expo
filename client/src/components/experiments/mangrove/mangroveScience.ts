export const sources = {
  uae: "https://www.medicinalplants.doh.gov.ae/en/Encyclopedia-of-medicine-plant-of-UAE/Avicennia-marina",
  plantnet:
    "https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?lvl=sp&name=Avicennia~marina&page=nswfl",
  roots:
    "https://asps.org.au/publications/plants-in-action/edition2/content/1843-specialised-roots-flooded-environments.html",
  habitat: "https://ead.gov.ae/en/discover-our-biodiversity/plants/mangroves",
} as const;

export const features = {
  canopy: {
    label: "Canopy",
    fact: "Grey mangrove is an evergreen tree or shrub. Its branches support foliage above the intertidal sediment.",
    model:
      "Crown outline, branch positions and leaf density depict one illustrative tree.",
    source: "plantnet",
    question: "Where are there gaps between the main branches?",
  },
  leaves: {
    label: "Leaves",
    fact: "Leaves grow in opposite pairs. The blade has an entire margin, a pointed tip, a darker upper surface and a paler lower surface. Salt glands can secrete excess salt.",
    model:
      "This enlarged leaf pair illustrates the blade shape and the two surfaces. Salt glands require magnification beyond this model.",
    source: "uae",
    question: "Rotate the leaf pair. How do the two surfaces differ?",
  },
  trunk: {
    label: "Trunk",
    fact: "The stem supports the canopy. The UAE plant description notes fine pale grey scales on the stem.",
    model:
      "The bark relief, stem diameter and branching pattern are procedural approximations.",
    source: "uae",
    question: "How does the main stem taper toward the canopy?",
  },
  roots: {
    label: "Lateral roots",
    fact: "Shallow lateral roots extend through the sediment. Upright pneumatophores grow from these roots.",
    model:
      "The cutaway exposes the modelled connections. The root depths, lengths and arrangement are illustrative.",
    source: "plantnet",
    question: "Trace an upright root back to a shallow lateral root.",
  },
  pneumatophores: {
    label: "Pneumatophores",
    fact: "Exposed pneumatophores admit air through lenticels. Internal air spaces help oxygen reach roots in poorly aerated sediment.",
    model:
      "The tide presets move the waterline. They do not calculate oxygen exchange or reproduce a local tide record.",
    source: "roots",
    question: "At which tide setting are more root tips exposed?",
  },
} as const;
export type Feature = keyof typeof features;
export const featureIds = Object.keys(features) as Feature[];
export const tides = { low: -0.018, rising: 0.085, high: 0.24 } as const;
export type Tide = keyof typeof tides;
