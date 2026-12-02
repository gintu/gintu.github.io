import Home from "./sections/home/Home";
import Work from "./sections/work/Work";
import Education from "./sections/education/Education";
import Projects from "./sections/projects/Projects";
import Footer from "./sections/footer/Footer";
import Nav from "./components/nav/Nav";
import About from "./sections/about/About";
import Skills from "./sections/skills/Skill";
import CurvedLoop from "./components/curved-loop/CurvedLoop";
import PatternWaves from "./components/pattern-waves/PatternWaves";
import texture from "./assets/texture.png";
import styles from "./App.module.css";

function App() {
  return (
    <>
      <div
        className="texture"
        aria-hidden="true"
        style={{ backgroundImage: `url(${texture})` }}
      />
      <div className={styles.topBackdrop} aria-hidden="true">
        <PatternWaves
          preset="silk"
          color="#141414"
          backgroundColor="transparent"
          opacity={0.28}
          fade="bottom"
          fadeSize={0.95}
          interactive={true}
          cursorSize={50}
          cursorStrength={0.6}
        />
      </div>
      <Nav />
      <Home />
      <About />
      <div className={styles.ribbonBand}>
        <div className={styles.ribbonBackground} aria-hidden="true">
          <PatternWaves
            preset="silk"
            color="#141414"
            backgroundColor="transparent"
            opacity={0.22}
            fade="none"
            interactive={true}
            cursorSize={50}
            cursorStrength={0.6}
          />
        </div>
        <div className={styles.ribbonForeground}>
          <CurvedLoop
            marqueeText="Developer · Designer · UI Architect · Frontend Craft"
            shape="wave"
            speed={1.5}
            curveAmount={160}
            direction="left"
            fontSize={64}
            fontWeight={800}
            letterSpacing={2}
            separator="✦"
            color="var(--text-primary)"
            separatorColor="var(--text-muted)"
            scrollBoost={0.6}
            edgeFade={0.22}
            interactive={true}
            pauseOnHover={false}
          />
        </div>
      </div>
      <Work />
      <Education />
      <Projects />
      <Skills />
      <Footer />
    </>
  );
}

export default App;
