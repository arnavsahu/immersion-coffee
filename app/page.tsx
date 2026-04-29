import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Philosophy from "@/components/Philosophy";
import SignatureDrinks from "@/components/SignatureDrinks";
import Menu from "@/components/Menu";
import Features from "@/components/Features";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import InstagramCTA from "@/components/InstagramCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Philosophy />
        <SignatureDrinks />
        <Menu />
        <Features />
        <Reviews />
        <Visit />
        <InstagramCTA />
      </main>
      <Footer />
    </>
  );
}
