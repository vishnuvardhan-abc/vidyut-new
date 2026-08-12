import catEarthing from "@/assets/cat-earthing.jpg";
import catInsulators from "@/assets/cat-insulators.jpg";
import catCableAcc from "@/assets/cat-cable-accessories.jpg";
import catCables from "@/assets/cat-cables.jpg";
import catOverhead from "@/assets/cat-overhead.jpg";
import catUclamps from "@/assets/cat-uclamps.jpg";
import catEarthingAcc from "@/assets/cat-earthing-acc.jpg";

import earthingequipment from "@/assets/earthing-equipment.png";
import electricalinsulators from "@/assets/electrical-insulators.png";
import eca from "@/assets/electrical-cable-accessories.png";
import electricalcables from "@/assets/electrical-cables.png";
import uclamp from "@/assets/u-clamp.png";
import electricalaccessories from "@/assets/electrical-accessories.png";

// products import 
import copperbondedearthingrod from "@/assets/eq-1.png";
import earthingpowder from "@/assets/eq-2.png";
import Galvanizedironwire from "@/assets/eq-3.png";
import Earthingclamps from "@/assets/eq-4.png";
import Giearthingstrips from "@/assets/eq-5.png";
import Copperearthingelectrode from "@/assets/eq-7.png";
import CopperEarthingPlate from "@/assets/eq-8.png";
import EarthingEquipments from "@/assets/eq-9.png";
import CopperEarthingCable from "@/assets/eq-10.png";

import hightensioninsulators from "@/assets/ei-1.png";
import discinsulator  from "@/assets/ei-2.png";
import Powerelectricalinsulators from "@/assets/ei-3.png";
import CompositeInsulator from "@/assets/ei-4.png";
import straininsulator from "@/assets/ei-5.png";
import pininsulator from "@/assets/ei-6.png";
import rubberinsulator from "@/assets/ei-7.png";

import ec1 from "@/assets/ec-1.png";
import ec2 from "@/assets/ec-2.png";
import ec3 from "@/assets/ec-3.png";
import ec4 from "@/assets/ec-4.png";

import lt from "@/assets/lt.png";
import ht from "@/assets/ht.png";
import cf from "@/assets/cf.png";
import pvc from "@/assets/pvc.png";
import xlpe from "@/assets/xlpe.png";

import crossarm from "@/assets/cross-arm.png";
import vcross from "@/assets/v-cross.png";
import setcross from "@/assets/set-cross.png";

import uclamps from "@/assets/uclamp.png";
import steelclamps from "@/assets/steelclamp.png";

import poles from "@/assets/poles.png";
import msPoleImg from "@/assets/ms-poles.png";
import cementPoleImg from "@/assets/cement-poles.png";

import earthpit from "@/assets/earth-pit.png";
import gibondclamp from "@/assets/gi-earth-bond.png";



export const COMPANY = {
  name: "Vidyut Industrial Corporation",
  short: "Vidyut Industrial",
  tagline: "Trusted Electrical Engineering Solutions Since 1985",
  founded: "1985",
  city: "Secunderabad, Hyderabad",
  address: "Vidyut Industrial Corporation, 60/A,Phase 1, Road No.7,IDA Jeedimetla, Telangana, Hyderabad - 500055, India",
  phone: "+91 98481 24575",
  phoneDisplay: "+91 98481 24575",

  // phone: "+91 70327 77746",
  // phoneDisplay: "+91 70327 77746",

  phone2: "+91 93910 59700",
  phoneDisplay2: "+91 93910 59700",

  phone3: "+91 90008 78718",
  phoneDisplay3: "+91 90008 78718",

  phone4: "+91 73373 31543",
  phoneDisplay4: "+91 73373 31543",

  whatsapp: "917337331543",
  email: "vidyutrproad@gmail.com",
  hours: "Mon – Sat · 9:30 AM – 7:30 PM",
  director: "Praveen Kumar Jain",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3803.7!2d78.4867!3d17.4399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSecunderabad!5e0!3m2!1sen!2sin!4v1700000000",
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  overview: string;
  applications: string[];
  advantages: string[];
  image: string;
  gallery: string[];
  products: Product[];
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  applications: string[];
  features: string[];
  advantages: string[];
  specifications: Record<string, string>;
  price: string;
  image: string;
};

const commonSpec = {
  Brand: "Vidyut",
  Origin: "Made in India",
  Customization: "Available",
  MOQ: "Available on request",
  Delivery: "Pan India",
  Warranty: "Manufacturer Support",
};

export const CATEGORIES: Category[] = [
  {
    slug: "earthing-equipments",
    name: "Earthing Equipments",
    short:
      "Complete range of GI and copper earthing systems engineered for low-resistance grounding across industrial and utility installations.",
    overview:
      "Our earthing equipment portfolio covers hot-dip galvanised and electrolytic copper solutions built to withstand corrosive soil conditions while maintaining stable fault-current dissipation over decades of service. Every unit is tested for continuity, coating uniformity and mechanical strength before dispatch.",
    applications: [
      "Substations & switchyards",
      "Industrial plants & refineries",
      "Telecom towers",
      "Commercial high-rises",
      "Railway signalling",
      "Solar & wind farms",
    ],
    advantages: [
      "Low, stable earth resistance",
      "Corrosion-resistant construction",
      "Long service life beyond 15 years",
      "Compliant with IS 3043 & IEC 62561",
      "Available in custom sizes",
    ],
    image: earthingequipment,
    gallery: [catEarthing, catEarthingAcc],
    products: [
      {
  slug: "copper-earthing-rod",
  name: "Copper Bonded Earthing Rod",
  category: "earthing-equipments",
  shortDescription: "High-performance copper bonded steel earthing rod providing superior conductivity, corrosion resistance and long service life.",
 longDescription: "Vidyut Industrial Corporation supplies premium-quality Copper Bonded Earthing Rods sourced from trusted manufacturers. These rods feature a molecularly bonded copper layer over a high tensile steel core, providing excellent electrical conductivity, corrosion resistance and mechanical strength. Widely used in industrial, commercial and utility grounding applications, they are available in various sizes and specifications to meet customer requirements.",
  applications: ["Electrical substations", "Industrial plants", "Solar power systems", "Telecommunication towers", "Lightning protection systems", "Commercial buildings"],
  features: ["Molecularly bonded copper layer", "High tensile steel core", "Excellent corrosion resistance", "High current carrying capacity", "Easy installation", "Long maintenance-free service life"],
  advantages: ["Superior conductivity", "Excellent mechanical strength", "Long operational life", "Low maintenance", "Suitable for all soil conditions", "Cost-effective grounding solution"],
  specifications: {
    Material: "Copper Bonded Steel",
    "Copper Thickness": "250 Microns",
    Diameter: "14.2 mm / 17.2 mm / 20 mm",
    Length: "1 m / 2 m / 3 m",
    Standard: "UL 467 / IEC 62561-2",
    ...commonSpec,
  },
  price: "On Request",
  image: copperbondedearthingrod,
},

{
  slug: "earthing-compound",
  name: "Earthing Compound",
  category: "earthing-equipments",

  shortDescription:
    "Highly conductive earthing compound designed to reduce earth resistance and improve grounding system efficiency.",

  longDescription: "Vidyut Industrial Corporation offers high-quality Earthing Compound sourced from reliable manufacturers to improve grounding efficiency by reducing soil resistivity. Suitable for electrical substations, industrial plants, solar projects and commercial installations, this conductive compound provides long-lasting performance, moisture retention and enhanced protection for earthing systems.",

  applications: [
    "Grounding systems",
    "Electrical substations",
    "Solar installations",
    "Wind farms",
    "Telecommunication towers",
    "Industrial earthing",
  ],

  features: [
    "High electrical conductivity",
    "Moisture retaining properties",
    "Non-corrosive formulation",
    "Environment friendly",
    "Easy application",
    "Long-lasting performance",
  ],

  advantages: [
    "Reduces earth resistance",
    "Improves grounding efficiency",
    "Protects earth electrodes",
    "Suitable for dry soil",
    "Low maintenance",
    "Reliable long-term performance",
  ],

  specifications: {
    Material: "Conductive Mineral Compound",
    Colour: "Grey",
    Packaging: "25 kg Bag",
    Solubility: "Non-soluble",
    Application: "Earth Electrode Backfill",
    ...commonSpec,
  },

  price: "On Request",

  image: earthingpowder,
},

{
  slug: "galvanized-iron-wire",
  name: "Galvanized Iron Wire",
  category: "earthing-equipments",

  shortDescription:
    "Premium quality galvanized iron wire offering excellent tensile strength and corrosion resistance for grounding applications.",

  longDescription: "Vidyut Industrial Corporation supplies premium-grade Galvanized Iron Wire sourced from trusted manufacturers for earthing, electrical and industrial applications. Featuring a durable zinc coating for superior corrosion resistance and high tensile strength, the wire delivers reliable performance and extended service life in demanding environments.",
  applications: [
    "Earthing systems",
    "Electrical grounding",
    "Industrial fencing",
    "Transmission projects",
    "Construction industry",
    "Utility installations",
  ],

  features: [
    "Uniform zinc coating",
    "High tensile strength",
    "Excellent corrosion resistance",
    "Easy handling",
    "Long service life",
    "Reliable performance",
  ],

  advantages: [
    "Rust resistant",
    "Strong mechanical properties",
    "Low maintenance",
    "Easy installation",
    "Economical solution",
    "Suitable for outdoor use",
  ],

  specifications: {
    Material: "Galvanized Iron",
    Diameter: "6 SWG to 12 SWG",
    Finish: "Hot Dip Galvanized",
    Standard: "IS 280",
    Application: "Earthing & Industrial Use",
    ...commonSpec,
  },

  price: "On Request",

  image: Galvanizedironwire,
},

{
  slug: "earthing-clamps",
  name: "Earthing Clamps",
  category: "earthing-equipments",
  shortDescription: "Heavy-duty earthing clamps designed to provide secure and low-resistance electrical connections in grounding systems.",
  longDescription: "Vidyut Industrial Corporation offers a wide range of premium Earthing Clamps sourced from reliable manufacturers for secure electrical grounding connections. Designed to provide low-resistance bonding and strong mechanical grip, these clamps are suitable for industrial plants, substations, commercial buildings, telecom towers and lightning protection systems.",
  applications: ["Earthing rod connections", "Lightning protection systems", "Electrical substations", "Industrial grounding", "Solar power projects", "Telecommunication towers"],
  features: ["High conductivity", "Corrosion resistant finish", "Strong mechanical grip", "Easy installation", "Maintenance free", "Long service life"],
  advantages: ["Reliable electrical connection", "Low contact resistance", "Weather resistant", "High mechanical strength", "Quick installation", "Suitable for indoor & outdoor use"],
  specifications: {
    Material: "Brass / Copper / GI",
    Finish: "Natural / Hot Dip Galvanized",
    Type: "Rod to Cable / Strip to Cable",
    Standard: "IEC / IS Standards",
    Application: "Grounding Connections",
    ...commonSpec,
  },
  price: "On Request",
  image: Earthingclamps,
},

{
  slug: "gi-earthing-strip",
  name: "GI Earthing Strip",
  category: "earthing-equipments",
  shortDescription: "Premium quality hot dip galvanized iron strip for reliable grounding and electrical bonding applications.",
  longDescription: "Vidyut Industrial Corporation supplies high-quality GI Earthing Strips sourced from trusted manufacturers for dependable grounding applications. Hot dip galvanized for superior corrosion resistance, these strips are widely used in industrial facilities, power distribution systems, substations and commercial buildings, offering long-lasting performance in various environmental conditions.",  
   applications: ["Electrical substations", "Industrial plants", "Building earthing", "Solar projects", "Power distribution", "Transformer grounding"],
  features: ["Hot dip galvanized finish", "High mechanical strength", "Excellent corrosion resistance", "Uniform zinc coating", "Easy fabrication", "Long service life"],
  advantages: ["Reliable grounding", "Excellent durability", "Low maintenance", "Weather resistant", "Cost-effective solution", "High load capacity"],
  specifications: {
    Material: "Hot Dip Galvanized Iron",
    Width: "25 mm / 40 mm / 50 mm",
    Thickness: "3 mm / 5 mm / 6 mm",
    Finish: "Hot Dip Galvanized",
    Standard: "IS 2629 / IS 4759",
    ...commonSpec,
  },
  price: "On Request",
  image: Giearthingstrips,
},

{
  slug: "copper-earthing-electrode",
  name: "Copper Earthing Electrode",
  category: "earthing-equipments",
  shortDescription: "High conductivity copper earthing electrode designed for efficient fault current dissipation and long-lasting grounding performance.",
  longDescription: "Vidyut Industrial Corporation offers premium Copper Earthing Electrodes sourced from reliable manufacturers for efficient and reliable grounding systems. Known for their excellent electrical conductivity, corrosion resistance and long service life, these electrodes are suitable for industrial plants, substations, commercial projects, solar installations and utility applications.",
  applications: ["Industrial grounding", "Electrical substations", "Power plants", "Commercial buildings", "Solar energy systems", "Lightning protection"],
  features: ["High purity copper", "Superior conductivity", "Excellent corrosion resistance", "Heavy-duty construction", "Easy installation", "Long operational life"],
  advantages: ["Low earth resistance", "High fault current capacity", "Maintenance free", "Long service life", "Reliable performance", "Suitable for harsh environments"],
  specifications: {
    Material: "Pure Copper",
    Diameter: "17.2 mm / 20 mm / 25 mm",
    Length: "1 m / 2 m / 3 m",
    Conductivity: "99.9%",
    Standard: "IEC 62561-2",
    ...commonSpec,
  },
  price: "On Request",
  image: Copperearthingelectrode,
},

{
  slug: "copper-earthing-plate",
  name: "Copper Earthing Plate",
  category: "earthing-equipments",
  shortDescription: "High-quality copper earthing plate providing excellent conductivity and dependable grounding for electrical installations.",
  longDescription: "Vidyut Industrial Corporation supplies high-quality Copper Earthing Plates sourced from trusted manufacturers for effective grounding solutions. Manufactured from high-purity copper, these plates provide excellent conductivity, corrosion resistance and dependable fault current dissipation, making them suitable for industrial, commercial and power utility applications.",
  applications: ["Plate earthing systems", "Industrial plants", "Electrical substations", "Commercial buildings", "Power generation", "Solar installations"],
  features: ["High purity copper", "Excellent conductivity", "Corrosion resistant", "Heavy-duty construction", "Long service life", "Reliable performance"],
  advantages: ["Low earth resistance", "Excellent durability", "Maintenance free", "Superior conductivity", "Easy installation", "Long operational life"],
  specifications: {
    Material: "Pure Copper",
    Size: "600 x 600 mm",
    Thickness: "3 mm / 6 mm",
    Conductivity: "99.9%",
    Standard: "IS 3043",
    ...commonSpec,
  },
  price: "On Request",
  image: CopperEarthingPlate,
},

{
  slug: "earthing-equipment",
  name: "Earthing Equipment",
  category: "earthing-equipments",
  shortDescription: "Comprehensive range of earthing equipment designed to ensure safe, reliable and efficient electrical grounding systems.",
  longDescription: "Vidyut Industrial Corporation offers a comprehensive range of Earthing Equipment sourced from reliable manufacturers to meet diverse grounding requirements. Our product range includes electrodes, clamps, compounds, strips, cables and accessories designed to deliver safe, efficient and long-lasting grounding performance for industrial, commercial and utility installations.",
  applications: ["Electrical infrastructure", "Industrial facilities", "Commercial buildings", "Solar projects", "Power utilities", "Telecommunication networks"],
  features: ["Complete grounding solutions", "Premium quality materials", "High durability", "Corrosion resistant", "Easy installation", "Reliable performance"],
  advantages: ["Enhanced electrical safety", "Long service life", "Low maintenance", "High reliability", "Wide application range", "Custom solutions available"],
  specifications: {
    Material: "Copper / GI / Brass",
    Finish: "Natural / Galvanized",
    Type: "Complete Earthing Accessories",
    Standard: "IS / IEC Standards",
    Application: "Grounding Systems",
    ...commonSpec,
  },
  price: "On Request",
  image: EarthingEquipments,
},

{
  slug: "copper-earthing-cable",
  name: "Copper Earthing Cable",
  category: "earthing-equipments",
  shortDescription: "High-conductivity copper earthing cable engineered for efficient fault current transmission and dependable grounding systems.",
  longDescription: "Vidyut Industrial Corporation supplies premium Copper Earthing Cables sourced from trusted manufacturers for reliable grounding and bonding applications. Manufactured using high-conductivity copper, these cables ensure efficient fault current transmission, excellent flexibility and long-term durability, making them suitable for industrial, commercial and power distribution projects.", 
  applications: ["Grounding connections", "Electrical substations", "Industrial plants", "Solar projects", "Telecommunication systems", "Lightning protection systems"],
  features: ["High conductivity copper", "Flexible construction", "Excellent mechanical strength", "Corrosion resistant", "Easy installation", "Long service life"],
  advantages: ["Low electrical resistance", "Reliable grounding", "Excellent durability", "High current carrying capacity", "Maintenance free", "Suitable for all environments"],
  specifications: {
    Material: "Electrolytic Copper",
    Type: "Bare Copper Cable",
    Size: "16 sq.mm to 240 sq.mm",
    Conductivity: "99.9%",
    Standard: "IS 8130",
    ...commonSpec,
  },
  price: "On Request",
  image: CopperEarthingCable,
},

 
    ],
  },

     // category 2
  {

     slug: "electrical-insulators",
    name: "Electrical Insulators",
    short:
      "Porcelain and polymer insulators for LT/HT distribution, tested for electro-mechanical stress and pollution performance.",
    overview:
      "Vidyut supplies a full range of pin, disc, post and polymer insulators for distribution and transmission networks. All units are tested for dry & wet flashover, cantilever load and pollution class as per IEC 60383 to ensure reliable service in coastal, industrial and desert environments.",
    applications: [
      "LT & HT overhead lines",
      "Distribution transformers",
      "Substation bus-supports",
      "Railway electrification",
      "Renewable energy switchyards",
    ],
    advantages: [
      "High mechanical strength",
      "Excellent dielectric properties",
      "UV & pollution resistant",
      "Long term dimensional stability",
      "IS/IEC compliant",
    ],
    image: electricalinsulators,
    gallery: [catInsulators, catOverhead],
    products: [
     {
  slug: "high-tension-insulators",
  name: "High Tension  Insulators",
  category: "high-tension-insulators",
  shortDescription: "Premium high tension disc insulators designed for reliable insulation and mechanical support in overhead transmission lines.",
  longDescription: "Vidyut Industrial Corporation supplies premium High Tension Disc Insulators sourced from trusted manufacturers. These insulators provide excellent electrical insulation, high mechanical strength and dependable performance for overhead transmission lines operating under demanding environmental conditions. Available in various ratings and specifications to meet utility and industrial requirements.",
  applications: ["High voltage transmission lines", "Electrical substations", "Utility projects", "Power distribution networks", "Industrial power systems", "Infrastructure projects"],
  features: ["High dielectric strength", "Superior mechanical strength", "Weather resistant", "Corrosion resistant fittings", "Long service life", "Reliable insulation"],
  advantages: ["Excellent electrical performance", "Low maintenance", "High durability", "Suitable for harsh environments", "Reliable operation", "Long operational life"],
  specifications: {
    Material: "Porcelain / Toughened Glass",
    Type: "Disc Suspension",
    Voltage: "11 kV to 765 kV",
    Standard: "IEC 60383",
    Application: "High Voltage Transmission",
    ...commonSpec,
  },
  price: "On Request",
  image: hightensioninsulators,
},


      {
  slug: "disc-insulator",
  name: "Disc Insulator",
  category: "electrical-insulators",
  shortDescription: "Premium disc insulators designed for overhead transmission lines with excellent electrical and mechanical performance.",
  longDescription: "Vidyut Industrial Corporation offers premium Disc Insulators sourced from reliable manufacturers for overhead transmission and distribution lines. Designed to withstand mechanical loads and adverse weather conditions, these insulators provide dependable insulation and long-term operational reliability.",
  applications: ["Overhead transmission lines", "Distribution lines", "Utility projects", "Electrical substations", "High voltage networks", "Power infrastructure"],
  features: ["High mechanical strength", "Superior insulation", "Weather resistant", "Corrosion resistant fittings", "Long service life", "Reliable performance"],
  advantages: ["Excellent load capacity", "Reduced maintenance", "Reliable electrical insulation", "Long operational life", "Suitable for harsh environments", "High durability"],
  specifications: {
    Material: "Porcelain / Toughened Glass",
    Type: "Suspension Disc",
    Voltage: "As Required",
    Standard: "IEC 60383",
    Application: "Transmission Lines",
    ...commonSpec,
  },
  price: "On Request",
  image: discinsulator,
},

{
  slug: "power-electrical-insulators",
  name: "Power Electrical Insulators",
  category: "electrical-insulators",
  shortDescription: "High-quality power electrical insulators designed for reliable insulation and safe power transmission in electrical networks.",
  longDescription: "Vidyut Industrial Corporation supplies premium-quality Power Electrical Insulators sourced from trusted manufacturers. These insulators provide excellent electrical insulation, high mechanical strength and dependable performance in transmission and distribution systems. Available in various designs and specifications to meet industrial, utility and infrastructure requirements.",
  applications: ["Power transmission lines", "Distribution networks", "Electrical substations", "Utility projects", "Industrial plants", "Infrastructure projects"],
  features: ["High dielectric strength", "Weather resistant", "Excellent mechanical strength", "Long service life", "Reliable insulation", "Low maintenance"],
  advantages: ["Enhanced electrical safety", "Excellent durability", "Reliable performance", "Corrosion resistant", "Suitable for outdoor applications", "Cost-effective solution"],
  specifications: {
    Material: "Porcelain / Polymer",
    Voltage: "As Required",
    Finish: "Glazed",
    Standard: "IEC / IS Standards",
    Application: "Power Transmission & Distribution",
    ...commonSpec,
  },
  price: "On Request",
  image: Powerelectricalinsulators,
},

{
  slug: "composite-insulator",
  name: "Composite Insulator",
  category: "electrical-insulators",
  shortDescription: "Lightweight composite insulators offering excellent electrical insulation and superior environmental resistance.",
  longDescription: "Vidyut Industrial Corporation offers high-quality Composite Insulators sourced from reliable manufacturers. Manufactured using polymer housing and fiberglass core technology, these insulators provide excellent electrical performance, reduced weight and superior resistance to pollution, moisture and UV exposure.",
  applications: ["Transmission lines", "Distribution networks", "Railway electrification", "Substations", "Solar projects", "Industrial installations"],
  features: ["Lightweight construction", "High dielectric strength", "UV resistant", "Pollution resistant", "Excellent mechanical strength", "Long service life"],
  advantages: ["Easy installation", "Low maintenance", "Superior weather resistance", "Excellent electrical performance", "Long operational life", "High reliability"],
  specifications: {
    Material: "Silicone Rubber & FRP",
    Type: "Composite",
    Voltage: "As Required",
    Standard: "IEC 61109",
    Application: "Transmission & Distribution",
    ...commonSpec,
  },
  price: "On Request",
  image: CompositeInsulator,
},

{
  slug: "strain-insulator",
  name: "Strain Insulator",
  category: "electrical-insulators",
  shortDescription: "High-strength strain insulators designed to withstand mechanical tension in overhead power line applications.",
  longDescription: "Vidyut Industrial Corporation supplies premium Strain Insulators sourced from trusted manufacturers for overhead transmission and distribution systems. Designed to withstand high tensile loads while maintaining excellent electrical insulation, these insulators ensure dependable performance under demanding operating conditions.",
  applications: ["Transmission lines", "Distribution poles", "Dead-end structures", "Utility projects", "Industrial power systems", "Electrical infrastructure"],
  features: ["High tensile strength", "Excellent insulation", "Weather resistant", "Heavy-duty construction", "Reliable performance", "Long service life"],
  advantages: ["Handles high mechanical loads", "Low maintenance", "Excellent durability", "Reliable electrical safety", "Outdoor suitable", "Long operational life"],
  specifications: {
    Material: "Porcelain",
    Type: "Strain",
    Voltage: "As Required",
    Standard: "IEC / IS Standards",
    Application: "Overhead Power Lines",
    ...commonSpec,
  },
  price: "On Request",
  image: straininsulator,
},

{
  slug: "pin-insulator",
  name: "Pin Insulator",
  category: "electrical-insulators",
  shortDescription: "Durable pin insulators designed for medium voltage overhead distribution lines with reliable electrical insulation.",
  longDescription: "Vidyut Industrial Corporation offers premium Pin Insulators sourced from reliable manufacturers for overhead distribution systems. Designed for dependable insulation and mechanical stability, these insulators provide safe operation, long service life and reliable performance across various electrical installations.",
  applications: ["Distribution poles", "Overhead lines", "Utility networks", "Industrial distribution", "Rural electrification", "Power infrastructure"],
  features: ["High dielectric strength", "Robust construction", "Weather resistant", "Easy installation", "Long service life", "Reliable insulation"],
  advantages: ["Excellent electrical safety", "Low maintenance", "High durability", "Suitable for outdoor use", "Reliable performance", "Cost-effective solution"],
  specifications: {
    Material: "Porcelain",
    Type: "Pin Type",
    Voltage: "11 kV / 33 kV",
    Standard: "IEC / IS Standards",
    Application: "Distribution Lines",
    ...commonSpec,
  },
  price: "On Request",
  image: pininsulator,
},

{
  slug: "rubber-insulator",
  name: "Rubber Insulator",
  category: "electrical-insulators",
  shortDescription: "Premium rubber insulators providing excellent electrical insulation, flexibility and environmental resistance.",
  longDescription: "Vidyut Industrial Corporation supplies high-quality Rubber Insulators sourced from trusted manufacturers for electrical and industrial insulation applications. Designed to provide excellent dielectric performance, flexibility and durability, these insulators are suitable for demanding indoor and outdoor environments.",
  applications: ["Electrical equipment", "Industrial machinery", "Power systems", "Control panels", "Utility installations", "Electrical protection"],
  features: ["High insulation strength", "Flexible construction", "Weather resistant", "UV resistant", "Excellent durability", "Long service life"],
  advantages: ["Reliable insulation", "Excellent flexibility", "Low maintenance", "Superior durability", "Suitable for indoor & outdoor use", "Long operational life"],
  specifications: {
    Material: "High Grade Rubber",
    Type: "Electrical Insulator",
    Voltage: "As Required",
    Standard: "IEC / IS Standards",
    Application: "Electrical Insulation",
    ...commonSpec,
  },
  price: "On Request",
  image: rubberinsulator,
},


    ],
  },

  // category 3

  {
    slug: "cable-accessories",
    name: "Electrical Cable Accessories",
    short:
      "Heat-shrink and cold-shrink cable jointing kits, terminations, lugs and glands for LT and HT cables up to 33 kV.",
    overview:
      "A comprehensive line of cable jointing kits, indoor & outdoor terminations, tinned copper lugs and cable glands. Every kit is packed with all consumables required for a single joint — sealants, mastic tapes, tubes and installation instructions — so field crews can complete work quickly and reliably.",
    applications: [
      "LT & HT distribution cables",
      "Industrial power feeders",
      "Wind & solar plant collector systems",
      "Underground utility networks",
    ],
    advantages: [
      "Complete single-kit solution",
      "Reliable moisture sealing",
      "Wide voltage range",
      "Simple installation",
      "Long shelf life",
    ],
    image: eca,
    gallery: [catCableAcc, catCables],
    products: [
      {
  slug: "lt-control-cables",
  name: "LT Control Cables",
  category: "power-cables",
  shortDescription: "Premium low tension control cables designed for reliable signal transmission and power control applications.",
  longDescription: "Vidyut Industrial Corporation supplies premium LT Control Cables sourced from trusted manufacturers. Designed for control panels, automation systems and industrial electrical installations, these cables provide excellent electrical performance, flexibility and long service life. Available in various core configurations and sizes to meet diverse industrial requirements.",
  applications: ["Control panels", "Industrial automation", "Power plants", "Electrical equipment", "Machine wiring", "Process industries"],
  features: ["High conductivity conductors", "Flame retardant insulation", "Excellent flexibility", "Low signal loss", "Abrasion resistant", "Long service life"],
  advantages: ["Reliable signal transmission", "Easy installation", "Excellent durability", "Low maintenance", "High electrical safety", "Suitable for industrial applications"],
  specifications: {
    Conductor: "Copper",
    Insulation: "PVC / XLPE",
    Voltage: "1100 V",
    Core: "Multi Core",
    Standard: "IS 694 / IS 1554",
    ...commonSpec,
  },
  price: "On Request",
  image: ec1,
},

 {
  slug: "3-core-ht-power-cables-3-5-sq-mm",
  name: "3 Core HT Power Cables, 3.5 sq mm",
  category: "power-cables",
  shortDescription: "High tension 3 core power cables engineered for efficient power transmission and dependable electrical performance.",
  longDescription: "Vidyut Industrial Corporation offers premium 3 Core HT Power Cables sourced from reliable manufacturers. Designed for high voltage power transmission and distribution systems, these cables provide superior insulation, high current carrying capacity and long-term reliability for industrial and utility applications.",
  applications: ["Power transmission", "Electrical substations", "Industrial plants", "Infrastructure projects", "Power distribution", "Utility installations"],
  features: ["High dielectric strength", "Excellent current carrying capacity", "XLPE insulation", "Weather resistant", "High mechanical strength", "Long service life"],
  advantages: ["Reliable power transmission", "Excellent insulation", "Low maintenance", "Superior durability", "Suitable for harsh environments", "High operational efficiency"],
  specifications: {
    Conductor: "Copper / Aluminium",
    Size: "3.5 sq mm",
    Core: "3 Core",
    Voltage: "HT",
    Standard: "IS 7098",
    ...commonSpec,
  },
  price: "On Request",
  image: ec2,
},

{
  slug: "copper-flexible-cable",
  name: "Copper Flexible Cable",
  category: "power-cables",
  shortDescription: "High-quality copper flexible cables providing superior conductivity and flexibility for electrical installations.",
  longDescription: "Vidyut Industrial Corporation supplies premium Copper Flexible Cables sourced from trusted manufacturers. Manufactured using high-purity copper conductors, these cables offer excellent flexibility, superior conductivity and reliable performance for residential, commercial and industrial electrical applications.",
  applications: ["Electrical wiring", "Control panels", "Industrial machinery", "Power distribution", "Automation systems", "Commercial buildings"],
  features: ["High purity copper conductor", "Excellent flexibility", "Heat resistant insulation", "Easy installation", "Superior conductivity", "Long service life"],
  advantages: ["Reliable electrical performance", "Low power loss", "Easy handling", "Excellent durability", "High flexibility", "Maintenance free"],
  specifications: {
    Conductor: "Electrolytic Copper",
    Insulation: "PVC",
    Voltage: "1100 V",
    Type: "Flexible Cable",
    Standard: "IS 694",
    ...commonSpec,
  },
  price: "On Request",
  image: ec3,
},

{
  slug: "2-core-copper-electric-power-cables-2-5-sq-mm",
  name: "2 Core Copper Electric Power Cables, 2.5 sq mm",
  category: "power-cables",
  shortDescription: "Premium 2 core copper power cables designed for safe and efficient electrical power distribution.",
  longDescription: "Vidyut Industrial Corporation offers high-quality 2 Core Copper Electric Power Cables sourced from trusted manufacturers. These cables are widely used for residential, commercial and industrial power distribution, providing excellent conductivity, reliable insulation and long-lasting electrical performance.",
  applications: ["Residential wiring", "Commercial buildings", "Industrial installations", "Electrical equipment", "Power distribution", "Control systems"],
  features: ["High conductivity copper", "Durable PVC insulation", "Excellent flexibility", "Heat resistant", "Easy installation", "Long service life"],
  advantages: ["Reliable power supply", "Excellent electrical safety", "Low maintenance", "High durability", "Energy efficient", "Cost-effective solution"],
  specifications: {
    Conductor: "Copper",
    Size: "2.5 sq mm",
    Core: "2 Core",
    Voltage: "1100 V",
    Standard: "IS 694 / IS 1554",
    ...commonSpec,
  },
  price: "On Request",
  image: ec4,
},


    ],
  },

  // category 4

  {
    slug: "electrical-cables",
    name: "Electrical Cables",
    short:
      "XLPE and PVC insulated LT & HT power cables, control cables and instrumentation cables from reputed manufacturers.",
    overview:
      "Vidyut supplies XLPE and PVC insulated power, control and instrumentation cables sourced from ISI-marked manufacturers. Every consignment is verified for conductor resistance, insulation thickness and armour continuity to protect end users from sub-standard material.",
    applications: [
      "Industrial power distribution",
      "Building electrification",
      "Renewable plant wiring",
      "Control & signalling",
    ],
    advantages: [
      "ISI-marked stock",
      "Consistent copper / aluminium purity",
      "Ready inventory of common sizes",
      "Cut-to-length service",
    ],
    image: electricalcables,
    gallery: [catCables, catCableAcc],
    products: [
     {
  slug: "lt-control-cables",
  name: "LT Control Cables",
  category: "electrical-cables",
  shortDescription: "Premium LT control cables designed for reliable control, signaling and power distribution applications.",
  longDescription: "Vidyut Industrial Corporation supplies premium LT Control Cables sourced from trusted manufacturers. These cables are widely used in control panels, industrial automation systems and electrical installations, offering excellent electrical performance, flexibility and long service life.",
  applications: ["Control panels", "Industrial automation", "Power plants", "Electrical equipment", "Machine wiring", "Process industries"],
  features: ["High conductivity conductors", "Excellent flexibility", "Flame retardant insulation", "Low signal loss", "Abrasion resistant", "Long service life"],
  advantages: ["Reliable performance", "Easy installation", "Excellent durability", "Low maintenance", "High electrical safety", "Industrial grade quality"],
  specifications: {
    Conductor: "Copper",
    Insulation: "PVC / XLPE",
    Voltage: "1100 V",
    Core: "Multi Core",
    Standard: "IS 694 / IS 1554",
    ...commonSpec,
  },
  price: "On Request",
  image: lt,
},

 {
  slug: "ht-power-cables",
  name: "HT Power Cables",
  category: "electrical-cables",
  shortDescription: "High tension power cables designed for safe and efficient power transmission in industrial and utility applications.",
  longDescription: "Vidyut Industrial Corporation offers premium HT Power Cables sourced from trusted manufacturers. These cables are engineered for reliable high-voltage power transmission, providing superior insulation, excellent current carrying capacity and dependable long-term performance.",
  applications: ["Power transmission", "Electrical substations", "Industrial plants", "Power distribution", "Infrastructure projects", "Utility installations"],
  features: ["XLPE insulation", "High dielectric strength", "Excellent current carrying capacity", "Weather resistant", "Mechanical strength", "Long service life"],
  advantages: ["Reliable power transmission", "Excellent insulation", "High durability", "Low maintenance", "Energy efficient", "Long operational life"],
  specifications: {
    Conductor: "Copper / Aluminium",
    Insulation: "XLPE",
    Voltage: "HT",
    Core: "Single / Multi Core",
    Standard: "IS 7098",
    ...commonSpec,
  },
  price: "On Request",
  image: ht,
},

{
  slug: "copper-flexible-cables",
  name: "Copper Flexible Cables",
  category: "electrical-cables",
  shortDescription: "Flexible copper cables providing superior conductivity and dependable electrical performance for various installations.",
  longDescription: "Vidyut Industrial Corporation supplies premium Copper Flexible Cables sourced from trusted manufacturers. Manufactured using high-purity copper conductors, these cables provide excellent flexibility, conductivity and durability for residential, commercial and industrial electrical applications.",
  applications: ["Electrical wiring", "Control panels", "Industrial machinery", "Automation systems", "Commercial buildings", "Power distribution"],
  features: ["High purity copper", "Excellent flexibility", "Heat resistant insulation", "Superior conductivity", "Easy installation", "Long service life"],
  advantages: ["Reliable electrical performance", "Low power loss", "Easy handling", "Excellent durability", "High flexibility", "Maintenance free"],
  specifications: {
    Conductor: "Electrolytic Copper",
    Insulation: "PVC",
    Voltage: "1100 V",
    Type: "Flexible Cable",
    Standard: "IS 694",
    ...commonSpec,
  },
  price: "On Request",
  image: cf,
},


{
  slug: "pvc-insulated-power-cables",
  name: "PVC Insulated Power Cables",
  category: "electrical-cables",
  shortDescription: "PVC insulated power cables offering reliable electrical performance for residential, commercial and industrial applications.",
  longDescription: "Vidyut Industrial Corporation offers premium PVC Insulated Power Cables sourced from trusted manufacturers. Designed for safe and efficient power distribution, these cables provide excellent insulation, flexibility and long-lasting durability across a wide range of electrical installations.",
  applications: ["Residential wiring", "Commercial buildings", "Industrial plants", "Electrical equipment", "Control systems", "Power distribution"],
  features: ["Durable PVC insulation", "Excellent conductivity", "Heat resistant", "Easy installation", "Flexible construction", "Long service life"],
  advantages: ["Reliable power supply", "Excellent electrical safety", "High durability", "Low maintenance", "Cost-effective", "Energy efficient"],
  specifications: {
    Conductor: "Copper / Aluminium",
    Insulation: "PVC",
    Voltage: "1100 V",
    Core: "Single / Multi Core",
    Standard: "IS 694 / IS 1554",
    ...commonSpec,
  },
  price: "On Request",
  image: pvc,
},

{
  slug: "xlpe-insulated-power-cables",
  name: "XLPE Insulated Power Cables",
  category: "electrical-cables",
  shortDescription: "Premium XLPE insulated power cables designed for high-performance power transmission and distribution systems.",
  longDescription: "Vidyut Industrial Corporation supplies premium XLPE Insulated Power Cables sourced from trusted manufacturers. These cables are known for their superior thermal performance, high insulation strength and excellent durability, making them ideal for industrial, commercial and utility power applications.",
  applications: ["Industrial plants", "Electrical substations", "Power transmission", "Commercial buildings", "Infrastructure projects", "Utility networks"],
  features: ["XLPE insulation", "High thermal resistance", "Excellent dielectric strength", "Moisture resistant", "High current capacity", "Long service life"],
  advantages: ["Superior electrical performance", "Long operational life", "Low maintenance", "Excellent durability", "Reliable power transmission", "Suitable for harsh environments"],
  specifications: {
    Conductor: "Copper / Aluminium",
    Insulation: "XLPE",
    Voltage: "LT / HT",
    Core: "Single / Multi Core",
    Standard: "IS 7098",
    ...commonSpec,
  },
  price: "On Request",
  image: xlpe,
},

    ],
  },
  {

    // category 5

    slug: "overhead-line-equipments",
    name: "Overhead Line Equipments",
    short:
      "Cross arms, clamps, brackets and hardware fittings for LT and HT overhead lines and transformer structures.",
    overview:
      "A complete range of hot-dip galvanised structural and hardware components for LT and HT overhead lines — including cross arms, top brackets, DP structures, guy assemblies and stay fittings. Manufactured from tested MS sections and coated to withstand outdoor exposure.",
    applications: [
      "LT & HT overhead lines",
      "DP structures & transformer platforms",
      "Rural electrification networks",
      "Railway OHE structures",
    ],
    advantages: [
      "Uniform hot-dip galvanising",
      "Standardised drilling patterns",
      "High mechanical strength",
      "Interchangeable with utility standards",
    ],
    image: catOverhead,
    gallery: [catOverhead, catInsulators],
    products: [
     {
  slug: "channel-cross-arm",
  name: "Channel Cross Arm",
  category: "overhead-line-equipments",
  shortDescription: "Heavy-duty MS channel cross arms designed for supporting pin and disc insulators on overhead transmission and distribution lines.",
  longDescription: "Vidyut Industrial Corporation supplies premium Channel Cross Arms sourced from trusted manufacturers. Manufactured from high-quality mild steel channels with hot dip galvanized finish, these cross arms provide excellent mechanical strength and corrosion resistance for supporting overhead line insulators in LT and HT distribution networks. Available in various sizes and specifications to suit customer requirements.",
  applications: ["11 kV overhead lines", "33 kV distribution lines", "Utility poles", "Electrical substations", "Power distribution", "Industrial projects"],
  features: ["Hot dip galvanized finish", "High mechanical strength", "Corrosion resistant", "Precision fabricated", "Easy installation", "Long service life"],
  advantages: ["Excellent load carrying capacity", "Reliable pole support", "Weather resistant", "Low maintenance", "High durability", "Cost-effective solution"],
  specifications: {
    Material: "Mild Steel",
    Finish: "Hot Dip Galvanized",
    Type: "MS Channel Cross Arm",
    Standard: "IS / IEC Standards",
    Application: "Overhead Line Structures",
    ...commonSpec,
  },
  price: "On Request",
  image: crossarm,
},

{
  slug: "top-bracket-v-cross-arm",
  name: "Top Bracket / V-Cross Arm",
  category: "overhead-line-equipments",
  shortDescription: "Premium V-cross arms and top brackets for mounting overhead line insulators on LT and HT pole structures.",
  longDescription: "Vidyut Industrial Corporation offers premium Top Brackets and V-Cross Arms sourced from trusted manufacturers. These components are widely used for supporting top phase pin insulators and overhead line conductors in transmission and distribution systems. Designed for high mechanical strength and long-lasting outdoor performance.",
  applications: ["11 kV overhead lines", "33 kV overhead lines", "Distribution poles", "Transmission structures", "Electrical utilities", "Infrastructure projects"],
  features: ["Heavy-duty steel construction", "Hot dip galvanized finish", "High strength", "Corrosion resistant", "Precision engineered", "Long service life"],
  advantages: ["Excellent structural support", "Reliable installation", "Weather resistant", "Low maintenance", "High durability", "Suitable for outdoor applications"],
  specifications: {
    Material: "Galvanized Steel",
    Finish: "Hot Dip Galvanized",
    Type: "V Cross Arm",
    Standard: "IS / IEC Standards",
    Application: "Overhead Pole Structures",
    ...commonSpec,
  },
  price: "On Request",
  image: vcross,
},

{
  slug: "complete-stay-set",
  name: "Complete Stay Set",
  category: "overhead-line-equipments",
  shortDescription: "Complete stay set assemblies designed for providing stability and support to overhead electrical poles and structures.",
  longDescription: "Vidyut Industrial Corporation supplies premium Complete Stay Sets sourced from trusted manufacturers. Each set includes stay rod, anchor plate, turn buckle, stay wire, bow, thimble and stay insulator required for pole guying applications. These assemblies provide dependable support and stability for overhead transmission and distribution line structures.",
  applications: ["Pole guying", "Distribution poles", "Transmission structures", "Utility projects", "Electrical infrastructure", "Power distribution networks"],
  features: ["Complete assembly", "High tensile strength", "Hot dip galvanized components", "Corrosion resistant", "Easy installation", "Long service life"],
  advantages: ["Improves pole stability", "Reliable structural support", "Excellent durability", "Low maintenance", "Weather resistant", "Long operational life"],
  specifications: {
    Material: "Galvanized Steel",
    Finish: "Hot Dip Galvanized",
    Type: "Complete Stay Set",
    Standard: "IS 5613",
    Application: "Pole Guying System",
    ...commonSpec,
  },
  price: "On Request",
  image: setcross,
},


    ],
  },
  
  // category 6


  {
    slug: "u-clamps",
    name: "U Clamps",
    short:
      "Precision-formed galvanised U-clamps and U-bolts for cable, conduit and pipe fastening across industrial installations.",
    overview:
      "Galvanised U-clamps, U-bolts and pipe clamps formed on precision jigs for consistent radius and thread quality. Suitable for cable trays, conduit routing, HDPE piping and general industrial fastening.",
    applications: [
      "Cable & conduit routing",
      "HDPE / GI pipe fastening",
      "Bus-bar supports",
      "Structural clamping",
    ],
    advantages: [
      "Precision-formed radius",
      "Uniform thread quality",
      "Hot-dip galvanised",
      "Wide size range",
    ],
    image: uclamp,
    gallery: [catUclamps, catOverhead],
    products: [
      {
  slug: "u-clamps",
  name: "U Clamps",
  category: "overhead-line-equipments",
  shortDescription: "Heavy-duty U clamps designed for securely fastening overhead line hardware, poles and structural components.",
  longDescription: "Vidyut Industrial Corporation supplies premium U Clamps sourced from trusted manufacturers. Manufactured from high-quality galvanized steel, these clamps provide secure fastening and reliable mechanical support for overhead transmission and distribution line installations. Available in various sizes and specifications to suit utility and industrial applications.",
  applications: ["Overhead transmission lines", "Distribution poles", "Pole line hardware", "Electrical substations", "Industrial projects", "Power infrastructure"],
  features: ["High tensile strength", "Hot dip galvanized finish", "Corrosion resistant", "Precision threaded", "Easy installation", "Long service life"],
  advantages: ["Strong and secure fastening", "Weather resistant", "Excellent durability", "Low maintenance", "Reliable performance", "Suitable for outdoor applications"],
  specifications: {
    Material: "Galvanized Steel",
    Finish: "Hot Dip Galvanized",
    Type: "U Clamp",
    Standard: "IS / IEC Standards",
    Application: "Pole & Structure Fastening",
    ...commonSpec,
  },
  price: "On Request",
  image: uclamps,
},

{
  slug: "steel-clamps",
  name: "Steel Clamps",
  category: "overhead-line-equipments",
  shortDescription: "Premium galvanized steel clamps for reliable fastening and support in overhead electrical line installations.",
  longDescription: "Vidyut Industrial Corporation offers premium Steel Clamps sourced from trusted manufacturers. Designed for securing conductors, cross arms, brackets and overhead line accessories, these clamps provide high mechanical strength, corrosion resistance and dependable performance in demanding outdoor environments.",
  applications: ["Transmission lines", "Distribution networks", "Cross arm installation", "Pole line hardware", "Electrical utilities", "Industrial projects"],
  features: ["Heavy-duty steel construction", "Hot dip galvanized finish", "High mechanical strength", "Corrosion resistant", "Precision engineered", "Long service life"],
  advantages: ["Secure fastening", "Excellent load capacity", "Weather resistant", "Low maintenance", "Long operational life", "Reliable outdoor performance"],
  specifications: {
    Material: "Galvanized Steel",
    Finish: "Hot Dip Galvanized",
    Type: "Steel Clamp",
    Standard: "IS / IEC Standards",
    Application: "Overhead Line Hardware",
    ...commonSpec,
  },
  price: "On Request",
  image: steelclamps,
},

    ],
  },

  // categories 7

  {
    slug: "earthing-accessories",
    name: "Earthing Accessories",
    short:
      "Backfill compound, earth pits, chambers, bonds and clamps needed to complete a professional earthing installation.",
    overview:
      "Complete range of accessories to finish an earthing installation — from conductive backfill compound and earth chambers to bonds, clamps and earth-enhancing electrodes. Everything required alongside the primary electrode is stocked and ready for despatch.",
    applications: [
      "Substation earth pits",
      "Data centre earthing",
      "Solar plant earthing",
      "Industrial earthing grids",
    ],
    advantages: [
      "Single-source supply",
      "Reduces installation time",
      "Compatible with all electrodes",
      "Made to standard sizes",
    ],
    image: electricalaccessories,
    gallery: [catEarthingAcc, catEarthing],
    products: [
      {
        slug: "conductive-backfill",
        name: "Conductive Backfill Compound",
        category: "earthing-accessories",
        shortDescription:
          "Non-corrosive, ready-to-use conductive backfill compound to reduce earth resistance around electrodes.",
        longDescription:
          "A carbon-graphite based conductive compound designed to be poured around earthing electrodes to reduce contact resistance and stabilise earth performance across seasons. Non-corrosive to copper and steel. Custom sizes and specifications available according to customer requirements.",
        applications: ["Around chemical earthing pipes", "Rod & strip earthing", "High resistivity soils"],
        features: ["Carbon-graphite base", "Non-corrosive", "Ready to use", "Long shelf life"],
        advantages: ["Reduces earth resistance", "Maintains performance in dry seasons"],
        specifications: {
          Composition: "Graphite / Bentonite Blend",
          "Pack Size": "25 kg",
          Colour: "Black",
          ...commonSpec,
        },
        price: "On Request",
        image: catEarthingAcc,
      },
      {
        slug: "earth-pit-chamber",
        name: "Earth Pit Inspection Chamber",
        category: "earthing-accessories",
        shortDescription:
          "Polymer earth pit chamber with lockable lid for inspection and testing of earthing electrodes.",
        longDescription:
          "Impact-resistant polymer earth pit chamber providing safe access to the earthing terminal for periodic testing. Fitted with a lockable, load-bearing lid marked 'EARTH'. Custom sizes and specifications available according to customer requirements.",
        applications: ["All earthing installations", "Substations", "Industrial plants"],
        features: ["Impact-resistant polymer", "Lockable lid", "Marked 'EARTH'"],
        advantages: ["Safe inspection access", "Weather-resistant", "Easy installation"],
        specifications: {
          Material: "HDPE",
          "Load Class": "Light / Medium Duty",
          Dimensions: "300 x 300 / 450 x 450 mm",
          ...commonSpec,
        },
        price: "On Request",
        image: earthpit,
      },
      {
        slug: "gi-earth-bond",
        name: "GI Earth Bond Clamp",
        category: "earthing-accessories",
        shortDescription:
          "Galvanised earth bond clamp for connecting earthing strip to electrodes, structures and equipment.",
        longDescription:
          "GI earth bond clamp with tinned copper contact area, designed for reliable strip-to-rod and strip-to-structure connections. Custom sizes and specifications available according to customer requirements.",
        applications: ["Strip-to-rod connections", "Strip-to-structure bonding"],
        features: ["GI body", "Tinned copper contact", "Hex-head bolts"],
        advantages: ["Low contact resistance", "Corrosion resistant"],
        specifications: {
          Material: "GI + Tinned Copper",
          "Strip Size": "25 x 3 / 50 x 6 mm",
          ...commonSpec,
        },
        price: "On Request",
        image: gibondclamp,
      },
  
    ],
  },


  {
  slug: "poles",
  name: "Poles",
  short:
    "Reliable MS poles and cement poles for street lighting, power distribution and infrastructure projects.",
  overview:
    "Vidyut Industrial Corporation supplies a comprehensive range of MS poles and cement poles suitable for power distribution, street lighting, industrial facilities, residential developments and infrastructure projects. Our poles are sourced from trusted manufacturers and are available in various sizes and specifications to meet customer requirements.",
  applications: [
    "Street lighting projects",
    "Power distribution networks",
    "Industrial facilities",
    "Residential & commercial developments",
  ],
  advantages: [
    "Available in multiple heights",
    "Strong & durable construction",
    "Suitable for indoor & outdoor use",
    "Ready stock for quick delivery",
  ],
  image: poles,
  gallery: [msPoleImg, cementPoleImg],
  products: [
    {
      slug: "ms-poles",
      name: "MS Poles",
      category: "poles",
      shortDescription:
        "High-quality mild steel poles for street lighting, utility installations and electrical distribution applications.",
      longDescription:
        "MS poles are widely used for street lighting, power distribution, industrial premises and public infrastructure projects. Manufactured using quality mild steel with protective coatings for enhanced durability and corrosion resistance. Available in different heights and specifications to suit project requirements. Custom sizes and specifications available according to customer requirements.",
      applications: [
        "Street lighting",
        "Industrial premises",
        "Power distribution",
        "Infrastructure projects",
      ],
      features: [
        "High-strength mild steel",
        "Corrosion-resistant finish",
        "Available in multiple heights",
        "Heavy-duty construction",
      ],
      advantages: [
        "Long service life",
        "Easy installation",
        "Low maintenance",
        "Reliable performance",
      ],
      specifications: {
        Material: "Mild Steel",
        Finish: "Hot Dip Galvanized / Painted",
        Height: "3 m – 16 m",
        ...commonSpec,
      },
      price: "On Request",
      image: msPoleImg,
    },
    {
      slug: "cement-poles",
      name: "Cement Poles",
      category: "poles",
      shortDescription:
        "Precast reinforced cement poles designed for electrical distribution and outdoor utility applications.",
      longDescription:
        "Cement poles provide a strong, weather-resistant solution for electrical distribution lines, street lighting and utility infrastructure. Manufactured using reinforced concrete for high durability and long operational life. Available in various lengths and load capacities to meet different project requirements. Custom sizes and specifications available according to customer requirements.",
      applications: [
        "Electrical distribution",
        "Street lighting",
        "Rural electrification",
        "Utility infrastructure",
      ],
      features: [
        "Reinforced concrete construction",
        "Weather resistant",
        "High load-bearing capacity",
        "Long operational life",
      ],
      advantages: [
        "Excellent durability",
        "Corrosion-free structure",
        "Minimal maintenance",
        "Cost-effective solution",
      ],
      specifications: {
        Material: "Reinforced Cement Concrete (RCC)",
        Length: "7 m – 12 m",
        Finish: "Natural Concrete",
        ...commonSpec,
      },
      price: "On Request",
      image: cementPoleImg,
    },
  ],
},
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProduct(slug: string) {
  for (const cat of CATEGORIES) {
    const p = cat.products.find((p) => p.slug === slug);
    if (p) return { product: p, category: cat };
  }
  return undefined;
}

export function allProducts() {
  return CATEGORIES.flatMap((c) => c.products);
}
