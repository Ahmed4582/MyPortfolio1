import { About } from "../components/about/About";
import { Approach } from "../components/approach/Approach";
import { Contact } from "../components/contact/Contact";
import { Hero } from "../components/hero/Hero";
import { Measured } from "../components/measured/Measured";
import { Workflow } from "../components/workflow/Workflow";
import { Work } from "../components/work/Work";

const Home = () => (
  <main id="main">
    <Hero />
    <Work />
    <Approach />
    <Workflow />
    <Measured />
    <About />
    <Contact />
  </main>
);

export default Home;
