import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Hobbies from "@/components/Hobbies";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const SceneBackground = dynamic(() => import("@/components/SceneBackground"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative">
      <SceneBackground />
      <div className="relative z-10">
        <Hero />
        <About />
        <Stack />
        <Hobbies />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
