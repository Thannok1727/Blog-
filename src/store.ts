import React, { useState, useEffect } from 'react';
import { Post, SiteStats, ThemeConfig } from './types';
import { INITIAL_POSTS } from './constants';

const POSTS_KEY = 'herlifestylelab_posts';
const STATS_KEY = 'herlifestylelab_stats';
const THEME_KEY = 'herlifestylelab_theme';

export const useStore = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [stats, setStats] = useState<SiteStats>({
    totalViews: 0,
    totalPosts: 0,
    activeUsers: 0,
    revenue: 0,
  });
  const [theme, setTheme] = useState<ThemeConfig>({
    primaryColor: '#1a1a1a',
    fontFamily: 'serif',
    headerStyle: 'modern',
    footerLinks: [
      { label: 'About Us', url: '/about' },
      { label: 'Contact', url: '/contact' },
      { label: 'Privacy Policy', url: '/privacy' },
    ],
    categories: ['Fashion', 'Lifestyle', 'Beauty', 'Travel'],
  });

  useEffect(() => {
    const savedPosts = localStorage.getItem(POSTS_KEY);
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      setPosts(INITIAL_POSTS);
      localStorage.setItem(POSTS_KEY, JSON.stringify(INITIAL_POSTS));
    }

    const savedStats = localStorage.getItem(STATS_KEY);
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    } else {
      const initialStats = {
        totalViews: 4200,
        totalPosts: INITIAL_POSTS.length,
        activeUsers: 156,
        revenue: 240.50,
      };
      setStats(initialStats);
      localStorage.setItem(STATS_KEY, JSON.stringify(initialStats));
    }

    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) {
      const parsedTheme = JSON.parse(savedTheme);
      setTheme(parsedTheme);
      if (parsedTheme.primaryColor) {
        document.documentElement.style.setProperty('--primary', hexToHSL(parsedTheme.primaryColor));
      }
      if (parsedTheme.customCSS) {
        applyCustomCSS(parsedTheme.customCSS);
      }
    }
  }, []);

  const applyCustomCSS = (css: string) => {
    let styleEl = document.getElementById('custom-theme-css');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'custom-theme-css';
      document.head.appendChild(styleEl);
    }
    styleEl.innerHTML = css;
  };

  const updateTheme = (newTheme: Partial<ThemeConfig>) => {
    const updated = { ...theme, ...newTheme };
    setTheme(updated);
    localStorage.setItem(THEME_KEY, JSON.stringify(updated));
    
    if (newTheme.primaryColor) {
      document.documentElement.style.setProperty('--primary', hexToHSL(newTheme.primaryColor));
    }
    if (newTheme.customCSS !== undefined) {
      applyCustomCSS(newTheme.customCSS);
    }
  };

  // Helper to convert hex to HSL for shadcn variables
  const hexToHSL = (hex: string) => {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
      r = parseInt(hex[1] + hex[1], 16);
      g = parseInt(hex[2] + hex[2], 16);
      b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
      r = parseInt(hex.substring(1, 3), 16);
      g = parseInt(hex.substring(3, 5), 16);
      b = parseInt(hex.substring(5, 7), 16);
    }
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
  };

  const addPost = (post: Omit<Post, 'id' | 'views' | 'date'>) => {
    const newPost: Post = {
      ...post,
      id: Math.random().toString(36).substr(2, 9),
      views: 0,
      date: new Date().toISOString().split('T')[0],
    };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem(POSTS_KEY, JSON.stringify(updatedPosts));
    
    // Update total posts stat
    const updatedStats = { ...stats, totalPosts: updatedPosts.length };
    setStats(updatedStats);
    localStorage.setItem(STATS_KEY, JSON.stringify(updatedStats));
  };

  const updatePost = (id: string, updates: Partial<Post>) => {
    const updatedPosts = posts.map(p => p.id === id ? { ...p, ...updates } : p);
    setPosts(updatedPosts);
    localStorage.setItem(POSTS_KEY, JSON.stringify(updatedPosts));
  };

  const deletePost = (id: string) => {
    const updatedPosts = posts.filter(p => p.id !== id);
    setPosts(updatedPosts);
    localStorage.setItem(POSTS_KEY, JSON.stringify(updatedPosts));
    
    const updatedStats = { ...stats, totalPosts: updatedPosts.length };
    setStats(updatedStats);
    localStorage.setItem(STATS_KEY, JSON.stringify(updatedStats));
  };

  return { posts, stats, theme, addPost, updatePost, deletePost, updateTheme };
};
