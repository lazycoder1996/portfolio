export default function ThemeToggle({ theme, setTheme }) {
  const toggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button onClick={toggle} style={styles.btn}>
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}

const styles = {
  btn: {
    padding: "6px 10px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "transparent",
    cursor: "pointer",
    color: "inherit",
  },
};
