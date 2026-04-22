import Navbar from "../components/Navbar";
import About from "../components/About";

export default function AboutPage({ theme, setTheme }) {
    return (
        <>
            <Navbar theme={theme} setTheme={setTheme} />
            <About />
        </>
    );
}
