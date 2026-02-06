import Image from "next/image";
import Header from "../components/Header";
import Hero from "../section/Hero";
import Taste from "../section/Taste";
import Quality from '../section/Quality'
import Parallax from '../section/Parallax'
import Footer from '../components/Footer'
export default function Home() {
  return (
    <main className="bg-[#fff7d2]">
      <Header />
      <Hero />
      <Taste />
      <Quality />
      <Parallax />
      <Footer />
    </main>
  );
}
