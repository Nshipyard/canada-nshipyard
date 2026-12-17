import Banner from "@/components/Banner";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ShowcaseNav from "@/components/showcase/ShowcaseNav";

export default function ShowcaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="top">
      <Banner />
      <Nav />
      <main>
        <ShowcaseNav />
        {children}
      </main>
      <Footer />
    </div>
  );
}
