export default function Background() {
    return (
        <div style={styles.wrapper}>
            <div style={styles.blob1} />
            <div style={styles.blob2} />
            <div style={styles.blob3} />
        </div>
    );
}

const styles = {
    wrapper: {
        position: "fixed",
        inset: 0,
        zIndex: -1,
        overflow: "hidden",
    },

    blob1: {
        position: "absolute",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, rgba(99,102,241,0.6), transparent)",
        filter: "blur(60px)",
        top: "10%",
        left: "10%",
        animation: "float 12s ease-in-out infinite",
    },

    blob2: {
        position: "absolute",
        width: "350px",
        height: "350px",
        background: "radial-gradient(circle, rgba(139,92,246,0.5), transparent)",
        filter: "blur(70px)",
        top: "60%",
        left: "70%",
        animation: "float 15s ease-in-out infinite",
    },

    blob3: {
        position: "absolute",
        width: "300px",
        height: "300px",
        background: "radial-gradient(circle, rgba(236,72,153,0.4), transparent)",
        filter: "blur(80px)",
        top: "40%",
        left: "40%",
        animation: "float 18s ease-in-out infinite",
    },
};
