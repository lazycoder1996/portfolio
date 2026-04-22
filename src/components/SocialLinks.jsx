import { color, motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function SocialLinks() {
    return (
        <div style={styles.container}>
            <motion.a href="https://github.com/lazycoder1996" target="_blank" rel="noreferrer"
                style={styles.icon} whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.95 }}>
                <FaGithub />
            </motion.a>

            <motion.a href="https://linkedin.com/in/muhammad-mujtaba-appiah-91b4ba115/"
                target="_blank" rel="noreferrer" style={styles.icon}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
            >
                <FaLinkedin />
            </motion.a>

            <motion.a href="mailto:mujappiah@gmail..com" style={styles.icon} whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.95 }}>
                <FaEnvelope />
            </motion.a>

            <motion.a
                href="https://wa.me/233501655962"
                target="_blank"
                rel="noreferrer" style={styles.icon}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}

            >
                <FaWhatsapp />
            </motion.a>
        </div>
    );
}

const styles = {
    // dock: {
    //     position: "fixed",
    //     left: "20px",
    //     bottom: "10%",
    //     transform: "translateY(-50%)",
    //     display: "flex",
    //     flexDirection: "row",
    //     gap: "18px",
    //     padding: "12px",
    //     borderRadius: "16px",
    //     background: "rgba(255,255,255,0.05)",
    //     backdropFilter: "blur(16px)",
    //     border: "1px solid rgba(255,255,255,0.1)",
    //     zIndex: 999,
    // },


    icon: {
        color: "#ffffff",        // ✅ THIS is the key fix
        opacity: 0.8,
        transition: "0.3s",
        textDecoration: "none",
        fontSize: "clamp(25px, 4vw, 30px)",
    },

    container: {
        display: "flex",
        gap: "30px",
        justifyContent: "center",
        marginTop: "clamp(20px, 4vw, 40px)",
        fontSize: "clamp(20px, 4vw, 40px)",
    },
};
