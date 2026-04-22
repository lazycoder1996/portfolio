import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
    // {
    //     id: 1,
    //     featured: true,
    //     title: "Real-Time Chat System",
    //     description:
    //         "WhatsApp-style messaging system with real-time updates, delivery status, and multi-device sync.",
    //     stack: ["Flutter", "Firebase", "FCM", "Firestore", "GetX"],
    //     features: [
    //         "Real-time messaging engine",
    //         "Delivery & read receipts",
    //         "Multi-device synchronization",
    //         "Push notifications (FCM)",
    //     ],
    //     github: "#",
    //     demo: "#",
    // },
    // {
    //     id: 2,
    //     title: "End-to-End Encrypted Messaging",
    //     description:
    //         "Secure messaging system implementing modern cryptographic protocols.",
    //     stack: ["Dart", "E2EE", "X3DH", "Double Ratchet"],
    //     features: [
    //         "Private key never leaves device",
    //         "X3DH key exchange",
    //         "Double Ratchet encryption",
    //         "Secure local storage",
    //     ],
    //     github: "#",
    //     demo: "#",
    // },
    // {
    //     id: 3,
    //     title: "AI Voice Interface System",
    //     description:
    //         "Voice-driven interface using speech-to-text and AI response systems.",
    //     stack: ["Flutter", "AI APIs", "Speech-to-Text"],
    //     features: [
    //         "Voice input processing",
    //         "AI response pipeline",
    //         "Natural interaction flow",
    //     ],
    //     github: "#",
    //     demo: "#",
    // },
];

export default function Projects() {
    const [active, setActive] = useState(null);

    const featured = projects.find((p) => p.featured);
    const others = projects.filter((p) => !p.featured);

    return (
        <section style={styles.section}>

            {/* HEADER */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={styles.header}
            >
                <h1 style={styles.title}>Projects</h1>
                <p style={styles.subtitle}>
                    Systems I’ve built — focused on real-world engineering.
                </p>
            </motion.div>

            {/* FEATURED PROJECT */}
            {featured && (
                <motion.div
                    style={styles.featured}
                    whileHover={{ scale: 1.01 }}
                >
                    <h2 style={styles.featuredTitle}>🔥 Featured Project</h2>
                    <h3>{featured.title}</h3>
                    <p>{featured.description}</p>

                    <div style={styles.stack}>
                        {featured.stack.map((s, i) => (
                            <span key={i} style={styles.badge}>{s}</span>
                        ))}
                    </div>

                    <div style={styles.actions}>
                        <a href={featured.github} style={styles.link}>GitHub</a>
                        <a href={featured.demo} style={styles.link}>Live Demo</a>
                    </div>
                </motion.div>
            )}

            {/* PROJECT GRID */}
            <div style={styles.grid}>
                {others.map((project) => (
                    <motion.div
                        key={project.id}
                        style={styles.card}
                        whileHover={{ y: -8, scale: 1.02 }}
                        onClick={() =>
                            setActive(active === project.id ? null : project.id)
                        }
                    >
                        <h3>{project.title}</h3>
                        <p style={styles.desc}>{project.description}</p>

                        <div style={styles.stack}>
                            {project.stack.map((s, i) => (
                                <span key={i} style={styles.badge}>{s}</span>
                            ))}
                        </div>

                        <p style={styles.viewMore}>Click to view details →</p>
                    </motion.div>
                ))}
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {active && (
                    <motion.div
                        style={styles.modalOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActive(null)}
                    >
                        <motion.div
                            style={styles.modal}
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {projects
                                .filter((p) => p.id === active)
                                .map((p) => (
                                    <div key={p.id}>
                                        <h2>{p.title}</h2>
                                        <p>{p.description}</p>

                                        <h4>Key Features</h4>
                                        <ul>
                                            {p.features.map((f, i) => (
                                                <li key={i}>• {f}</li>
                                            ))}
                                        </ul>

                                        <div style={styles.actions}>
                                            <a href={p.github} style={styles.link}>GitHub</a>
                                            <a href={p.demo} style={styles.link}>Live Demo</a>
                                        </div>
                                    </div>
                                ))}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </section>
    );
}
const styles = {
    section: {
        padding: "clamp(20px, 4vw, 60px) 20px",
        // minWidth: "1200px",
        maxWidth: "100%",
        margin: "0 auto",
    },

    header: {
        marginBottom: "40px",
    },

    title: {
        fontSize: "clamp(34px, 6vw, 56px)",
        fontWeight: "700",
    },

    subtitle: {
        opacity: 0.7,
        marginTop: "10px",
    },

    featured: {
        padding: "25px",
        borderRadius: "18px",
        background: "rgba(99,102,241,0.12)",
        border: "1px solid rgba(99,102,241,0.3)",
        marginBottom: "30px",
    },

    featuredTitle: {
        marginBottom: "10px",
    },

    grid: {
        display: "grid",
        gap: "20px",
    },

    card: {
        padding: "20px",
        borderRadius: "16px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        cursor: "pointer",
    },

    desc: {
        opacity: 0.7,
        marginTop: "8px",
    },

    stack: {
        display: "flex",
        flexWrap: "wrap",
        gap: "6px",
        marginTop: "10px",
    },

    badge: {
        fontSize: "12px",
        padding: "4px 8px",
        borderRadius: "6px",
        background: "rgba(255,255,255,0.08)",
    },

    viewMore: {
        marginTop: "10px",
        fontSize: "12px",
        opacity: 0.6,
    },

    actions: {
        marginTop: "15px",
        display: "flex",
        gap: "10px",
    },

    link: {
        padding: "6px 10px",
        borderRadius: "6px",
        background: "#6366f1",
        color: "white",
        textDecoration: "none",
        fontSize: "12px",
    },

    modalOverlay: {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },

    modal: {
        width: "90%",
        maxWidth: "500px",
        padding: "25px",
        borderRadius: "16px",
        background: "#111",
        border: "1px solid rgba(255,255,255,0.1)",
    },
};
