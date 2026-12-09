// Add blog posts here; they appear on /blogs automatically.
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string; // e.g. "Finding a partner", "Families", "Culture & community", "Staying safe"
  image?: string;
  date: string; // e.g. "9 Dec 2026"
}

export const blogPosts: BlogPost[] = [];
