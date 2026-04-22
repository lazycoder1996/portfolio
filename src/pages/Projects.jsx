import Navbar from "../components/Navbar";
import Projects from "../components/Projects";

export default function ProjectsPage({ theme, setTheme }) {
    return (
        <>
            <Navbar theme={theme} setTheme={setTheme} />
            <Projects />
        </>
    );
}
