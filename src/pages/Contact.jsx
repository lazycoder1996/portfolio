import Navbar from "../components/Navbar";
import Contact from "../components/Contact";

export default function ContactPage({ theme, setTheme }) {
    return (
        <>
            <Navbar theme={theme} setTheme={setTheme} />
            <Contact />
        </>
    );
}
