import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/ui/Hero";
import LatestVideos from "@/components/ui/latestVideo";
import About from "@/components/ui/About";
import Contact from "@/components/ui/Contact";
import Footer from "@/components/ui/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LatestVideos />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
