import Contact from "./Home/contact";
import Hero from "./Home/hero";
import Work from "./Home/work";
import Writing from "./Home/writing";

export default function Home() {
  return (
    <main>
      <Hero />
      <Work />
      {/* <Writing /> */}
      <Contact />
    </main>
  );
}
