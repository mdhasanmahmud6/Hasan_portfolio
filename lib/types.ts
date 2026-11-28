export type Project = {
  id: string; title: string; category: string; year: string; description: string;
  cover: string; mediaUrl?: string; mediaType?: "image" | "video";
  featured?: boolean; heroFeatured?: boolean; published: boolean; order: number;
};
export const defaultProjects: Project[] = [];
