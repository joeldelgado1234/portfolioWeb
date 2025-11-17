function App() {
  return (
    <>
      <header style={styles.header}>
        <h1 style={styles.logo}>Mi Sitio Web</h1>

        <nav style={styles.nav}>
          <a style={styles.link} href="#">Inicio</a>
          <a style={styles.link} href="#">Servicios</a>
          <a style={styles.link} href="#">Contacto</a>
        </nav>
      </header>

      <main style={styles.main}>
        <h2>Bienvenido 🙌</h2>
        <p>Este es un ejemplo de un header sencillo en React.</p>
      </main>
    </>
  );
}

// Estilos en objeto JS
const styles = {
  header: {
    background: "#1e88e5",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#fff",
  },
  logo: {
    margin: 0
  },
  nav: {
    display: "flex",
    gap: "20px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
  },
  main: {
    padding: "20px",
  }
};

export default App;

