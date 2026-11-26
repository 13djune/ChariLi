import Gallery from "../components/Gallery";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-0">
        <Gallery />
      </div>
    </>
  );
}

