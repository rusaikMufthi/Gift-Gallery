import {
  Award,
  Baby,
  BookOpen,
  Briefcase,
  Cake,
  CalendarHeart,
  ChefHat,
  Church,
  Coffee,
  Cpu,
  Dumbbell,
  Flower,
  Gamepad2,
  Gem,
  Ghost,
  Gift,
  GraduationCap,
  Heart,
  Home,
  Leaf,
  Moon,
  Music,
  PawPrint,
  PenTool,
  Plane,
  Shirt,
  Sparkles,
  Ticket,
  Timer,
  ToyBrick,
  TreePine,
  Trophy,
  User,
  Users,
  type LucideProps,
} from "lucide-react";

/**
 * Maps an icon name (stored on taxonomy records) to a Lucide icon component.
 * Keeping this centralised means our data stays serialisable (plain strings)
 * while the UI renders rich icons.
 */
const iconMap = {
  Award,
  Baby,
  BookOpen,
  Briefcase,
  Cake,
  CalendarHeart,
  ChefHat,
  Church,
  Coffee,
  Cpu,
  Dumbbell,
  Flower,
  Gamepad2,
  Gem,
  Ghost,
  Gift,
  GraduationCap,
  Heart,
  Home,
  Leaf,
  Moon,
  Music,
  PawPrint,
  PenTool,
  Plane,
  Shirt,
  Sparkles,
  Ticket,
  Timer,
  ToyBrick,
  TreePine,
  Trophy,
  User,
  Users,
} as const;

export type IconName = keyof typeof iconMap;

interface IconProps extends LucideProps {
  name: string;
}

export function Icon({ name, ...props }: IconProps) {
  const Component = iconMap[name as IconName] ?? Gift;
  return <Component {...props} />;
}
