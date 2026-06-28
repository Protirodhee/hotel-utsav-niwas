import {
  Home, MapPin, Shield, Leaf, Heart,
  Wifi, Wind, Tv, Coffee, ShowerHead, Baby,
  Phone, Car, Map, Utensils, Shirt, Square,
  Train, Plane, Landmark, ShoppingBag,
  Star, Check, Clock, Mail, ExternalLink,
  Instagram, Facebook,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Home, MapPin, Shield, Leaf, Heart,
  Wifi, Wind, Tv, Coffee, ShowerHead, Baby,
  Phone, Car, Map, Utensils, Shirt, Square,
  Train, Plane, Landmark, ShoppingBag,
  Star, Check, Clock, Mail, ExternalLink,
  Instagram, Facebook,
};

export function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Check;
}
