import {
  Baby, Bike, Briefcase, Building2, CarFront, ConciergeBell, Gamepad2, Handshake, Plus, ShoppingBasket,
  Shirt, Smartphone, Sofa, Sparkles, Sprout, Tv, Wrench, type LucideIcon,
} from "lucide-react";
import type { CategoryIcon as Name } from "@/data/categories";

// One line-icon set (Lucide, ISC licence), one icon per category, one stroke weight everywhere.
const icons: Record<Name, LucideIcon> = {
  baby: Baby, sparkles: Sparkles, shirt: Shirt, basket: ShoppingBasket, tv: Tv, sofa: Sofa,
  briefcase: Briefcase, bike: Bike, wrench: Wrench, gamepad: Gamepad2, smartphone: Smartphone,
  sprout: Sprout, bell: ConciergeBell, car: CarFront, handshake: Handshake, building: Building2, plus: Plus,
};

export function CategoryIcon({ name, className = "size-6" }: { name: Name; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden className={className} strokeWidth={1.6} />;
}
