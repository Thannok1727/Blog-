export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  author: string;
  date: string;
  views: number;
  published: boolean;
  metaDescription?: string;
  keywords?: string;
}

export interface SiteStats {
  totalViews: number;
  totalPosts: number;
  activeUsers: number;
  revenue: number;
}

export interface ThemeConfig {
  primaryColor: string;
  fontFamily: 'sans' | 'serif' | 'mono';
  headerStyle: 'classic' | 'modern' | 'minimal';
  footerLinks: { label: string; url: string }[];
  customCSS?: string;
  customHeaderHTML?: string;
  categories: string[];
}
