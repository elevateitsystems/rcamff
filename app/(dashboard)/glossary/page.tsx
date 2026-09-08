"use client";

import { useState } from "react";
import Link from "next/link";
import { SearchIcon } from "@/app/components/icons";

const terms = [
  { term: "Consolidation", synonyms: "airspace opacity, infiltrate", definition: "Replacement of air in the alveoli by fluid, cells or other material.", usage: "Focal right middle lobe consolidation is present." },
  { term: "Silhouette sign", synonyms: "border effacement", definition: "Loss of a normal border when adjacent structures have similar radiographic density.", usage: "There is loss of the right heart border due to the silhouette sign." },
  { term: "Effusion", synonyms: "pleural fluid", definition: "Fluid collected within a body cavity, commonly the pleural space.", usage: "A small left pleural effusion blunts the costophrenic angle." },
  { term: "Sclerosis", synonyms: "increased osseous density", definition: "Increased bone density that appears more radiopaque on X-ray.", usage: "Subchondral sclerosis is present at the joint surface." },
  { term: "Lucency", synonyms: "radiolucency, low density", definition: "An area that attenuates fewer X-rays and therefore appears darker.", usage: "A linear lucency crosses the distal radius." },
  { term: "Cardiomegaly", synonyms: "enlarged cardiac silhouette", definition: "Enlargement of the cardiac silhouette, assessed with projection and technique in mind.", usage: "The cardiothoracic ratio is increased, consistent with cardiomegaly." },
];

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const filteredTerms = terms.filter((item) => `${item.term} ${item.synonyms} ${item.definition}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-400">Learn · Glossary</p>
      <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">Reporting language, explained</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">Search radiographic terminology, medical synonyms and professional reporting language.</p>

      <label className="relative mt-8 block">
        <SearchIcon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search terms, synonyms or definitions…" className="w-full rounded-xl border border-white/10 bg-surface py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-teal-400" />
      </label>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {filteredTerms.map((item) => (
          <article key={item.term} className="rounded-2xl border border-white/10 bg-surface/80 p-5">
            <h2 className="text-base font-bold text-white">{item.term}</h2>
            <p className="mt-1 text-[11px] font-semibold text-teal-300">Synonyms: {item.synonyms}</p>
            <p className="mt-3 text-xs leading-6 text-white/65">{item.definition}</p>
            <p className="mt-3 rounded-lg bg-background p-3 text-xs italic text-white/75">“{item.usage}”</p>
          </article>
        ))}
      </div>
      {filteredTerms.length === 0 && <p className="mt-8 text-center text-sm text-white/50">No glossary terms match your search.</p>}
      <Link href="/cases" className="mt-8 inline-flex rounded-xl bg-teal-400 px-5 py-3 text-xs font-bold text-[#172738]">Use terms in a report →</Link>
    </main>
  );
}
