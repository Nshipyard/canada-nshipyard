import type { Metadata } from "next";
import Banner from "@/components/Banner";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import OpenSource from "@/components/OpenSource";

export const metadata: Metadata = {
  title: "Open source - Open Nshipyard",
};

export default function Page() {
  return (
    <div id="top">
      <Banner />
      <Nav />
      <main>
        <OpenSource />
      </main>
      <Footer />
    </div>
  );
}
