import ProjectDialog from "@/components/ProjectDialog";
import Engineering from "@/components/Engineering";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { pageMetadata, StructuredData } from "@/lib/seo";

export const metadata = pageMetadata();

export default function Home() {
  return (
    <>
      <StructuredData />
      <main>
        <Hero />
        <Projects />
        <Engineering />
        <About />
        <Contact />
      </main>
      <ProjectDialog />
    </>
  );
}
