import Navbar from "../components/Navbar";
import Skills from "../components/Skills";

export default function SkillsPage({ theme, setTheme }) {
    return (
        <>
            <Navbar theme={theme} setTheme={setTheme} />
            <Skills />
        </>
    );
}
