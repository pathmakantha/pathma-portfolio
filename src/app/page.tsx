import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Proof } from "@/components/Proof";
import { Work } from "@/components/Work";
import { Assemble } from "@/components/Assemble";
import { Notes } from "@/components/Notes";
import { Experience } from "@/components/Experience";
import { Stack } from "@/components/Stack";
import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-solid focus:px-4 focus:py-2 focus:text-sm focus:text-on-solid"
      >
        Skip to experience
      </a>

      <Nav />
      <main>
        <Hero />
        <Proof />
        <Experience />
        <Work />
        <Assemble />
        <Notes />
        <Stack />
        <Background />
        <Contact />
      </main>
    </>
  );
}
