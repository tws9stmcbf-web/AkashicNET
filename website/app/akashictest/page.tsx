import type { Metadata } from "next";
import Link from "next/link";
import styles from "./lab.module.css";

export const metadata: Metadata = {
  title: "AkashicTEST · AkashicNET Lab Register",
  description: "Testable predictions, research protocols and evidence boundaries for BQ003.",
};

const tests = [
  {
    "title": "Immediate Mettā",
    "status": "Pilot protocol drafted",
    "sigil": "Hand and coin",
    "abstract": "Can a brief loving-kindness exercise change what people give? The proposed 48-person feasibility pilot assigns adults to eight minutes of mettā or neutral attention. Immediately afterwards, they privately allocate a real €5 bonus. Felt warmth is measured separately. The pilot assesses whether recruitment, delivery, private decisions and payments work reliably.",
    "discern": "Define care as a real allocation.",
    "deepen": "Match the narrator, duration and instructions. Track delivery and reconcile every payment.",
    "synthesis": "Use the feasibility results to decide whether to run a confirmatory acute study.",
    "components": "AkashicAUDIT checks allocation privacy and payment records. AkashicSPIRIT supplies the contemplative framing without making a causal claim."
  },
  {
    "title": "Four-Week Mettā",
    "status": "Follow-up drafted",
    "sigil": "Clock and coin",
    "abstract": "The same randomised groups make a fresh allocation to a new anonymous recipient at four weeks, without a practice prompt. The proposed worthwhile difference is five percentage points, or €0.25 of the €5 bonus. This is a durability outcome within the same pilot, with its own future confirmatory analysis.",
    "discern": "Define durability by the day-28 allocation and distinguish it from day-0 giving.",
    "deepen": "Document retention by arm and prespecify missing-outcome sensitivity analyses.",
    "synthesis": "A precise upper bound below five points would constrain the proposed worthwhile effect in this setting.",
    "components": "AkashicAUDIT verifies reminder parity, visit windows and blind payment records."
  },
  {
    "title": "Om Versus Humming",
    "status": "Protocol drafted",
    "sigil": "Parallel waves",
    "abstract": "Adults would chant Om or hum for eight minutes under matched pacing and presentation. The primary outcome is anonymous sharing of an earned bonus. The contrast estimates the effect of assignment to the whole practice, including the sound and its recognised meaning.",
    "discern": "Specify an acute behavioural contrast between two whole practices.",
    "deepen": "Track respiration, pacing, familiarity and expected benefit. Preserve analyst blinding.",
    "synthesis": "Estimate the difference in giving and report felt warmth separately.",
    "components": "AkashicSPIRIT gives Om its contemplative context. AkashicAUDIT tracks comparator fidelity."
  },
  {
    "title": "Meaning of Om",
    "status": "Proposed extension",
    "sigil": "Wave and lens",
    "abstract": "Both groups chant the same Om. One hears a brief contemplative explanation and the other a time- and credibility-matched introduction to the sound. Felt warmth is the primary outcome, with real sharing secondary. A difference would show an effect of framing under these conditions.",
    "discern": "Separate the utterance from the context supplied before it.",
    "deepen": "Pilot framing salience and credibility, and record expectancy as a process measure.",
    "synthesis": "An effect can reflect recognised meaning, expectations or other responses to framing.",
    "components": "AkashicSPIRIT checks the accuracy of the contemplative introduction. AkashicAUDIT checks the manipulation."
  },
  {
    "title": "Live Reciprocity",
    "status": "Proposed design",
    "sigil": "Facing arrows",
    "abstract": "Stranger dyads would complete a shared timed task with a responsive partner or a replay matched to the same schedule. Immediate partner-directed sharing is primary. A separate allocation to an anonymous third person can test whether any change generalises.",
    "discern": "Distinguish live contingency from shared timing.",
    "deepen": "Check responsiveness in event logs. Analyse at the dyad level and account for reuse of replay sequences.",
    "synthesis": "A difference would estimate the added effect of responsive interaction in that setup.",
    "components": "AkashicAUDIT examines masking, replay provenance and dyad-level analysis."
  },
  {
    "title": "Concealed-Target Accuracy",
    "status": "Protocol and simulations available",
    "sigil": "Sealed box and four choices",
    "abstract": "Intention–Awareness uses a scored four-choice target and a matched decoupled active control. The joint decision requires scheduled sending accuracy above 25% and above control. The isolated test follows rehearsal and the cue-removal stage. The current record reports simulations and protocol development.",
    "discern": "Separate target accuracy from felt connection and baseline performance with contextual cues.",
    "deepen": "Audit random target draws, timestamps, locked responses, omissions and sensory leakage.",
    "synthesis": "A reproducible isolated result would warrant independent investigation of the information channel.",
    "components": "AkashicAUDIT records leaked or failed runs, supported nulls and independent replications."
  },
  {
    "title": "Mettā and Concealed Targets",
    "status": "Conditional extension",
    "sigil": "Heart and crosshair",
    "abstract": "After a credible isolated benchmark, cross sender practice with target-coupled and independently decoupled trials. Compare mettā with neutral attention and with pleasant non-social imagery. The proposed success rule requires mettā-coupled accuracy above chance and a meaningful coupling advantage over both practices.",
    "discern": "Define the love-selective prediction as a practice-by-coupling interaction.",
    "deepen": "Blind receivers and their staff, match the practices and power the joint decision at pair level.",
    "synthesis": "A replicated advantage would support a role for mettā in this task. The source of love remains open.",
    "components": "AkashicAUDIT checks the joint decision and isolation. AkashicSPIRIT checks the fidelity of the mettā script."
  }
];

export default function AkashicTestPage() {
  return (
    <main className={styles.hub}>
      <header className={styles.hubHeader}>
        <p className={styles.eyebrow}>AkashicNET Lab Register</p>
        <h1>AkashicTEST</h1>
        <p>Seven proposed tests of care, felt connection and concealed-target accuracy.</p>
        <p><Link href="/big-questions/bq003">Read the BQ003 research question</Link> · <Link href="/intention-awareness">Explore Intention–Awareness</Link></p>
        <p className={styles.status}>Research designs · BQ003 unresolved · Level 3 overall</p>
      </header>
      <div className={styles.recordGrid}>
        {tests.map((test, index) => (
          <article className={styles.record} key={test.title} id={`test-${index + 1}`}>
            <div className={styles.recordLabel}>
              <span
                aria-hidden="true"
                className={styles.sigil}
                style={{ backgroundPosition: `${((index + 2) % 3) * 50}% ${Math.floor((index + 2) / 3) * 50}%` }}
              />
              <p className={styles.eyebrow}>BQ003 · Test {index + 1}</p>
            </div>
            <h2>{test.title}</h2>
            <p className={styles.status}>{test.status}</p>
            <p className={styles.eyebrow}>AkashicABSTRACT</p>
            <p className={styles.description}>{test.abstract}</p>
            <details>
              <summary>AkashicNEXUS³ · Methods and Interpretation</summary>
              <dl>
                <dt>Discern</dt><dd>{test.discern}</dd>
                <dt>Deepen</dt><dd>{test.deepen}</dd>
                <dt>Synthesis</dt><dd>{test.synthesis}</dd>
                <dt>Related components</dt><dd>{test.components}</dd>
                <dt>Sigil</dt><dd>{test.sigil}</dd>
              </dl>
            </details>
          </article>
        ))}
      </div>
    </main>
  );
}
