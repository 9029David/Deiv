export interface Project {
    title: string
    description: string
    tech: string[]
    gradient: string
    href: string
}

export const projects: Project[] = [
    {
      title: 'INK3D - Ecommerce + Magazine',
      description: 'Sistema de ecommerce + magazine, authentificación de terceros, carrito de compra con Mercado Pago, panel de administrador',
      tech: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Figma'],
      gradient: 'from-orange-400 via-pink-500 to-purple-600',
      href: 'https://www.youtube.com/watch?v=uDqoT_bqyEY'
    },
    {
      title: 'Ecommerce PM4',
      description: 'Sistema de ecommerce con componentes reutilizables, authentificación y carrito de compra.',
      tech: ['React', 'TypeScript', 'Tailwind', 'CSS', 'Next.js'],
      gradient: 'from-cyan-400 via-blue-500 to-purple-600',
      href: 'https://github.com/9029David/PM4-E-commerce'
    },
    {
      title: 'Gestion de turnos PM3',
      description: 'Sistema de gestion de turnos con authentificación, gestion de turnos y landing page.',
      tech: ['React', 'Vite', 'JavaScript', 'Formik'],
      gradient: 'from-yellow-400 via-orange-500 to-red-600',
      href: 'https://github.com/9029David/PM3-Gesti-nDeTurnos'
    },
  ];