import type { Experiment } from "../types";

export type LabStatus = "Em Desenvolvimento" | "Em Construção";

export interface LabMetadata {
  status: LabStatus;
  tags: string[];
}

const defaultMetadata: LabMetadata = {
  status: "Em Desenvolvimento",
  tags: [],
};

export function parseLabMetadata(value?: string): LabMetadata {
  if (!value) return defaultMetadata;

  try {
    const parsed = JSON.parse(value) as Partial<LabMetadata>;
    return {
      status:
        parsed.status === "Em Construção" ||
        parsed.status === "Em Desenvolvimento"
          ? parsed.status
          : defaultMetadata.status,
      tags: Array.isArray(parsed.tags)
        ? parsed.tags.filter((tag): tag is string => typeof tag === "string")
        : [],
    };
  } catch {
    return defaultMetadata;
  }
}

export function serializeLabMetadata(metadata: LabMetadata): string {
  return JSON.stringify(metadata);
}

export function getLabStatus(experiment: Experiment): LabStatus {
  return parseLabMetadata(experiment.code).status;
}

export function getLabTags(experiment: Experiment): string[] {
  return parseLabMetadata(experiment.code).tags;
}
