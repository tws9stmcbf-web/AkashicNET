import Link from "next/link";
import styles from "./lab.module.css";

export default function AkashicTestBanner() {
  return (
    <section className={styles.banner} aria-labelledby="akashic-research-title">
      <div className={styles.bannerLead}>
        <p className={styles.eyebrow}>AkashicNET Research</p>
        <h2 id="akashic-research-title">Where Does Love Come From?</h2>
        <p>Investigating how practice, meaning and relationships shape care.</p>
        <Link href="/big-questions/bq003">Explore the Big Question <span aria-hidden="true">→</span></Link>
      </div>
      <Link className={styles.bannerLink} href="/akashictest">
        <span className={styles.calibration} aria-hidden="true" />
        <span className={styles.eyebrow}>Lab Register</span>
        <strong>AkashicTEST</strong>
        <span>Explore the tests <span aria-hidden="true">→</span></span>
      </Link>
    </section>
  );
}
