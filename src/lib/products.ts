import tacoClassique from "@/assets/p-taco-classique.jpg";
import tacoMexicano from "@/assets/p-taco-mexicano.jpg";
import tacoXXL from "@/assets/p-taco-xxl.jpg";
import burgerSmash from "@/assets/p-burger-smash.jpg";
import burgerRoyal from "@/assets/p-burger-royal.jpg";
import sandwichGrill from "@/assets/p-sandwich-grill.jpg";
import sandwichCrispy from "@/assets/p-sandwich-crispy.jpg";
import friesClassic from "@/assets/p-fries-classic.jpg";
import friesCheese from "@/assets/p-fries-cheese.jpg";
import drinkCola from "@/assets/p-drink-cola.jpg";
import drinkTea from "@/assets/p-drink-tea.jpg";
import comboTacos from "@/assets/p-combo-tacos.jpg";
import comboBurger from "@/assets/p-combo-burger.jpg";

export type Category = "Tacos" | "Burgers" | "Sandwichs" | "Frites" | "Boissons" | "Combos";

export interface Product {
  id: string;
  name: string;
  price: number; // FCFA
  category: Category;
  image: string;
  description: string;
  badge?: string;
}

export const CATEGORIES: Category[] = ["Tacos", "Burgers", "Sandwichs", "Frites", "Boissons", "Combos"];

export const PRODUCTS: Product[] = [
  { id: "t1", name: "Taco Classique", price: 2500, category: "Tacos", image: tacoClassique, description: "Bœuf, cheddar fondu, sauce maison" },
  { id: "t2", name: "Taco Mexicano", price: 3000, category: "Tacos", image: tacoMexicano, description: "Poulet épicé, jalapeños, guacamole" },
  { id: "t3", name: "Taco XXL Fire", price: 4000, category: "Tacos", image: tacoXXL, description: "Triple viande, sauce piquante" },
  { id: "b1", name: "Smash Burger", price: 3500, category: "Burgers", image: burgerSmash, description: "Double steak, cheddar, oignons caramélisés" },
  { id: "b2", name: "Cheese Royal", price: 4000, category: "Burgers", image: burgerRoyal, description: "Bacon, cheddar, sauce BBQ" },
  { id: "s1", name: "Chicken Grill", price: 3000, category: "Sandwichs", image: sandwichGrill, description: "Poulet grillé, salade, tomate" },
  { id: "s2", name: "Crispy Sandwich", price: 3200, category: "Sandwichs", image: sandwichCrispy, description: "Poulet croustillant, sauce ranch" },
  { id: "f1", name: "Frites Maison", price: 1500, category: "Frites", image: friesClassic, description: "Croustillantes, sel de mer" },
  { id: "f2", name: "Frites Cheddar", price: 2200, category: "Frites", image: friesCheese, description: "Frites nappées de cheddar fondu" },
  { id: "d1", name: "Coca-Cola 33cl", price: 1000, category: "Boissons", image: drinkCola, description: "Bien fraîche" },
  { id: "d2", name: "Iced Tea Pêche", price: 1200, category: "Boissons", image: drinkTea, description: "Pêche, glaçons" },
  { id: "c1", name: "Combo Tacos", price: 5500, category: "Combos", image: comboTacos, description: "Taco + Frites + Boisson", badge: "Promo -20%" },
  { id: "c2", name: "Combo Burger", price: 6000, category: "Combos", image: comboBurger, description: "Burger + Frites + Boisson" },
];

export const formatFCFA = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;
