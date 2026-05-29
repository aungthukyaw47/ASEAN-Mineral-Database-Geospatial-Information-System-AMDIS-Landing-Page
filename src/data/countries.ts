export interface AseanCountry {
  id: string;
  name: string;
  isoCode: string;
  flagUrl: string;
  summary: string;
  mineralResources: string;
  /** Approximate center [lat, lng] for map markers */
  center: [number, number];
}

export const ASEAN_COUNTRIES: AseanCountry[] = [
  {
    id: "mm",
    name: "Myanmar",
    isoCode: "mm",
    flagUrl: "https://flagcdn.com/w160/mm.png",
    summary:
      "Rich in copper, tin, tungsten, jade, and rare earth resources.",
    mineralResources:
      "Copper, tin, tungsten, jade, gold, silver, and rare earth elements across diverse geological terrains.",
    center: [21.9, 95.9],
  },
  {
    id: "th",
    name: "Thailand",
    isoCode: "th",
    flagUrl: "https://flagcdn.com/w160/th.png",
    summary:
      "Significant tin, zinc, limestone, and potash deposits with active exploration.",
    mineralResources:
      "Tin, zinc, limestone, potash, gypsum, and industrial minerals supporting regional manufacturing.",
    center: [15.8, 100.9],
  },
  {
    id: "la",
    name: "Laos",
    isoCode: "la",
    flagUrl: "https://flagcdn.com/w160/la.png",
    summary:
      "Growing copper-gold belt and bauxite resources along the Mekong corridor.",
    mineralResources:
      "Copper, gold, bauxite, potash, and iron ore with expanding foreign investment.",
    center: [19.8, 102.5],
  },
  {
    id: "kh",
    name: "Cambodia",
    isoCode: "kh",
    flagUrl: "https://flagcdn.com/w160/kh.png",
    summary:
      "Gold, bauxite, and industrial minerals with emerging exploration sectors.",
    mineralResources:
      "Gold, bauxite, iron ore, gemstones, and silica sand in sedimentary basins.",
    center: [12.5, 104.9],
  },
  {
    id: "vn",
    name: "Vietnam",
    isoCode: "vn",
    flagUrl: "https://flagcdn.com/w160/vn.png",
    summary:
      "Bauxite, coal, rare earths, and offshore oil & gas resources.",
    mineralResources:
      "Bauxite, coal, rare earth elements, phosphate, and offshore hydrocarbons.",
    center: [14.0, 108.2],
  },
  {
    id: "my",
    name: "Malaysia",
    isoCode: "my",
    flagUrl: "https://flagcdn.com/w160/my.png",
    summary:
      "Tin, bauxite, gold, and silica sand with established mining infrastructure.",
    mineralResources:
      "Tin, bauxite, gold, iron ore, silica sand, and kaolin across Peninsular and Borneo.",
    center: [4.2, 101.9],
  },
  {
    id: "sg",
    name: "Singapore",
    isoCode: "sg",
    flagUrl: "https://flagcdn.com/w160/sg.png",
    summary:
      "Regional hub for mineral trade, finance, and geospatial data services.",
    mineralResources:
      "Mineral trading hub, refining, and regional geospatial intelligence services.",
    center: [1.35, 103.8],
  },
  {
    id: "id",
    name: "Indonesia",
    isoCode: "id",
    flagUrl: "https://flagcdn.com/w160/id.png",
    summary:
      "Major producer of nickel, coal, copper, and gold.",
    mineralResources:
      "Nickel, coal, copper, gold, tin, bauxite, and geothermal resources across the archipelago.",
    center: [-2.5, 118.0],
  },
  {
    id: "ph",
    name: "Philippines",
    isoCode: "ph",
    flagUrl: "https://flagcdn.com/w160/ph.png",
    summary:
      "Copper, gold, nickel, and chromite with world-class porphyry deposits.",
    mineralResources:
      "Copper, gold, nickel, chromite, and silver in volcanic arc settings.",
    center: [12.8, 121.7],
  },
  {
    id: "bn",
    name: "Brunei",
    isoCode: "bn",
    flagUrl: "https://flagcdn.com/w160/bn.png",
    summary:
      "Oil and gas dominant economy with supporting industrial minerals.",
    mineralResources:
      "Oil, natural gas, and industrial minerals with offshore hydrocarbon reserves.",
    center: [4.5, 114.7],
  },
];
