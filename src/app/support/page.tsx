import type { Metadata } from "next";
import Banner from "@/components/Banner";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Support from "@/components/Support";

export const metadata: Metadata = {
  title: "Support - Open Nshipyard",
};

export default function Page() {
  return (
    <div id="top">
      <Banner />
      <Nav />
      <main>
        <Support />
      </main>
      <Footer />
    </div>
  );
}
