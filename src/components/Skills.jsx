import { motion } from "framer-motion";

const skills = [
    {
        title: "🧠 Engineering Core",
        items: ["Python", "Dart", "Go"],
        highlight: true,
    },

    {
        title: "📱 Mobile Development",
        items: [
            "Flutter",
            "Animations",
            "Responsive UI",
            "App Architecture",
            // "State Management",
            // "App Lifecycle Handling",
        ],
        highlight: true,
    },

    {
        title: "🎨 Product & UI Design",
        items: ["Figma", "Canvas", "Prototyping",],
    },

    {
        title: "🌐 Backend & APIs",
        items: [
            "REST API",
            "GraphQL",
            "Gin (Go)",
            "Cloud Functions",
            "Event-driven Architecture",
        ],
    },

    {
        title: "🧩 Databases",
        items: ["PostgreSQL", "Firestore", "Sqflite"],
    },

    {
        title: "🔐 Security & Auth",
        items: [
            "Firebase Auth",
            "JWT",
            "E2EE",
            "Secure Storage",
            "X3DH Handshake",
            "Double Ratchet Protocol",
        ],
        highlight: true,
    },

    {
        title: "🚀 Deployment & Hosting",
        items: [
            "Netlify", "Github pages",
            "Firebase Hosting",
        ],
    },


    {
        title: "☁️ Cloud & Firebase",
        items: [
            "Firebase Messaging",
            "Firestore",
            "Firebase AI",
            "Google Cloud",
            "FCM (Push Notifications)",
        ],
    },

    {
        title: "🔔 Real-time Systems",
        items: [
            // "Real-time Messaging Systems",
            "WebSockets",
            "Event-driven Sync",
            "Device State Synchronization",
        ],
    },

    // {
    //     title: "📦 File & Media Systems",
    //     items: [
    //         "File Upload/Download Systems",
    //         "Media Handling Pipelines",
    //         "Duplicate File Resolution Logic",
    //     ],
    // },

    // {
    //     title: "🎙️ AI & Voice Interfaces",
    //     items: [
    //         "Speech-to-Text Systems",
    //         "Voice AI Integration Concepts",
    //         "Firebase AI",
    //     ],
    // },

    {
        title: "🤖 AI & Data",
        items: ["NumPy", "Pandas", "Scikit-learn", "PyTorch", "Keras", "TensorFlow"],
    },

    {
        title: "💳 Payments",
        items: ["Stripe SDK", "Paystack SDK"],
    },

    {
        title: "🔁 DevOps",
        items: ["Git", "GitHub", "GitHub Actions", "Codemagic"],
    },

    {
        title: "📦 App Distribution",
        items: [
            "Google Play Store",
            "Apple App Store",
            "Firebase Distribution",
        ],
    },
];

const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
};

export default function Skills() {
    return (
        <section style={styles.section}>

            {/* HEADER */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={styles.header}
            >
                <h1 style={styles.title}>Skills & Expertise</h1>
                <p style={styles.subtitle}>
                    Building scalable systems, beautiful interfaces, and intelligent solutions.
                </p>
            </motion.div>

            {/* GRID */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                style={styles.grid}
            >
                {skills.map((group, index) => (
                    <motion.div
                        key={index}
                        variants={item}
                        style={{
                            ...styles.card,
                            ...(group.highlight ? styles.highlightCard : {}),
                        }}
                        whileHover={{
                            scale: 1.05,
                            rotateX: 5,
                            rotateY: -5,
                        }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <h3 style={styles.cardTitle}>{group.title}</h3>

                        <div style={styles.tags}>
                            {group.items.map((skill, i) => (
                                <motion.span
                                    key={i}
                                    style={styles.tag}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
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
        marginBottom: "60px",
    },

    title: {
        fontSize: "clamp(34px, 6vw, 56px)",
        fontWeight: "700",
    },

    subtitle: {
        opacity: 0.7,
        marginTop: "10px",
        // maxWidth: "500px",
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "22px",
    },

    card: {
        padding: "25px",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.1)",
        transition: "0.3s",
        width: "auto",
        cursor: "pointer",
    },

    highlightCard: {
        background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))",
        border: "1px solid rgba(99,102,241,0.3)",
        boxShadow: "0 0 30px rgba(99,102,241,0.2)",
    },

    cardTitle: {
        marginBottom: "15px",
        fontSize: "18px",
        fontWeight: "600",
    },

    tags: {
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
    },

    tag: {
        padding: "6px 10px",
        borderRadius: "8px",
        fontSize: "12px",
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.1)",
        transition: "0.2s",
    },
    expanded: {
        marginTop: "15px",
        opacity: 0.7,
    },

    skillRow: {
        marginBottom: "10px",
    },

    bar: {
        height: "6px",
        background: "rgba(255,255,255,0.1)",
        borderRadius: "6px",
        overflow: "hidden",
    },

    fill: {
        height: "100%",
        background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
    },

};
