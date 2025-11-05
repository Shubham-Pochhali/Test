import React from "react";

function Header() {
return ( <header style={styles.header}> <h1 style={styles.logo}>MyWebsite</h1> <nav style={styles.nav}> <a href="#home" style={styles.link}>Home</a> <a href="#about" style={styles.link}>About</a> <a href="#contact" style={styles.link}>Contact</a> </nav> </header>
);
}

const styles = {
header: {
display: "flex",
justifyContent: "space-between",
alignItems: "center",
backgroundColor: "#111",
color: "#fff",
padding: "10px 20px",
},
logo: {
fontSize: "1.5rem",
},
nav: {
display: "flex",
gap: "15px",
},
link: {
color: "#fff",
textDecoration: "none",
fontSize: "1rem",
},
};

export default Header;
