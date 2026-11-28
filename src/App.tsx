import Box from "@mui/material/Box";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { portfolio, type Portfolio } from "./data/portfolio";

export default function App({ data = portfolio }: { data?: Portfolio }) {
  return (
    <>
      <NavBar name={data.name} />
      <Box component="main">
        <Hero name={data.name} title={data.title} tagline={data.tagline} socials={data.socials} />
        <About paragraphs={data.about} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Experience items={data.experience} />
        <Contact socials={data.socials} />
      </Box>
      <Footer name={data.name} />
    </>
  );
}
