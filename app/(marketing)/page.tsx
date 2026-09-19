import { Hero } from "./components/Hero";
import { HomepageSections } from "./components/HomepageSections";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      <Hero />
      <HomepageSections />
    </main>
  );
}
