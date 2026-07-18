import styles from "./Hero.module.css";

import { BackgroundLayer } from "./components/BackgroundLayer";
import { MarqueeLayer } from "./components/MarqueeLayer";
import { ContentLayer } from "./components/ContentLayer";
import { PrismLayer } from "./components/PrismLayer";
import { EffectsLayer } from "./components/EffectsLayer";
import { ScrollIndicator } from "./components/ScrollIndicator";

export function Hero() {
  return (
    <section className={styles.hero}>
      <BackgroundLayer />

      <MarqueeLayer />

      <ContentLayer />

      <PrismLayer />

      <EffectsLayer />

      <ScrollIndicator />
    </section>
  );
}
