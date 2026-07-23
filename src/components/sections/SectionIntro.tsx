import { Heading, Text } from "@/components/ui";

import styles from "./SectionIntro.module.css";

export interface SectionIntroProps {
  description: string;
  eyebrow: string;
  index: string;
  title: string;
  titleId: string;
}

/** Abertura editorial compartilhada por todas as seções principais. */
export function SectionIntro({
  description,
  eyebrow,
  index,
  title,
  titleId,
}: SectionIntroProps) {
  return (
    <div className={styles.intro}>
      <div className={styles.marker}>
        <Text as="span" size="label" tone="brand">
          {index}
        </Text>
        <Text as="span" size="label" tone="muted">
          {eyebrow}
        </Text>
      </div>
      <div className={styles.copy}>
        <Heading as="h2" id={titleId} size="display-md">
          {title}
        </Heading>
        <Text size="large" measure="wide">
          {description}
        </Text>
      </div>
    </div>
  );
}
