import { useScroll } from "../../hook/useScroll.hook"
import { capitalize } from "../../utils/capitalize"


export function BtnNav ({section} : {section: string}) {
    const { scrollToSection } = useScroll()
    return (
        <button 
            aria-label={capitalize(section)}
            title={capitalize(section)}
            onClick={() => scrollToSection(section)} 
            className="hover:text-pink-400 transition-colors cursor-pointer"
        >{capitalize(section)}</button>
    )
}