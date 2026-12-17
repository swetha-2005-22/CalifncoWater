
import type { ImageSourcePropType } from "react-native";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  dealerPrice: number;
  description: string;
  image: ImageSourcePropType;
};

// Product images in the same order as productData below.
const productImages: ImageSourcePropType[] = [
  // 12 Purifiers
  require("../../assets/products/purifier_01.jpg"),
  require("../../assets/products/purifier_02.jpg"),
  require("../../assets/products/purifier_03.jpg"),
  require("../../assets/products/purifier_04.jpg"),
  require("../../assets/products/purifier_05.jpg"),
  require("../../assets/products/purifier_06.jpg"),
  require("../../assets/products/purifier_07.jpg"),
  require("../../assets/products/purifier_08.jpg"),
  require("../../assets/products/purifier_09.jpg"),
  require("../../assets/products/purifier_10.jpg"),
  require("../../assets/products/purifier_11.jpg"),
  require("../../assets/products/purifier_12.jpg"),

  // 8 Dispensers
  require("../../assets/products/dispenser_01.jpg"),
  require("../../assets/products/dispenser_02.jpg"),
  require("../../assets/products/dispenser_03.jpg"),
  require("../../assets/products/dispenser_04.jpg"),
  require("../../assets/products/dispenser_05.jpg"),
  require("../../assets/products/dispenser_06.jpg"),
  require("../../assets/products/dispenser_07.jpg"),
  require("../../assets/products/dispenser_08.jpg"),

  // 10 Pumps
  require("../../assets/products/pump_01.jpg"),
  require("../../assets/products/pump_02.jpg"),
  require("../../assets/products/pump_03.jpg"),
  require("../../assets/products/pump_04.jpg"),
  require("../../assets/products/pump_05.jpg"),
  require("../../assets/products/pump_06.jpg"),
  require("../../assets/products/pump_07.jpg"),
  require("../../assets/products/pump_08.jpg"),
  require("../../assets/products/pump_09.jpg"),
  require("../../assets/products/pump_10.jpg"),

  // 12 Filters
  require("../../assets/products/filter_01.jpg"),
  require("../../assets/products/filter_02.jpg"),
  require("../../assets/products/filter_03.jpg"),
  require("../../assets/products/filter_04.jpg"),
  require("../../assets/products/filter_05.jpg"),
  require("../../assets/products/filter_06.jpg"),
  require("../../assets/products/filter_07.jpg"),
  require("../../assets/products/filter_08.jpg"),
  require("../../assets/products/filter_09.jpg"),
  require("../../assets/products/filter_10.jpg"),
  require("../../assets/products/filter_11.jpg"),
  require("../../assets/products/filter_12.jpg"),

  // 8 Spare parts
  require("../../assets/products/spare_01.jpg"),
  require("../../assets/products/spare_02.jpg"),
  require("../../assets/products/spare_03.jpg"),
  require("../../assets/products/spare_04.jpg"),
  require("../../assets/products/spare_05.jpg"),
  require("../../assets/products/spare_06.jpg"),
  require("../../assets/products/spare_07.jpg"),
  require("../../assets/products/spare_08.jpg"),
];

const productData: [string, string, number, string][] = [
  // Water purifiers
  ["RO Water Purifier 7L", "Purifiers", 8999, "7-stage RO purification"],
  ["UV Water Purifier", "Purifiers", 6999, "UV water purification"],
  ["UF Water Purifier", "Purifiers", 5499, "UF membrane filtration"],
  ["RO + UV Purifier", "Purifiers", 10999, "RO and UV technology"],
  ["RO + UV + UF Purifier", "Purifiers", 12999, "Multi-stage purification"],
  ["Copper RO Purifier", "Purifiers", 14999, "Copper-enriched water"],
  ["Alkaline Water Purifier", "Purifiers", 15999, "Alkaline water technology"],
  ["Wall Mount RO Purifier", "Purifiers", 7999, "Compact wall-mounted design"],
  ["Stainless Steel Purifier", "Purifiers", 11999, "Premium steel storage"],
  ["Commercial RO Purifier", "Purifiers", 24999, "Commercial water treatment"],
  ["Tabletop Water Purifier", "Purifiers", 6499, "Compact tabletop design"],
  ["Hot and Cold RO Purifier", "Purifiers", 18999, "Hot and cold water options"],

  // Water dispensers
  ["Hot and Cold Dispenser", "Dispensers", 5499, "Hot and cold water"],
  ["Bottom Load Dispenser", "Dispensers", 8999, "Easy bottom bottle loading"],
  ["Tabletop Water Dispenser", "Dispensers", 2999, "Compact tabletop dispenser"],
  ["Floor Standing Dispenser", "Dispensers", 6999, "Floor standing design"],
  ["Stainless Steel Dispenser", "Dispensers", 7999, "Stainless steel body"],
  ["Electric Water Dispenser", "Dispensers", 3999, "Electric water dispensing"],
  ["Manual Water Dispenser", "Dispensers", 999, "Manual bottle dispenser"],
  ["Commercial Water Dispenser", "Dispensers", 11999, "High-capacity dispensing"],

  // Pumps
  ["RO Booster Pump 75 GPD", "Pumps", 1299, "75 GPD booster pump"],
  ["RO Booster Pump 100 GPD", "Pumps", 1599, "100 GPD booster pump"],
  ["RO Booster Pump 150 GPD", "Pumps", 2199, "150 GPD booster pump"],
  ["RO Booster Pump 200 GPD", "Pumps", 2899, "200 GPD booster pump"],
  ["RO High Pressure Pump", "Pumps", 3499, "High pressure water pump"],
  ["RO Low Pressure Pump", "Pumps", 1899, "Low pressure water pump"],
  ["Domestic RO Pump", "Pumps", 2499, "Domestic purifier pump"],
  ["Commercial RO Pump", "Pumps", 5999, "Commercial purifier pump"],
  ["RO Pump Adapter", "Pumps", 499, "Pump power adapter"],
  ["RO Pump Repair Kit", "Pumps", 799, "Pump maintenance kit"],

  // Filters
  ["Sediment Filter 10 Inch", "Filters", 199, "Sediment filtration"],
  ["Carbon Filter 10 Inch", "Filters", 299, "Activated carbon filtration"],
  ["PP Spun Filter", "Filters", 149, "PP spun filter cartridge"],
  ["Inline Sediment Filter", "Filters", 249, "Inline sediment filtration"],
  ["Inline Carbon Filter", "Filters", 349, "Inline carbon filtration"],
  ["RO Membrane 75 GPD", "Filters", 899, "75 GPD RO membrane"],
  ["RO Membrane 100 GPD", "Filters", 1199, "100 GPD RO membrane"],
  ["UF Membrane Filter", "Filters", 599, "UF membrane cartridge"],
  ["UV Filter Assembly", "Filters", 799, "UV filtration assembly"],
  ["Alkaline Filter", "Filters", 699, "Alkaline mineral cartridge"],
  ["Mineral Cartridge", "Filters", 499, "Mineral enhancement cartridge"],
  ["Post Carbon Filter", "Filters", 399, "Post-carbon polishing filter"],

  // Spare parts
  ["RO Solenoid Valve", "Spares", 299, "Automatic control valve"],
  ["RO Flow Restrictor", "Spares", 149, "Water flow control"],
  ["RO Float Valve", "Spares", 199, "Tank float valve"],
  ["RO Faucet Tap", "Spares", 249, "Purifier dispensing tap"],
  ["RO Storage Tank 8L", "Spares", 1499, "Water storage tank"],
  ["RO Pipe Set", "Spares", 199, "Purifier tubing set"],
  ["RO SMPS Power Supply", "Spares", 599, "Power supply unit"],
  ["RO Housing Spanner", "Spares", 149, "Filter housing tool"],
];

export const products: Product[] = productData.map(
  ([name, category, price, description], index) => ({
    id: `CAL${String(index + 1).padStart(3, "0")}`,
    name,
    category,
    price,
    dealerPrice: Math.round(price * 0.78),
    description,
    image: productImages[index],
  })
);

export const categories = [
  "All",
  "Purifiers",
  "Dispensers",
  "Pumps",
  "Filters",
  "Spares",
];
