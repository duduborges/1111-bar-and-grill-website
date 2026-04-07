import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import MenuPreview from "@/components/menu-preview";
import Events from "@/components/events";
import Reviews from "@/components/reviews";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <MenuPreview />
        <Events />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
