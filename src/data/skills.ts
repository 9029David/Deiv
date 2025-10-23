import { Palette, Layers, Zap, Eye, type LucideIcon } from "lucide-react";

export interface Skill {
    icon: LucideIcon
    title: string
    description: string
    color: string
}

export const skills: Skill[] = [
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Diseño centrado en el usuario con interfaces intuitivas y estéticamente impactantes',
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: Layers,
      title: 'Component Architecture',
      description: 'Arquitectura de componentes escalable, mantenible y reutilizable',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimización de rendimiento, lazy loading y mejores prácticas web',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Eye,
      title: 'Accessibility',
      description: 'Interfaces accesibles siguiendo estándares WCAG y mejores prácticas',
      color: 'from-purple-500 to-indigo-600'
    }
  ];