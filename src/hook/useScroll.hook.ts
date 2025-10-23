import { useEffect, useState } from "react";

export function useScroll () {
    const [ , setScrollY] = useState(0);
    // const [activeSection, setActiveSection] = useState('hero');
    
    useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    return { scrollToSection }
}