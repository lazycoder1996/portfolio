import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";


export default function Navbar({ theme, setTheme }) {
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const closeMenu = () => setOpen(false);
    const location = useLocation();
    const icon = !open ? '☰' : 'X';

    const isActive = (path) => location.pathname === path;


    return (
        <nav style={styles.nav}>
            <h3 style={styles.logo}>Lazycoder 😎</h3>

            {/* Desktop Links */}
            {!isMobile && (
                <div style={styles.links}>
                    <Link to="/" style={isActive("/") ? styles.active : styles.link}>Home</Link>
                    <Link to="/about" style={isActive("/about") ? styles.active : styles.link}>About</Link>
                    <Link to="/skills" style={isActive("/skills") ? styles.active : styles.link}>Skills</Link>
                    <Link to="/projects" style={isActive("/projects") ? styles.active : styles.link}>Projects</Link>
                    <Link to="/contact" style={isActive("/contact") ? styles.active : styles.link}>Contact</Link>

                    {/* <ThemeToggle theme={theme} setTheme={setTheme} /> */}
                </div>
            )}

            {/* Mobile */}
            {isMobile && (
                <>
                    <button onClick={() => setOpen(!open)} style={styles.hamburger}>
                        {icon}
                    </button>

                    {open && (
                        <div style={styles.mobileMenu}>
                            <Link to="/" onClick={closeMenu}>Home</Link>
                            <Link to="/about" onClick={closeMenu}>About</Link>
                            <Link to="/skills" onClick={closeMenu}>Skills</Link>
                            <Link to="/projects" onClick={closeMenu}>Projects</Link>
                            <Link to="/contact" onClick={closeMenu}>Contact</Link>
                            {/* <ThemeToggle theme={theme} setTheme={setTheme} /> */}
                        </div>
                    )}
                </>
            )}
        </nav>
    );
}




const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        backdropFilter: "blur(18px)",
        background: "rgba(10, 15, 30, 0.4)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
    },

    logo: {
        fontWeight: "700",
    },

    links: {
        display: "flex",
        gap: "18px",
        alignItems: "center",
    },

    link: {
        color: "inherit",
        textDecoration: "none",
        opacity: 0.7,
        transition: "0.2s",
    },

    active: {
        color: "#a78bfa",
        textDecoration: "none",
        opacity: 1,
        textShadow: "0 0 10px rgba(167, 139, 250, 0.6)",
    },


    hamburger: {
        fontSize: "24px",
        background: "none",
        border: "none",
        color: "inherit",
        cursor: "pointer",
    },

    mobileMenu: {
        position: "absolute",
        top: "60px",
        minWidth: "200px",
        right: "10px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "15px",
        borderRadius: "12px",
        background: "rgba(255,255,255,1)",
        backdropFilter: "blur(10px)",
    },
};
