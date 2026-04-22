import { useState } from "react";
import { motion } from "framer-motion";
import SocialLinks from "../components/SocialLinks";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent (demo only)");
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <section style={styles.section}>
            <h2 style={styles.title}>Contact Me</h2>

            <p style={styles.subtitle}>
                Got an idea, project, or opportunity? I’m open to collaborations,
                freelance work, and building impactful digital products.
            </p>

            <motion.form
                onSubmit={handleSubmit}
                style={styles.form}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <input
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    style={styles.input}
                />

                <input
                    name="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={handleChange}
                    style={styles.input}
                />

                <textarea
                    name="message"
                    placeholder="Your Message"
                    value={form.message}
                    onChange={handleChange}
                    style={{ ...styles.input, height: "120px" }}
                />

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={styles.button}
                >
                    Send Message
                </motion.button>
            </motion.form>

            <SocialLinks />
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

    subtitle: {
        marginBottom: "clamp(25px, 4vw, 45px)",
        fontSize: "clamp(15px, 4vw, 22px)",

    },
    title: {
        marginBottom: "clamp(15px, 4vw, 30px)",
        fontSize: "clamp(34px, 6vw, 56px)",
        fontWeight: "700",
    },

    form: {
        maxWidth: "500px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        padding: "25px",
        borderRadius: "16px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.1)",
    },

    input: {
        padding: "12px",
        borderRadius: "10px",
        border: "1px solid rgba(255,255,255,0.1)",
        background: "transparent",
        color: "inherit",
        outline: "none",
        fontSize: "clamp(15px, 4vw, 18px)",
    },

    button: {
        padding: "12px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
        color: "white",
        fontWeight: "600",
        fontSize: "clamp(16px, 4vw, 22px)",
    },

    socials: {
        marginTop: "25px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        opacity: 0.7,
    },
};
