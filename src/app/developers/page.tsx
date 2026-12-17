import type { Metadata } from "next";
import Banner from "@/components/Banner";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Agents from "@/components/Agents";

export const metadata: Metadata = {
  title: "Developers - Open Nshipyard",
};

export default function Page() {
  return (
    <div id="top">
      <Banner />
      <Nav />
      <main>
        <Agents />
      </main>
      <Footer />
    </div>
  );
}
