import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section style={styles.hero}>
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="neon"
                style={styles.title}
            >
                Mujtaba Appiah
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={styles.subtitle}
            >
                Flutter Developer • AI Builder • System Thinker
            </motion.p>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={styles.button}
            >
                Explore My Work
            </motion.button>
        </section>
    );
}

const styles = {
    hero: {
        height: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        gap: "15px",
        padding: "0 20px",
    },

    title: {
        fontSize: "clamp(32px, 6vw, 60px)",
        fontWeight: "800",
    },

    subtitle: {
        opacity: 0.7,
        fontSize: "18px",
    },

    button: {
        marginTop: "10px",
        padding: "12px 22px",
        borderRadius: "12px",
        border: "none",
        cursor: "pointer",
        background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
        color: "white",
        fontWeight: "600",
        boxShadow: "0 0 20px rgba(99,102,241,0.4)",
    },
};
