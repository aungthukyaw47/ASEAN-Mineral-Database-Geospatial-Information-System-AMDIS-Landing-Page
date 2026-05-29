import {
  BarChart3,
  Layers,
  Map,
  Mountain,
  Network,
  Search,
  Shield,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const ABOUT_CARDS = [
  {
    title: "Resource Mapping",
    description:
      "Unified geological and mineral resource maps across ASEAN member states.",
    icon: Map,
  },
  {
    title: "Sector Transparency",
    description:
      "Open access to standardized mineral data supporting accountable governance.",
    icon: Shield,
  },
  {
    title: "Investment Facilitation",
    description:
      "Reliable geospatial intelligence to guide sustainable mineral investment.",
    icon: TrendingUp,
  },
] as const;

export const KEY_FEATURES: FeatureItem[] = [
  {
    title: "Geological Resource Mapping",
    description:
      "Comprehensive geological maps integrating regional stratigraphy and mineral occurrences.",
    icon: Mountain,
  },
  {
    title: "Geospatial Data Integration",
    description:
      "Distributed databases unified through GSi geoinformation sharing infrastructure.",
    icon: Layers,
  },
  {
    title: "Mineral Deposit Visualization",
    description:
      "Interactive visualization of deposits, prospects, and exploration tenements.",
    icon: Map,
  },
  {
    title: "Regional Investment Support",
    description:
      "Tools and datasets supporting transparent mineral sector investment decisions.",
    icon: TrendingUp,
  },
  {
    title: "Environmental Regulation Information",
    description:
      "Access to environmental frameworks governing sustainable mineral development.",
    icon: Shield,
  },
  {
    title: "Supply Chain & Trade Statistics",
    description:
      "Regional trade flows and supply chain analytics for critical minerals.",
    icon: BarChart3,
  },
  {
    title: "Research & Development Information",
    description:
      "Scientific research outputs and cooperative R&D programmes across ASEAN.",
    icon: Search,
  },
  {
    title: "Cross-border Mineral Intelligence",
    description:
      "Border-spanning geological intelligence for transboundary resource management.",
    icon: Network,
  },
];

export const STATISTICS = [
  { label: "ASEAN Member States", value: 10, suffix: "" },
  { label: "Mineral Datasets", value: 2400, suffix: "+" },
  { label: "Geological Surveys", value: 180, suffix: "+" },
  { label: "GIS Layers", value: 850, suffix: "+" },
  { label: "Exploration Projects", value: 320, suffix: "+" },
  { label: "Investment Opportunities", value: 95, suffix: "+" },
] as const;

export const PARTNERS = [
  {
    name: "ASEAN Ministerial Meeting on Minerals (AMMin)",
    abbr: "AMMin",
    description: "Ministerial-level coordination on ASEAN minerals cooperation.",
  },
  {
    name: "ASEAN Senior Officials Meeting on Minerals (ASOMM)",
    abbr: "ASOMM",
    description: "Senior officials forum guiding regional minerals policy.",
  },
  {
    name: "ASEAN Minerals Cooperation Action Plan (AMCAP)",
    abbr: "AMCAP",
    description: "Strategic action plan for sustainable minerals development.",
  },
  {
    name: "Japan International Cooperation Agency",
    abbr: "JICA",
    description: "Supporting capacity building and technical cooperation.",
  },
  {
    name: "Coordinating Committee for Geoscience Programmes in East and Southeast Asia",
    abbr: "CCOP",
    description: "Regional geoscience coordination and GSi implementation partner.",
  },
  {
    name: "Geological Survey of Japan",
    abbr: "GSJ",
    description: "Lead implementer of GSi and AMDIS geospatial infrastructure.",
  },
] as const;

export const INVESTMENT_POINTS = [
  {
    title: "Mining Investment Opportunities",
    description:
      "Discover vetted mineral projects and investment corridors across Southeast Asia.",
  },
  {
    title: "Sustainable Mineral Development",
    description:
      "Frameworks aligning economic growth with environmental stewardship and community benefit.",
  },
  {
    title: "Exploration Support",
    description:
      "Geological surveys, geochemical data, and tenement information for explorers.",
  },
  {
    title: "Regional Mineral Potential",
    description:
      "Pan-ASEAN assessments of metallogenic belts and underexplored terrains.",
  },
  {
    title: "Transparent Geological Information",
    description:
      "Standardized, authoritative data reducing information asymmetry for investors.",
  },
] as const;
