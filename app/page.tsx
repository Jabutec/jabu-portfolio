import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Tools from "@/components/Tools";
import Sudoku from "@/components/Sudoku";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Work />
      <Tools />
      <Sudoku />
      <Contact />
      <Footer />
    </main>
  );
}
