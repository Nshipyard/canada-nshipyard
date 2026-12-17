import Banner from "@/components/Banner";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Directory from "@/components/Directory";
import Showcase from "@/components/Showcase";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top">
      <Banner />
      <Nav />
      <main>
        <Hero />
        <Directory kind="projects" />
        <Directory kind="tools" />
        <Showcase />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
