import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Search, User, LogIn, LayoutDashboard, 
  FileText, BarChart3, Settings, Plus, Trash2, 
  Eye, LogOut, ChevronRight, Instagram, Twitter, 
  Facebook, Mail, ArrowRight, TrendingUp, Users, 
  DollarSign, Image as ImageIcon, ExternalLink, Edit
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { 
  Dialog, DialogContent, DialogDescription, 
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger 
} from '@/components/ui/dialog';
import { useStore } from './store';
import { Post } from './types';
import ReactMarkdown from 'react-markdown';
import { RichTextEditor } from './components/RichTextEditor';

// --- Components ---

const Navbar = ({ onAdminClick }: { onAdminClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme } = useStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fontClass = theme.fontFamily === 'serif' ? 'font-serif' : theme.fontFamily === 'mono' ? 'font-mono' : 'font-sans';

  return (
    <>
      {theme.customHeaderHTML && (
        <div dangerouslySetInnerHTML={{ __html: theme.customHeaderHTML }} />
      )}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b py-3' : 'bg-transparent py-6'}`}>
        <div className={`container mx-auto px-6 flex items-center justify-between ${theme.headerStyle === 'minimal' ? 'justify-center' : ''}`}>
          <Link to="/" className={`text-2xl font-black tracking-tighter ${fontClass}`}>
            HERLIFESTYLE<span className="text-muted-foreground">LAB</span>
          </Link>

          {theme.headerStyle !== 'minimal' && (
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest">
              <Link to="/" className="hover:opacity-60 transition-opacity">Home</Link>
              {theme.categories.slice(0, 3).map(cat => (
                <Link key={cat} to={`/category/${cat.toLowerCase()}`} className="hover:opacity-60 transition-opacity capitalize">{cat}</Link>
              ))}
              <button onClick={onAdminClick} className="hover:opacity-60 transition-opacity flex items-center gap-2">
                <User size={16} />
                Admin
              </button>
            </div>
          )}

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-secondary rounded-full transition-colors">
              <Search size={20} />
            </button>
            <button 
              className="md:hidden p-2 hover:bg-secondary rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-b p-6 md:hidden flex flex-col space-y-4 text-center font-serif text-xl"
            >
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              {theme.categories.map(cat => (
                <Link key={cat} to={`/category/${cat.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="capitalize">{cat}</Link>
              ))}
              <button onClick={() => { onAdminClick(); setIsMobileMenuOpen(false); }} className="flex items-center justify-center gap-2">
                <User size={20} /> Admin
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

const Footer = () => {
  const { theme } = useStore();
  const fontClass = theme.fontFamily === 'serif' ? 'font-serif' : theme.fontFamily === 'mono' ? 'font-mono' : 'font-sans';

  return (
    <footer className="bg-secondary py-20 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className={`text-3xl font-bold mb-6 ${fontClass}`}>HERLIFESTYLELAB</h2>
            <p className="text-muted-foreground max-w-md mb-8">
              Empowering modern women with curated fashion insights, lifestyle tips, and beauty secrets. Join our community of trendsetters.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white rounded-full hover:bg-primary hover:text-white transition-all"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-white rounded-full hover:bg-primary hover:text-white transition-all"><Twitter size={20} /></a>
              <a href="#" className="p-2 bg-white rounded-full hover:bg-primary hover:text-white transition-all"><Facebook size={20} /></a>
            </div>
          </div>
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h3>
            <ul className="space-y-4 text-muted-foreground">
              {theme.footerLinks.map((link, idx) => (
                <li key={idx}><Link to={link.url} className="hover:text-primary transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">Subscribe to get the latest trends in your inbox.</p>
            <div className="flex gap-2">
              <Input placeholder="Email address" className="bg-white" />
              <Button size="icon"><ArrowRight size={18} /></Button>
            </div>
          </div>
        </div>
        <Separator className="my-12 opacity-50" />
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2024 HerLifestyleLab. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/" className="hover:text-primary">Sitemap</Link>
            <Link to="/" className="hover:text-primary">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const BannerAd = ({ position }: { position: string }) => (
  <div className="w-full bg-muted flex items-center justify-center p-8 my-8 border-2 border-dashed border-muted-foreground/20 rounded-xl group cursor-pointer hover:border-primary/20 transition-colors">
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 text-muted-foreground group-hover:text-primary transition-colors mb-2">
        <ImageIcon size={20} />
        <span className="font-bold uppercase tracking-widest text-xs">Advertisement Space</span>
      </div>
      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{position}</p>
    </div>
  </div>
);

// --- Pages ---

const HomePage = () => {
  const { category } = useParams();
  const { posts } = useStore();
  const navigate = useNavigate();
  
  const filteredPosts = category 
    ? posts.filter(p => p.category.toLowerCase() === category.toLowerCase())
    : posts;

  const featuredPost = filteredPosts[0];
  const recentPosts = filteredPosts.slice(1);

  return (
    <div className="pt-24">
      {/* Hero Section */}
      {featuredPost && !category && (
        <section className="container mx-auto px-6 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative h-[70vh] rounded-3xl overflow-hidden group cursor-pointer"
            onClick={() => navigate(`/post/${featuredPost.id}`)}
          >
            <img 
              src={featuredPost.image} 
              alt={featuredPost.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-12 text-white">
              <Badge className="w-fit mb-6 bg-white text-black hover:bg-white/90 px-4 py-1 text-xs tracking-[0.2em] uppercase">{featuredPost.category}</Badge>
              <h1 className="text-5xl md:text-7xl font-serif font-black leading-tight mb-6 max-w-4xl">
                {featuredPost.title}
              </h1>
              <p className="text-lg text-white/80 max-w-2xl mb-8 line-clamp-2">
                {featuredPost.excerpt}
              </p>
              <Button 
                className="w-fit h-14 px-10 rounded-full bg-white text-black hover:bg-white/90 font-bold text-base"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/post/${featuredPost.id}`);
                }}
              >
                Read Article
              </Button>
            </div>
          </motion.div>
        </section>
      )}

      {/* Main Content Grid */}
      <section className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">
              {category ? `Category: ${category}` : 'Latest Stories'}
            </h2>
            <h3 className="text-4xl font-serif font-bold">The Edit</h3>
          </div>
          {!category && (
            <Button 
              variant="link" 
              className="font-bold uppercase tracking-widest text-xs"
              onClick={() => navigate('/category/fashion')}
            >
              View All <ChevronRight size={16} />
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredPosts.map((post, index) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => navigate(`/post/${post.id}`)}
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/90 backdrop-blur-md text-black hover:bg-white px-3 py-1 text-[10px] tracking-widest uppercase">{post.category}</Badge>
                </div>
              </div>
              <h4 className="text-2xl font-serif font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                {post.title}
              </h4>
              <p className="text-muted-foreground text-sm line-clamp-3 mb-6 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                <span>{post.views} Views</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <BannerAd position="Home Bottom" />
    </div>
  );
};

const PostPage = () => {
  const { id } = useParams();
  const { posts, theme } = useStore();
  const post = posts.find(p => p.id === id);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | HerLifestyleLab`;
      
      // Update meta description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', post.metaDescription || post.excerpt);

      // Update keywords
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', post.keywords || post.category);
    }
  }, [post]);

  if (!post) return <div className="pt-40 text-center font-serif text-2xl">Post not found</div>;

  const fontClass = theme.fontFamily === 'serif' ? 'font-serif' : theme.fontFamily === 'mono' ? 'font-mono' : 'font-sans';

  return (
    <div className="pt-24">
      <article className="container mx-auto px-6 max-w-4xl">
        <header className="text-center mb-16">
          <Badge className="mb-6 px-4 py-1 text-xs tracking-[0.2em] uppercase">{post.category}</Badge>
          <h1 className={`text-4xl md:text-6xl font-black leading-tight mb-8 ${fontClass}`}>
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground font-medium uppercase tracking-widest">
            <span>By {post.author}</span>
            <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
            <span>{post.date}</span>
            <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
            <span>{post.views} Views</span>
          </div>
        </header>

        <div className="aspect-video overflow-hidden rounded-3xl mb-16 shadow-2xl">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className={`prose prose-lg max-w-none leading-relaxed text-foreground/80 ${fontClass === 'font-serif' ? 'prose-serif' : ''} [&_img]:rounded-2xl [&_h1]:font-serif [&_h2]:font-serif`}>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        <Separator className="my-20" />

        <div className="bg-secondary p-12 rounded-3xl text-center mb-20">
          <h3 className="text-3xl font-serif font-bold mb-4">Loved this story?</h3>
          <p className="text-muted-foreground mb-8">Share it with your community or subscribe for more lifestyle insights.</p>
          <div className="flex justify-center gap-4">
            <Button className="rounded-full px-8">Share Article</Button>
            <Button variant="outline" className="rounded-full px-8">Subscribe</Button>
          </div>
        </div>
      </article>
    </div>
  );
};

const AdminPanel = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { posts, stats, theme, addPost, deletePost, updatePost, updateTheme } = useStore();
  const navigate = useNavigate();

  // New post state
  const [newPost, setNewPost] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Fashion',
    image: '',
    author: 'Admin',
    published: true,
    metaDescription: '',
    keywords: ''
  });

  // Theme edit state
  const [editingTheme, setEditingTheme] = useState(theme);

  // Edit post state
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'ejimoforchibuike86@gmail.com' && password === 'Aegies') {
      setIsLoggedIn(true);
      toast.success('Welcome back, Admin!');
    } else {
      toast.error('Invalid credentials. Please try again.');
    }
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) {
      toast.error('Please fill in all required fields');
      return;
    }
    addPost(newPost);
    toast.success('Post published successfully!');
    setNewPost({
      title: '',
      excerpt: '',
      content: '',
      category: theme.categories[0] || 'Fashion',
      image: '',
      author: 'Admin',
      published: true,
      metaDescription: '',
      keywords: ''
    });
  };

  const handleUpdatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;
    updatePost(editingPost.id, editingPost);
    setIsEditDialogOpen(false);
    setEditingPost(null);
    toast.success('Post updated successfully!');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Card className="border-none shadow-2xl overflow-hidden">
            <div className="bg-primary p-8 text-white text-center">
              <h1 className="text-3xl font-serif font-bold mb-2">Admin Login</h1>
              <p className="text-primary-foreground/60 text-sm tracking-widest uppercase">HerLifestyleLab</p>
            </div>
            <CardContent className="p-8">
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest">Email Address</label>
                  <Input 
                    type="email" 
                    placeholder="admin@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest">Password</label>
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full h-12 text-base font-bold">Sign In</Button>
              </form>
            </CardContent>
            <CardFooter className="bg-muted/50 p-4 justify-center">
              <Link to="/" className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1">
                <ArrowRight size={12} className="rotate-180" /> Back to Website
              </Link>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white hidden lg:flex flex-col p-6">
        <div className="mb-12">
          <h2 className="text-xl font-serif font-bold">HLL ADMIN</h2>
        </div>
        <nav className="flex-1 space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/10 text-white/70 hover:text-white">
            <LayoutDashboard size={18} /> Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/10 text-white/70 hover:text-white">
            <FileText size={18} /> Posts
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/10 text-white/70 hover:text-white">
            <BarChart3 size={18} /> Analytics
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/10 text-white/70 hover:text-white">
            <Search size={18} /> Search Console
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/10 text-white/70 hover:text-white">
            <Settings size={18} /> Settings
          </Button>
        </nav>
        <Button 
          variant="ghost" 
          className="justify-start gap-3 text-white/50 hover:text-white"
          onClick={() => setIsLoggedIn(false)}
        >
          <LogOut size={18} /> Logout
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-serif font-bold">Dashboard Overview</h1>
            <p className="text-muted-foreground">Welcome back, Chibuike.</p>
          </div>
          <Dialog>
            <DialogTrigger render={<Button className="gap-2 rounded-full px-6" />}>
                <Plus size={18} /> Create New Post
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-serif">Create New Article</DialogTitle>
                <DialogDescription>Fill in the details below to publish a new post to HerLifestyleLab.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreatePost} className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Title</label>
                    <Input 
                      placeholder="Article Title" 
                      value={newPost.title}
                      onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Category</label>
                    <div className="flex gap-2">
                      <select 
                        className="flex-1 h-10 px-3 rounded-md border border-input bg-background text-sm"
                        value={newPost.category}
                        onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                      >
                        {theme.categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      <Button 
                        variant="outline" 
                        size="icon"
                        type="button"
                        onClick={() => {
                          const newCat = prompt('Enter new category name:');
                          if (newCat && !theme.categories.includes(newCat)) {
                            updateTheme({ categories: [...theme.categories, newCat] });
                            setNewPost({...newPost, category: newCat});
                          }
                        }}
                      >
                        <Plus size={16} />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest">Featured Image URL</label>
                  <Input 
                    placeholder="https://images.unsplash.com/..." 
                    value={newPost.image}
                    onChange={(e) => setNewPost({...newPost, image: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest">Excerpt</label>
                  <Input 
                    placeholder="Short summary for the grid view" 
                    value={newPost.excerpt}
                    onChange={(e) => setNewPost({...newPost, excerpt: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">SEO Meta Description</label>
                    <Input 
                      placeholder="Brief description for search engines" 
                      value={newPost.metaDescription}
                      onChange={(e) => setNewPost({...newPost, metaDescription: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">SEO Keywords</label>
                    <Input 
                      placeholder="fashion, lifestyle, beauty" 
                      value={newPost.keywords}
                      onChange={(e) => setNewPost({...newPost, keywords: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest">Content</label>
                  <RichTextEditor 
                    content={newPost.content}
                    onChange={(content) => setNewPost({...newPost, content})}
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full">Publish Post</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card className="border-none shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><Eye size={24} /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Total Views</p>
                <p className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-2xl"><FileText size={24} /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Total Posts</p>
                <p className="text-2xl font-bold">{stats.totalPosts}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl"><Users size={24} /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold">{stats.activeUsers}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl"><DollarSign size={24} /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Ad Revenue</p>
                <p className="text-2xl font-bold">${stats.revenue.toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="bg-transparent border-b rounded-none w-full justify-start h-auto p-0 mb-8">
            <TabsTrigger value="posts" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-8 py-4 font-bold uppercase tracking-widest text-xs">Manage Posts</TabsTrigger>
            <TabsTrigger value="analytics" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-8 py-4 font-bold uppercase tracking-widest text-xs">Detailed Stats</TabsTrigger>
            <TabsTrigger value="ads" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-8 py-4 font-bold uppercase tracking-widest text-xs">Ad Management</TabsTrigger>
            <TabsTrigger value="search" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-8 py-4 font-bold uppercase tracking-widest text-xs">Search Console</TabsTrigger>
            <TabsTrigger value="code" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-8 py-4 font-bold uppercase tracking-widest text-xs">Custom Code</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-8 py-4 font-bold uppercase tracking-widest text-xs">Site Settings</TabsTrigger>
          </TabsList>
          
          <TabsContent value="posts">
            <Card className="border-none shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-muted/50 text-[10px] uppercase tracking-widest font-bold">
                    <tr>
                      <th className="px-6 py-4">Article</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Views</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {posts.map((post) => (
                      <tr key={post.id} className="hover:bg-muted/20 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted">
                              <img src={post.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <span className="font-medium line-clamp-1">{post.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4"><Badge variant="secondary">{post.category}</Badge></td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{post.date}</td>
                        <td className="px-6 py-4 text-sm font-medium">{post.views.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <Badge className={post.published ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100'}>
                            {post.published ? 'Published' : 'Draft'}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="text-muted-foreground hover:text-primary"
                              onClick={() => {
                                setEditingPost(post);
                                setIsEditDialogOpen(true);
                              }}
                            >
                              <Edit size={18} />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => deletePost(post.id)}><Trash2 size={18} /></Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="font-serif">Traffic Sources</CardTitle>
                  <CardDescription>Where your visitors are coming from.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] flex items-center justify-center border-2 border-dashed rounded-xl m-6">
                  <div className="text-center text-muted-foreground">
                    <BarChart3 size={48} className="mx-auto mb-4 opacity-20" />
                    <p className="font-serif italic">Real-time traffic visualization would appear here.</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="font-serif">User Demographics</CardTitle>
                  <CardDescription>Insights into your audience.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] flex items-center justify-center border-2 border-dashed rounded-xl m-6">
                  <div className="text-center text-muted-foreground">
                    <Users size={48} className="mx-auto mb-4 opacity-20" />
                    <p className="font-serif italic">Audience demographics would appear here.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="ads">
            <Card className="border-none shadow-sm p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-serif font-bold">Ad Inventory</h3>
                  <p className="text-muted-foreground">Manage your banner ad placements and revenue.</p>
                </div>
                <Button variant="outline" className="gap-2"><Plus size={16} /> New Ad Slot</Button>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary"><ImageIcon size={24} /></div>
                    <div>
                      <p className="font-bold">Home Top Banner</p>
                      <p className="text-xs text-muted-foreground">728 x 90 px • Active</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">Edit</Button>
                    <Button variant="ghost" size="sm" className="text-destructive">Disable</Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary"><ImageIcon size={24} /></div>
                    <div>
                      <p className="font-bold">Article Sidebar</p>
                      <p className="text-xs text-muted-foreground">300 x 600 px • Active</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">Edit</Button>
                    <Button variant="ghost" size="sm" className="text-destructive">Disable</Button>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="search">
            <Card className="border-none shadow-sm p-8">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                  <Search size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold">Google Search Console</h3>
                  <p className="text-muted-foreground">Monitor your site's presence in Google Search results.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-6 bg-blue-50 rounded-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Total Clicks</p>
                  <p className="text-3xl font-bold text-blue-900">1.2k</p>
                </div>
                <div className="p-6 bg-blue-50 rounded-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Total Impressions</p>
                  <p className="text-3xl font-bold text-blue-900">45.8k</p>
                </div>
                <div className="p-6 bg-blue-50 rounded-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Average CTR</p>
                  <p className="text-3xl font-bold text-blue-900">2.6%</p>
                </div>
              </div>
              <div className="p-6 border-2 border-dashed rounded-2xl text-center text-muted-foreground">
                <p className="font-serif italic mb-4">Search Console integration requires site verification.</p>
                <Button variant="outline" className="gap-2">
                  <ExternalLink size={16} /> Connect Google Account
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="code">
            <Card className="border-none shadow-sm p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-serif font-bold">Custom Theme Code</h3>
                  <p className="text-muted-foreground">Add custom CSS to override any part of the website design.</p>
                </div>
                <Button onClick={() => {
                  updateTheme({ customCSS: editingTheme.customCSS, customHeaderHTML: editingTheme.customHeaderHTML });
                  toast.success('Custom code applied!');
                }}>Save & Apply Code</Button>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest">Custom CSS</label>
                  <textarea 
                    className="w-full min-h-[300px] p-4 rounded-md border border-input bg-zinc-950 text-zinc-50 font-mono text-sm"
                    placeholder="/* Add your custom CSS here */"
                    value={editingTheme.customCSS || ''}
                    onChange={(e) => setEditingTheme({...editingTheme, customCSS: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest">Custom Header HTML</label>
                  <textarea 
                    className="w-full min-h-[200px] p-4 rounded-md border border-input bg-zinc-950 text-zinc-50 font-mono text-sm"
                    placeholder="<!-- Add custom HTML/Scripts for the header here -->"
                    value={editingTheme.customHeaderHTML || ''}
                    onChange={(e) => setEditingTheme({...editingTheme, customHeaderHTML: e.target.value})}
                  />
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="border-none shadow-sm p-8">
              <h3 className="text-xl font-serif font-bold mb-6">Theme & Site Settings</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Primary Brand Color</label>
                    <div className="flex gap-4">
                      <Input 
                        type="color" 
                        className="w-12 h-10 p-1" 
                        value={editingTheme.primaryColor}
                        onChange={(e) => setEditingTheme({...editingTheme, primaryColor: e.target.value})}
                      />
                      <Input 
                        value={editingTheme.primaryColor}
                        onChange={(e) => setEditingTheme({...editingTheme, primaryColor: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Typography Style</label>
                    <select 
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                      value={editingTheme.fontFamily}
                      onChange={(e) => setEditingTheme({...editingTheme, fontFamily: e.target.value as any})}
                    >
                      <option value="serif">Elegant Serif (Fashion Focus)</option>
                      <option value="sans">Modern Sans-Serif (Clean)</option>
                      <option value="mono">Minimalist Mono (Technical)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Header Layout</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['classic', 'modern', 'minimal'] as const).map((style) => (
                        <Button 
                          key={style}
                          variant={editingTheme.headerStyle === style ? 'default' : 'outline'}
                          onClick={() => setEditingTheme({...editingTheme, headerStyle: style})}
                          className="capitalize text-xs"
                        >
                          {style}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full" onClick={() => {
                    updateTheme(editingTheme);
                    toast.success('Theme updated successfully!');
                  }}>Apply Theme Changes</Button>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-widest">Footer Navigation Links</label>
                    {editingTheme.footerLinks.map((link, idx) => (
                      <div key={idx} className="flex gap-2">
                        <Input 
                          placeholder="Label" 
                          value={link.label}
                          onChange={(e) => {
                            const newLinks = [...editingTheme.footerLinks];
                            newLinks[idx].label = e.target.value;
                            setEditingTheme({...editingTheme, footerLinks: newLinks});
                          }}
                        />
                        <Input 
                          placeholder="URL" 
                          value={link.url}
                          onChange={(e) => {
                            const newLinks = [...editingTheme.footerLinks];
                            newLinks[idx].url = e.target.value;
                            setEditingTheme({...editingTheme, footerLinks: newLinks});
                          }}
                        />
                        <Button variant="ghost" size="icon" onClick={() => {
                          const newLinks = editingTheme.footerLinks.filter((_, i) => i !== idx);
                          setEditingTheme({...editingTheme, footerLinks: newLinks});
                        }}><Trash2 size={16} /></Button>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full gap-2" onClick={() => {
                      setEditingTheme({
                        ...editingTheme, 
                        footerLinks: [...editingTheme.footerLinks, { label: 'New Link', url: '#' }]
                      });
                    }}><Plus size={16} /> Add Footer Link</Button>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Edit Post Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-serif">Edit Post</DialogTitle>
            </DialogHeader>
            {editingPost && (
              <form onSubmit={handleUpdatePost} className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Title</label>
                    <Input 
                      placeholder="Article Title" 
                      value={editingPost.title}
                      onChange={(e) => setEditingPost({...editingPost, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Category</label>
                    <div className="flex gap-2">
                      <select 
                        className="flex-1 h-10 px-3 rounded-md border border-input bg-background text-sm"
                        value={editingPost.category}
                        onChange={(e) => setEditingPost({...editingPost, category: e.target.value})}
                      >
                        {theme.categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      <Button 
                        variant="outline" 
                        size="icon"
                        type="button"
                        onClick={() => {
                          const newCat = prompt('Enter new category name:');
                          if (newCat && !theme.categories.includes(newCat)) {
                            updateTheme({ categories: [...theme.categories, newCat] });
                            setEditingPost({...editingPost, category: newCat});
                          }
                        }}
                      >
                        <Plus size={16} />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Featured Image URL</label>
                    <Input 
                      placeholder="https://..." 
                      value={editingPost.image}
                      onChange={(e) => setEditingPost({...editingPost, image: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Excerpt</label>
                    <Input 
                      placeholder="Short summary" 
                      value={editingPost.excerpt}
                      onChange={(e) => setEditingPost({...editingPost, excerpt: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">SEO Meta Description</label>
                    <Input 
                      placeholder="Brief description for search engines" 
                      value={editingPost.metaDescription || ''}
                      onChange={(e) => setEditingPost({...editingPost, metaDescription: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">SEO Keywords</label>
                    <Input 
                      placeholder="fashion, lifestyle, beauty" 
                      value={editingPost.keywords || ''}
                      onChange={(e) => setEditingPost({...editingPost, keywords: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest">Content</label>
                  <RichTextEditor 
                    content={editingPost.content}
                    onChange={(content) => setEditingPost({...editingPost, content})}
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full">Update Post</Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

// --- App Root ---

export default function App() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-center" />
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/*" element={
          <>
            <Navbar onAdminClick={() => navigate('/admin')} />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/post/:id" element={<PostPage />} />
                <Route path="/category/:category" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </>
        } />
      </Routes>
    </div>
  );
}
