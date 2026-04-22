import { motion } from "framer-motion";

export default function About() {
    return (
        <section style={styles.section}>
            <h2 style={styles.title}>About Me</h2>

            <motion.div
                style={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <p style={styles.text}>
                    I am a passionate software developer focused on building modern,
                    scalable applications using Flutter and React. I enjoy turning ideas
                    into real-world digital products that solve problems.
                </p>

                <p style={styles.text}>
                    My interests include mobile development, AI systems, and building
                    clean user experiences with strong performance and design thinking.
                </p>

                <div style={styles.highlights}>
                    <span>🚀 Builder mindset</span>
                    <span>🧠 System thinker</span>
                    <span>📱 Mobile + Web dev</span>
                    <span>🤖 AI curious</span>
                </div>
            </motion.div>
        </section>
    );
}

const styles = {
    section: {
        padding: "80px 20px",
        textAlign: "center",
    },

    title: {
        fontSize: "28px",
        marginBottom: "30px",
    },

    card: {
        maxWidth: "800px",
        margin: "0 auto",
        padding: "25px",
        borderRadius: "16px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.1)",
        textAlign: "left",
    },

    text: {
        lineHeight: "1.6",
        marginBottom: "15px",
        opacity: 0.85,
    },

    highlights: {
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        marginTop: "20px",
        opacity: 0.9,
    },
};
