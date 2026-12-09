import { GlassFold } from "./components/ui/glass-fold";
import {
  Nav,
  Hero,
  About,
  Skills,
  Projects,
  Blogs,
  Certificates,
  Education,
  Resume,
  Contact,
  Footer,
} from "./components/sections";

export default function App() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10">
        <GlassFold
          color1="#001369"
          color2="#000000"
          color3="#3188bf"
          speed={1}
          scale={2}
          noise={0}
        />
      </div>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Blogs />
        <Certificates />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
