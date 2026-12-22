"use client";

import { useState } from "react";
import { ArrowRight, CheckIcon } from "@/components/ui/Icons";

type MoveId = "record" | "words" | "story";

const moves: {
  id: MoveId;
  label: string;
  hint: string;
  title: string;
  text: string;
  opens: string;
}[] = [
  {
    id: "record",
    label: "Check the record",
    hint: "Look for evidence of repeated strikes.",
    title: "You go looking for cases.",
    text: "You find that tall buildings are struck again and again, and that federal weather agencies publish annual counts. The saying is not a law of nature after all. You also notice something less obvious: the record keeps score only where someone is watching.",
    opens: "Opens: what counts as evidence, and who is doing the counting.",
  },
  {
    id: "words",
    label: "Question the words",
    hint: "Ask what “same place” means.",
    title: "You slow down and define the terms.",
    text: "Is the “place” the whole city, the roof, or the exact tip of the antenna? A strike can hit the same building twice and still miss the same square metre. Before you test a saying, you need to know what it claims. The sentence turns out to be doing several jobs at once.",
    opens: "Opens: how a fuzzy claim can feel precise until someone asks.",
  },
  {
    id: "story",
    label: "Ask why people repeat it",
    hint: "Think about the work the saying does.",
    title: "You look at the saying as a social object.",
    text: "Why does this phrase survive, when the record disagrees? Perhaps it comforts people after a storm. Perhaps it makes an unpredictable world feel orderly. You are now asking a question about belief, not only about lightning, and that is a legitimate place to start.",
    opens: "Opens: the difference between testing a fact and understanding a habit.",
  },
];

const ORDER: MoveId[] = ["record", "words", "story"];

export function ChallengePreview() {
  const [chosen, setChosen] = useState<MoveId | null>(null);
  const [tried, setTried] = useState<MoveId[]>([]);
  const active = moves.find((move) => move.id === chosen);

  function choose(id: MoveId) {
    setChosen(id);
    setTried((list) => (list.includes(id) ? list : [...list, id]));
  }

  return (
    <section
      aria-label="Interactive challenge preview"
      className="relative isolate overflow-hidden rounded-[clamp(22px,2.6vw,32px)] bg-[#15161a] p-6 text-white shadow-[0_36px_80px_-46px_rgba(23,24,28,0.8)] sm:p-9"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-full border border-gold/45 bg-gold/10 px-3 py-1 text-[12px] font-semibold text-gold">
          Interactive preview
        </span>
        <span className="text-[12.5px] font-semibold text-white/55">
          Challenge 01
        </span>
      </div>

      <h3 className="mt-5 text-[clamp(26px,3vw,40px)] font-black leading-[1] tracking-[-0.035em]">
        The claim on the wall
      </h3>
      <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-white/75">
        A poster reads: “Lightning never strikes the same place twice.” Your friend shrugs: “It&apos;s
        just a saying.” You have five minutes and a phone with a search bar. Which move do you make
        first?
      </p>

      <p id="challenge-prompt" className="mt-7 text-[12.5px] font-semibold text-white/55">
        Choose one first move
      </p>
      <div role="group" aria-labelledby="challenge-prompt" className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {ORDER.map((id) => {
          const move = moves.find((item) => item.id === id)!;
          const on = chosen === id;
          const done = tried.includes(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => choose(id)}
              aria-pressed={on}
              className={`group flex h-full flex-col items-start gap-1.5 rounded-[18px] border p-4 text-left transition-all duration-300 ${
                on
                  ? "border-gold bg-gold text-maroon-ink"
                  : "border-white/15 bg-white/[0.05] text-white hover:border-white/40 hover:bg-white/[0.09]"
              }`}
            >
              <span className="flex w-full items-center justify-between gap-2">
                <span className="text-[15px] font-bold leading-snug">{move.label}</span>
                {done ? (
                  <CheckIcon className={`size-4 shrink-0 ${on ? "text-maroon-ink" : "text-gold"}`} />
                ) : (
                  <ArrowRight
                    className={`size-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      on ? "text-maroon-ink" : "text-white/55"
                    }`}
                  />
                )}
              </span>
              <span className={`text-[13px] leading-snug ${on ? "text-maroon-ink/75" : "text-white/60"}`}>
                {move.hint}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-5">
        {active ? (
          <div className="rounded-[20px] border border-white/12 bg-white/[0.06] p-5 sm:p-6">
            <p className="text-[12.5px] font-semibold text-gold">
              Move {tried.length} of 3 · {active.label}
            </p>
            <h4 className="mt-2 text-[clamp(19px,1.8vw,24px)] font-bold leading-snug tracking-[-0.02em]">
              {active.title}
            </h4>
            <p className="mt-2.5 max-w-[62ch] text-[15px] leading-[1.7] text-white/78">{active.text}</p>
            <p className="mt-4 border-t border-white/10 pt-3 text-[13.5px] font-medium text-gold/90">
              {active.opens}
            </p>
          </div>
        ) : (
          <p className="rounded-[20px] border border-dashed border-white/15 px-5 py-4 text-[14px] leading-relaxed text-white/55">
            Pick a move to see what it opens. There is no single correct first step.
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[52ch] text-[12.5px] leading-relaxed text-white/55">
          Try a second move to compare what changes. In the full challenge, readers would share their
          own questions with the editors. This preview sends and stores nothing.
        </p>
        {chosen ? (
          <button
            type="button"
            onClick={() => {
              setChosen(null);
              setTried([]);
            }}
            className="inline-flex h-10 items-center rounded-full border border-white/20 px-4 text-[13px] font-medium text-white transition-colors hover:border-gold hover:text-gold"
          >
            Start over
          </button>
        ) : null}
      </div>
    </section>
  );
}
