"use client";

import Link from "next/link";
import { useState } from "react";
import { EXAMPLE_OFFER, MAX_OFFER_CHARS, MIN_OFFER_CHARS, type MatchResult } from "@/lib/match";
import { postJson } from "@/lib/post-json";

function Result({ result: r }: { result: MatchResult }) {
  if (!r.isOffer) {
    return (
      <p className="panel p-6">
        Ce texte ne ressemble pas à une offre d’emploi. Colle la description complète du poste.
      </p>
    );
  }
  return (
    <div className="panel p-6 md:p-10">
      <h3 className="text-2xl font-semibold tracking-tight">{r.title}</h3>
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <h4 className="text-xl font-semibold text-[#1B6E3C]">Ce qui correspond ({r.matches.length})</h4>
          <ul className="mt-3">
            {r.matches.map((m) => (
              <li key={m.requirement} className="border-t border-udem-navy/15 py-4">
                <p className="font-semibold">{m.requirement}</p>
                <p className="mt-1 leading-relaxed text-udem-navy/80">{m.evidence}</p>
                <Link
                  href={m.source.href}
                  target="_blank"
                  className="link mt-1 inline-block py-1"
                >
                  {m.source.label}
                </Link>
              </li>
            ))}
            {r.matches.length ? null : (
              <li className="border-t border-udem-navy/15 py-4 text-udem-navy/80">
                Rien dans mon profil ne répond à cette offre.
              </li>
            )}
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-semibold text-[#8A5A00]">Ce qui manque ({r.gaps.length})</h4>
          <ul className="mt-3">
            {r.gaps.map((g) => (
              <li key={g.requirement} className="border-t border-udem-navy/15 py-4">
                <p className="font-semibold">{g.requirement}</p>
                <p className="mt-1 leading-relaxed text-udem-navy/80">{g.comment}</p>
              </li>
            ))}
            {r.gaps.length ? null : (
              <li className="border-t border-udem-navy/15 py-4 text-udem-navy/80">Aucun manque relevé dans cette offre.</li>
            )}
          </ul>
        </div>
      </div>
      <p className="mt-6 text-sm text-udem-navy/70">
        Analyse générée par une IA à partir de mon profil. Elle peut se tromper : le CV fait foi.
      </p>
    </div>
  );
}

/** Compare une offre d’emploi collée par le visiteur au profil de Gabriel. */
export default function JobMatch() {
  const [offer, setOffer] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [error, setError] = useState("");

  const analyze = async (text: string) => {
    if (loading) return;
    if (text.trim().length < MIN_OFFER_CHARS) {
      setError("Colle une offre un peu plus complète.");
      return;
    }
    setOffer(text);
    setLoading(true);
    setResult(null);
    setError("");
    try {
      setResult(await postJson<MatchResult>("/api/match", { offer: text }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        <div>
          <h2 className="title">Est-ce que je corresponds à ton poste ?</h2>
          <p className="lead mt-4">
            Colle ton offre. Mon IA te dit ce qui correspond, avec le projet qui le prouve, et ce qui manque.
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            analyze(offer);
          }}
        >
          <label htmlFor="offre" className="font-medium">
            Description du poste
          </label>
          <textarea
            id="offre"
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
            maxLength={MAX_OFFER_CHARS}
            rows={7}
            placeholder="Colle ici le titre, les responsabilités et le profil recherché."
            className="mt-2 block w-full resize-y rounded-2xl border border-udem-navy/25 bg-white p-4 text-base leading-relaxed placeholder:text-udem-navy/60"
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-blue"
            >
              {loading ? "Analyse en cours…" : "Analyser l’offre"}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => analyze(EXAMPLE_OFFER)}
              className="btn btn-line"
            >
              Essayer avec un exemple
            </button>
          </div>
          <p className="mt-3 text-sm text-udem-navy/70">
            Le texte est envoyé à Groq pour l’analyse. Ce site ne le conserve pas.
          </p>
        </form>
      </div>
      <div aria-live="polite" className="mt-8 empty:hidden">
        {error ? <p className="panel p-4">{error}</p> : null}
        {result ? <Result result={result} /> : null}
      </div>
    </>
  );
}
