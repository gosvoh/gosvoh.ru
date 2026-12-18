import ProjectDialog from "./components/ProjectDialog";
import { BackToTop } from "./components/PageTools";
import Engineering from "./components/Engineering";
import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import SiteFooter from "@/components/SiteFooter";

export default function App() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Projects />
        <Engineering />
        <About />
        <Contact />
      </main>
      <SiteFooter />
      <BackToTop />
      <ProjectDialog />
    </>
  );
}
