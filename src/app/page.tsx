import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { Work } from "@/components/Work";
import { Notes } from "@/components/Notes";
import { Experience } from "@/components/Experience";
import { Stack } from "@/components/Stack";
import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-solid focus:px-4 focus:py-2 focus:text-sm focus:text-on-solid"
      >
        Skip to content
      </a>

      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <Notes />
        <Experience />
        <Stack />
        <Background />
        <Contact />
      </main>
    </>
  );
}
