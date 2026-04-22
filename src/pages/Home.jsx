import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

export default function Home({ theme, setTheme }) {
  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
    </>
  );
}
