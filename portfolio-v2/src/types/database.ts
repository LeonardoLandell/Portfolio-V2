import type {
  ArticleStatus,
  ExperimentType,
  ProjectStatus,
  TechnologyCategory,
  UploadBucket,
} from "./index";

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          problem: string | null;
          solution: string | null;
          stack: string[] | null;
          thumbnail: string | null;
          gallery: string[] | null;
          status: ProjectStatus;
          date: string | null;
          live_url: string | null;
          github_url: string | null;
          tags: string[] | null;
          is_case_study: boolean;
          context: string | null;
          results: string[] | null;
          featured: boolean;
          sort_order: number;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["projects"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["projects"]["Row"]>;
        Relationships: [];
      };
      technologies: {
        Row: {
          id: string;
          name: string;
          category: TechnologyCategory;
          level: number;
          icon_name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["technologies"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["technologies"]["Row"]>;
        Relationships: [];
      };
      tags: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["tags"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["tags"]["Row"]>;
        Relationships: [];
      };
      project_technologies: {
        Row: { project_id: string; technology_id: string; created_at: string };
        Insert: Partial<Database["public"]["Tables"]["project_technologies"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["project_technologies"]["Row"]>;
        Relationships: [];
      };
      project_tags: {
        Row: { project_id: string; tag_id: string; created_at: string };
        Insert: Partial<Database["public"]["Tables"]["project_tags"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["project_tags"]["Row"]>;
        Relationships: [];
      };
      gallery_images: {
        Row: {
          id: string;
          project_id: string;
          url: string;
          alt: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["gallery_images"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["gallery_images"]["Row"]>;
        Relationships: [];
      };
      uploads: {
        Row: {
          id: string;
          bucket: UploadBucket;
          path: string;
          public_url: string;
          filename: string;
          content_type: string;
          size: number;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["uploads"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["uploads"]["Row"]>;
        Relationships: [];
      };
      experiments: {
        Row: {
          id: string;
          title: string;
          description: string;
          tech: string[] | null;
          type: ExperimentType;
          thumbnail: string | null;
          code: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["experiments"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["experiments"]["Row"]>;
        Relationships: [];
      };
      articles: {
        Row: {
          id: string;
          title: string;
          summary: string;
          content: string;
          published_at: string;
          read_time: string;
          status: ArticleStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["articles"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["articles"]["Row"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
