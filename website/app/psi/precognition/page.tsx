import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Precognition · Dune 1729 | AkashicPSI",
  description: "An evidence-aware AkashicNEXUS³ research companion on possible foresight, numerical coincidences and controlled future-target prediction.",
  alternates: { canonical: "https://akashicnet.org/psi/precognition" },
};

const studies = [
  ["Bem (2011)", "Original behavioural claim", "Experiment 1 reported 53.07% correct choices against 50% chance; subsequent replication is essential.", "https://doi.org/10.1037/a0021524"],
  ["Ritchie, Wiseman & French (2012)", "Independent preregistered recall replication", "Three attempts did not reproduce the original retroactive recall effect. This is a different task from symbol prediction.", "https://doi.org/10.1371/journal.pone.0033423"],
  ["Bem et al. (2015)", "Meta-analysis · 90 experiments", "Reported a small pooled effect (Hedges’ g = 0.09; independent studies 0.06). Heterogeneous endpoints and replication uncertainty limit transfer to a four-symbol task.", "https://doi.org/10.12688/f1000research.7177.2"],
  ["Kekecs et al. (2023)", "Transparent Psi Project · multi-laboratory replication", "49.89% correct versus 50% chance; the original above-chance effect was not replicated. Transparent procedures are a useful methodological model.", "https://doi.org/10.1098/rsos.191375"],
  ["Walleczek et al. (2025)", "Three high-powered replications", "26,483 participants and 420,472 critical trials. No recovery of Bem’s original above-chance effect. A below-chance exploratory result was confirmed once and not reproduced again.", "https://doi.org/10.1371/journal.pone.0335330"],
  ["Storm & Tressoldi (2023)", "Forced-choice ESP meta-analysis", "Reported small pooled effects across distinct tasks. Their effect measures cannot be read as this protocol’s expected hit rate.", "https://doi.org/10.31275/20232967"],
  ["Mossbridge et al. (2012)", "Physiological anticipation · meta-analysis", "Reported small pre-stimulus physiological effects. Expectation, preprocessing and prior-stimulus carryover need separate controls; this is not conscious prediction accuracy.", "https://doi.org/10.3389/fpsyg.2012.00390"],
  ["Duggan & Tressoldi (2018)", "Presentiment · update", "Reported a positive aggregate effect in a distinct physiological paradigm; this does not establish a replicable four-symbol effect.", "https://doi.org/10.12688/f1000research.14330.2"],
  ["Storm et al. (2017)", "Dream ESP · meta-analysis", "Reported pooled correspondence between dreams and targets across multiple task types; fixed scoring and blinded decoys matter for free narratives.", "https://research.unipd.it/handle/11577/3243139"],
  ["Wehrman & Storm (2026)", "Retrocausal cueing · reaction time", "Reported lateralised response-time effects in a particular cueing design. Latency and accurate identification of a future symbol are not interchangeable outcomes.", "https://doi.org/10.1037/cns0000394"],
  ["Wilson et al. (2025)", "Forward/backward priming · EEG", "Conventional forward behavioural priming was more reliable than backward priming. Exploratory neural signals require their own confirmatory tests.", "https://doi.org/10.1371/journal.pone.0322930"],
  ["David Luke (2020)", "Psychedelic anomalous experiences · review", "Documents an interdisciplinary research question. Reported experiences and small exploratory field studies do not establish that psychedelics improve precognition.", "https://doi.org/10.1177/0022167820917767"],
  ["Rominger et al. (2024)", "Meaningful coincidences · diary analysis", "Investigates relationships with affect. A useful reason to record subjective experiences separately from objective predictions.", "https://doi.org/10.1080/02699931.2024.2349280"],
] as const;

const workflow = [
  ["01", "Choose", "Predict one of four equally likely abstract symbols. Record confidence separately."],
  ["02", "Commit", "Lock the choice with a verifiable time receipt before any target is generated."],
  ["03", "Generate", "Use an independently audited source of fresh uniform randomness. No rerolls or adaptive targets."],
  ["04", "Score", "Use exact equality, preserve misses and failures, and report a fixed denominator."],
  ["05", "Compare", "Evaluate matched imagery conditions and the 25% chance baseline using rules fixed in advance."],
  ["06", "Repeat", "Publish the appropriate audit trail, report null results and seek independent replication."],
] as const;

export default function PrecognitionPage() {
  const panel = { border: "1px solid currentColor", borderRadius: "1rem", padding: "clamp(1rem, 3vw, 2rem)", marginBlock: "1.5rem" };
  return (
    <main style={{ maxWidth: "74rem", margin: "0 auto", padding: "clamp(1rem, 4vw, 3rem)", lineHeight: 1.65 }}>
      <nav aria-label="Related research"><a href="/psi">AkashicPSI</a> · <a href="/spiritual-sci-fi/dune-iii-hypothesis">Dune 1729 hypothesis</a></nav>
      <header style={{ paddingBlock: "2.5rem 1rem" }}>
        <p>AkashicNEXUS³ Silver · AkashicPSI · Research design · 17 December 2026</p>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 4rem)", lineHeight: 1.15, margin: "0.5rem 0" }}>Precognition · Dune 1729</h1>
        <h2 style={{ fontSize: "clamp(1.3rem, 3.7vw, 2rem)", lineHeight: 1.3 }}>Fremen Siddhis: Glimpses Through the Cracks in the Doors of Perception</h2>
        <p style={{ fontSize: "1.15rem" }}>From prescience to precognition. From vision to verification.</p>
        <p><strong>Evidence status: unresolved · proposed protocol, not preregistered or validated.</strong></p>
        <p>Frank Herbert’s fiction and contemplative traditions inspire a question: can a visualisation exercise associated with Paul Atreides change how accurately a person predicts a genuinely unpredictable future target? Neither vivid imagery nor personal meaning establishes access to independent future information.</p>
      </header>
      <section style={panel} aria-labelledby="questions">
        <h2 id="questions">Three Ways to Ask the Question</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))", gap: "1.25rem" }}>
          <div><h3>HIERATIC · Meaning</h3><p>Fremen imagery, siddhis and the Hardy–Ramanujan identity 1729 = 1³ + 12³ = 9³ + 10³ give this inquiry a creative vocabulary. They are not experimental evidence.</p></div>
          <div><h3>#METAD · Discernment</h3><p>Compare ordinary intuition, expectation, selective recall, attentional salience and methodological error with anomalous-information hypotheses. Keep alternatives open.</p></div>
          <div><h3>AkashicPSI · Verification</h3><p>Test narrowly defined predictions against randomly generated targets under prospectively fixed scoring rules. An unexplained deviation would not establish a mechanism.</p></div>
        </div>
      </section>
      <section aria-labelledby="hypothesis">
        <h2 id="hypothesis">The Testable Hypothesis</h2>
        <p>Paul-inspired imagery increases exact future-target prediction accuracy compared with duration- and effort-matched neutral imagery, <em>and</em> accuracy under Paul-inspired imagery exceeds chance. Both criteria are required. The null is that at least one fails.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "0.5rem", marginBlock: "1rem" }} aria-label="Illustrative four equally probable targets">
          {["○", "△", "□", "☆"].map((symbol) => <div key={symbol} style={{ textAlign: "center", border: "1px solid currentColor", borderRadius: ".75rem", padding: ".75rem .25rem" }}><span style={{ display: "block", fontSize: "clamp(1.5rem, 5vw, 3rem)" }} aria-hidden="true">{symbol}</span><span>25%</span></div>)}
        </div>
        <p>Illustration only; not a functioning experiment. Sober feasibility testing comes first. Any separate study involving psychoactive substances would require appropriate ethics, safety oversight and controlled conditions.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))", gap: "1rem" }}>
          {workflow.map(([n, name, detail]) => <article key={n} style={{ borderTop: "1px solid currentColor", paddingBlock: ".5rem" }}><h3>{name}</h3><p>{detail}</p></article>)}
        </div>
      </section>
      <section style={panel} aria-labelledby="evidence">
        <h2 id="evidence">What Does the Research Say?</h2>
        <p>The literature includes positive findings and substantial null replications. The selected sources below are a focused reading matrix, not a systematic review or a new meta-analysis.</p>
        {studies.map(([author, design, finding, href]) => <article key={author} style={{ borderTop: "1px solid currentColor", paddingBlock: ".75rem" }}><h3 style={{ marginBottom: 0 }}><a href={href}>{author}</a></h3><p style={{ marginBlock: ".25rem" }}><strong>{design}</strong></p><p style={{ marginBlock: ".25rem" }}>{finding}</p></article>)}
        <p>For more context: <a href="https://doi.org/10.1098/rsos.231080">Transparent Psi Project correction</a> · <a href="https://doi.org/10.3389/fpsyg.2026.1980354">2026 altered-state research overview</a> · <a href="https://www.reddit.com/r/NeuronsToNirvana/comments/1fnhbs3/">N2N Mossbridge interview</a> (community discovery, not independent evidence).</p>
      </section>
      <section aria-labelledby="audit">
        <h2 id="audit">AkashicAUDIT · Before Human Testing</h2>
        <ul>
          <li>Validate the four-symbol prototype with synthetic no-participant trials, immutable receipts, duplicate-click and failure tests.</li>
          <li>Verify that each target was generated independently after the locked response; a future public randomness beacon may assist auditability (<a href="https://csrc.nist.gov/pubs/ir/8213/ipd">NIST draft reference</a>).</li>
          <li>Preregister the sample size, condition order, exclusion rules, scoring, minimum meaningful effect and statistical analysis. Use participant-level clustering or an appropriate hierarchical design.</li>
          <li>Blind outcome scoring and analysis where feasible; measure expectations separately because imagery cannot be fully masked.</li>
          <li>Preserve all hits and misses; do not convert exploratory or reverse-direction results into confirmatory success. Replicate independently.</li>
        </ul>
        <p>For scale, if independent four-choice trials truly had a 30% hit rate, a one-sided exact binomial test at alpha 0.01 would have only 2.93% power with 29 trials, versus 88.68% with 1,000. These are mathematical examples for one condition, not observed data or a power calculation for the planned two-condition experiment.</p>
      </section>
      <section style={panel}>
        <h2>The Cinema Observation Is a Different Study</h2>
        <p>The separate <a href="/spiritual-sci-fi/dune-iii-hypothesis">HOMESENSE1729 observational pilot</a> explores numerical coincidences. Everyday ticket and receipt numbers are not uniformly random, so its counts do not estimate the probability of precognition. Meaning and later interpretations can be documented without changing previously fixed observation rules.</p>
      </section>
      <footer style={{ borderTop: "1px solid currentColor", paddingBlock: "1rem" }}>
        <p><strong>Imagine Without Limits. Verify Without Bias.</strong></p>
        <p>AkashicNET · The curator · Human-directed, AI-assisted editorial research. No affiliation with the film’s creators or cited researchers. No experimental result or demonstrated psychic ability is asserted.</p>
        <a href="/psi">Return to AkashicPSI</a> · <a href="/spiritual-sci-fi/dune-iii-hypothesis">Read the original hypothesis</a>
      </footer>
    </main>
  );
}
