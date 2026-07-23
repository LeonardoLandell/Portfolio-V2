export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  year: string;
  color: string; // Theme accent color for the project
  accentColor: string; // Accent color for text/highlights
  coverImage?: string; // Public path or URL for custom image
  demoUrl?: string; // Optional URL for DEMO action
  caseContent: {
    heroText: string;
    overview: string;
    role: string;
    challenge: string;
    solution: string;
    technologies: string[];
    metrics?: string[];
  };
}

export interface ManifestoParagraph {
  id: number;
  title: string;
  text: string;
  tag: string;
}

export interface ContactLink {
  name: string;
  url: string;
  iconName: string; // name of Lucide icon to use
}
