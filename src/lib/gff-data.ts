import dragonfruit from "@/assets/produce-dragonfruit.jpg";
import kale from "@/assets/produce-kale.jpg";
import tomato from "@/assets/produce-tomato.jpg";
import cauliflower from "@/assets/produce-cauliflower.jpg";
import turmeric from "@/assets/produce-turmeric.jpg";
import heirloom from "@/assets/produce-heirloom.jpg";

export type Produce = {
  id: string;
  name: string;
  farm: string;
  location: string;
  distanceKm: number;
  unit: string;
  price: number;
  image: string;
  category: "Vegetables" | "Fruits" | "Spices" | "Grains";
  traceability: number;
  badge?: string;
};

export const produce: Produce[] = [
  { id: "p1", name: "Dragonfruit", farm: "Sivaganga Farms", location: "Sivaganga, TN", distanceKm: 4.2, unit: "kg", price: 180, image: dragonfruit, category: "Fruits", traceability: 98, badge: "Local Pick" },
  { id: "p2", name: "Tuscan Kale", farm: "Mountain View Greens", location: "Ooty, TN", distanceKm: 12, unit: "bunch", price: 65, image: kale, category: "Vegetables", traceability: 96 },
  { id: "p3", name: "Yellow Cherry Tomato", farm: "Urban Oasis Hydroponics", location: "Chennai, TN", distanceKm: 2, unit: "box", price: 120, image: tomato, category: "Vegetables", traceability: 99, badge: "Chef's Pick" },
  { id: "p4", name: "Cauliflower", farm: "Patel Organic Farms", location: "Coimbatore, TN", distanceKm: 18, unit: "pc", price: 45, image: cauliflower, category: "Vegetables", traceability: 92 },
  { id: "p5", name: "Premium Turmeric", farm: "Salem Organic Hub", location: "Salem, TN", distanceKm: 28, unit: "kg", price: 280, image: turmeric, category: "Spices", traceability: 97, badge: "Export Grade" },
  { id: "p6", name: "Heirloom Tomatoes", farm: "Periyakulam Estates", location: "Periyakulam, TN", distanceKm: 9, unit: "kg", price: 110, image: heirloom, category: "Vegetables", traceability: 95 },
  { id: "p7", name: "Baby Spinach", farm: "Highland Greens Co.", location: "Kodaikanal, TN", distanceKm: 33, unit: "bunch", price: 35, image: kale, category: "Vegetables", traceability: 94 },
  { id: "p8", name: "Vine Cherry Tomato", farm: "Sunrise Hydroponics", location: "Madurai, TN", distanceKm: 14, unit: "box", price: 95, image: tomato, category: "Vegetables", traceability: 96 },
];

export type Demand = {
  id: string;
  buyer: string;
  buyerType: "Restaurant" | "Retail" | "Processor";
  city: string;
  items: { name: string; qty: string }[];
  profit: "High" | "Medium" | "Low";
};

export const demands: Demand[] = [
  { id: "d1", buyer: "Lumina Fine Dining", buyerType: "Restaurant", city: "Mumbai, MH", items: [{ name: "Microgreens", qty: "5kg" }, { name: "Heirloom Tomato", qty: "20kg" }], profit: "High" },
  { id: "d2", buyer: "The Harvest Table", buyerType: "Restaurant", city: "Bengaluru, KA", items: [{ name: "Avocado", qty: "20kg" }], profit: "High" },
  { id: "d3", buyer: "GreenWay Organic", buyerType: "Retail", city: "Delhi, NCR", items: [{ name: "Potato", qty: "200kg" }, { name: "Carrot", qty: "80kg" }], profit: "Medium" },
  { id: "d4", buyer: "FreshMart Express", buyerType: "Retail", city: "Chennai, TN", items: [{ name: "Oyster Mushroom", qty: "15kg" }], profit: "High" },
  { id: "d5", buyer: "Spice Route Foods", buyerType: "Processor", city: "Erode, TN", items: [{ name: "Turmeric", qty: "2 tonnes" }], profit: "High" },
  { id: "d6", buyer: "Coastal Pickle Co.", buyerType: "Processor", city: "Kochi, KL", items: [{ name: "Green Mango", qty: "500kg" }], profit: "Medium" },
];

export const tickerPrices = [
  { crop: "Organic Wheat", price: "₹2,450/qtl", change: "+2.4%", up: true },
  { crop: "Basmati Rice", price: "₹8,900/qtl", change: "−0.8%", up: false },
  { crop: "Yellow Maize", price: "₹1,820/qtl", change: "+1.2%", up: true },
  { crop: "Red Onion", price: "₹3,100/qtl", change: "+4.5%", up: true },
  { crop: "Soybean", price: "₹4,650/qtl", change: "0.0%", up: true },
  { crop: "Turmeric", price: "₹14,200/qtl", change: "+3.1%", up: true },
  { crop: "Coffee Arabica", price: "₹38,700/qtl", change: "−1.4%", up: false },
  { crop: "Black Pepper", price: "₹62,300/qtl", change: "+2.8%", up: true },
];