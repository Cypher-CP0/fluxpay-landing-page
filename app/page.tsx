import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Drift from "@/components/sections/Drift";
import Steps from "@/components/sections/Steps";
import Finale from "@/components/sections/Finale";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Drift />
        <Steps />
        <Finale />
      </main>
      <Footer />
    </>
  );
}
