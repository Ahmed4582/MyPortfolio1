import { About } from "../components/about/About";
import { Approach } from "../components/approach/Approach";
import { Contact } from "../components/contact/Contact";
import { Hero } from "../components/hero/Hero";
import { Measured } from "../components/measured/Measured";
import { Shift } from "../components/shift/Shift";
import { Workflow } from "../components/workflow/Workflow";
import { Work } from "../components/work/Work";
import { meta } from "../content/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { useLocale } from "../i18n/context";

const Home = () => {
  const { t, to } = useLocale();
  usePageMeta({ title: t(meta.title), description: t(meta.description), path: to("/") });
  return (
    <main id="main">
      <Hero />
      <Work />
      <Shift />
      <Approach />
      <Workflow />
      <Measured />
      <About />
      <Contact />
    </main>
  );
};

export default Home;
