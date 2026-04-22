import React, { useState, useEffect } from 'react';

// --- SVG Icons ---
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const MoonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const MapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>;
const GridIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>;
const LayoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>;
const ArrowUpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>;
const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;
const HeartFilledIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#E63946" stroke="#E63946" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>;
const GoogleIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>;
const KakaoIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="#3A1D1D"><path d="M12 3C6.477 3 2 6.477 2 10.77c0 2.758 1.83 5.174 4.545 6.495-.428 1.57-1.353 4.887-1.385 5.034-.04.185.12.246.255.158.102-.066 3.26-2.203 4.577-3.136.65.1 1.32.152 2.008.152 5.523 0 10-3.477 10-7.77C22 6.477 17.523 3 12 3z"/></svg>;

const COLORS = [
  { id: 'red', class: 'bg-[#9B2226]', label: 'Red' },
  { id: 'gray', class: 'bg-[#6C757D]', label: 'Gray' },
  { id: 'green', class: 'bg-[#2D6A4F]', label: 'Green' },
  { id: 'white', class: 'bg-[#FDFBF7] border border-gray-300', label: 'White' },
  { id: 'black', class: 'bg-[#212529] border border-gray-600', label: 'Black' }
];

// Data generation
const BASE_POSTS = [
  { id: 1, featured: true, category: 'world', color: 'red', imgUrl: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?q=80&w=1200&auto=format&fit=crop', location: 'Paris, France', date: '2025.11.05', story: '파리의 뒷골목에서 만난 강렬한 문.', lat: 48.8566, lng: 2.3522, specs: 'Sony A7C II', likes: 142, status: 'approved' },
  { id: 2, featured: true, category: 'world', color: 'white', imgUrl: 'https://images.unsplash.com/photo-1534008897995-27a23e859048?q=80&w=1200&auto=format&fit=crop', location: 'Santorini, Greece', date: '2025.07.10', story: '지중해의 햇살을 담은 하얀 문.', lat: 36.3932, lng: 25.4615, specs: 'iPhone 15 Pro', likes: 215, status: 'approved' },
];

const EXTRA_POSTS = Array.from({ length: 148 }).map((_, i) => ({
  id: i + 3,
  featured: false,
  category: i % 3 === 0 ? 'korea' : 'world',
  color: COLORS[i % COLORS.length].id,
  imgUrl: `https://images.unsplash.com/photo-${1500000000000 + i * 1234}?q=80&w=800&auto=format&fit=crop`,
  location: i % 3 === 0 ? `Seoul Archive #${i}` : `Global Archive #${i}`,
  date: '2026.04.22',
  story: '일상 속의 특별한 문을 기록합니다.',
  lat: 37.5 + (Math.random() - 0.5) * 10,
  lng: 126.9 + (Math.random() - 0.5) * 10,
  specs: 'Digital Camera',
  likes: Math.floor(Math.random() * 100),
  status: 'approved'
}));

const INITIAL_POSTS = [...BASE_POSTS, ...EXTRA_POSTS];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [colorFilter, setColorFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('latest');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isMyPageOpen, setIsMyPageOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const [submitForm, setSubmitForm] = useState({ location: '', date: '', story: '', specs: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 50;
  const [gridCols, setGridCols] = useState(3);
  const [mapZoom, setMapZoom] = useState(1);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (selectedPost || isAuthOpen || isSubmitOpen || isMyPageOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [selectedPost, isAuthOpen, isSubmitOpen, isMyPageOpen]);

  useEffect(() => setCurrentPage(1), [categoryFilter, colorFilter, searchQuery, sortOrder]);

  const handleSocialLogin = (provider) => {
    setCurrentUser({ id: 'user_' + Date.now(), name: `${provider} User`, email: `user@${provider.toLowerCase()}.com`, likedPostIds: [] });
    setIsAuthOpen(false);
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    const newPost = { id: Date.now(), category: 'world', color: 'white', imgUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop', ...submitForm, likes: 0, status: 'pending', authorEmail: currentUser.email };
    setPosts([newPost, ...posts]);
    setSubmitForm({ location: '', date: '', story: '', specs: '' });
    setIsSubmitOpen(false);
    setIsMyPageOpen(true);
  };

  const toggleLike = (e, postId) => {
    e.stopPropagation();
    if (!currentUser) { setIsAuthOpen(true); return; }
    const isLiked = currentUser.likedPostIds.includes(postId);
    setCurrentUser(prev => ({ ...prev, likedPostIds: isLiked ? prev.likedPostIds.filter(id => id !== postId) : [...prev.likedPostIds, postId] }));
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + (isLiked ? -1 : 1) } : p));
  };

  let filteredPosts = posts.filter(p => p.status === 'approved');
  if (categoryFilter !== 'all') filteredPosts = filteredPosts.filter(p => p.category === categoryFilter);
  if (colorFilter !== 'all') filteredPosts = filteredPosts.filter(p => p.color === colorFilter);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filteredPosts = filteredPosts.filter(p => p.location.toLowerCase().includes(q) || p.story.toLowerCase().includes(q));
  }
  if (sortOrder === 'popular') filteredPosts.sort((a, b) => b.likes - a.likes);
  else if (sortOrder === 'least') filteredPosts.sort((a, b) => a.likes - b.likes);

  const showFeatured = categoryFilter === 'all' && colorFilter === 'all' && !searchQuery && viewMode === 'grid' && sortOrder === 'latest' && currentPage === 1;
  const featuredPosts = showFeatured ? filteredPosts.filter(p => p.featured) : [];
  const gridPosts = showFeatured ? filteredPosts.filter(p => !p.featured) : filteredPosts;
  const totalPages = Math.ceil(gridPosts.length / ITEMS_PER_PAGE);
  const paginatedGridPosts = gridPosts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  useEffect(() => {
    if (featuredPosts.length <= 1) return;
    const interval = setInterval(() => setFeaturedIndex(prev => (prev + 1) % featuredPosts.length), 10000);
    return () => clearInterval(interval);
  }, [featuredPosts.length]);

  return (
    <div className={`${isDarkMode ? 'dark' : ''} selection:bg-[#2D2A26] selection:text-[#F4F1EA]`}>
      <div className="min-h-screen bg-[#F4F1EA] dark:bg-[#1A1816] text-[#2D2A26] dark:text-[#E6E1D6] font-sans transition-colors duration-500 overflow-x-hidden">
        
        {/* --- TOP BAR --- */}
        <div className="p-6 flex justify-between items-center mix-blend-difference text-white fixed top-0 w-full z-50">
          <div className="flex gap-4">
            <button onClick={() => currentUser ? setIsSubmitOpen(true) : setIsAuthOpen(true)} className="text-[10px] tracking-widest uppercase hover:opacity-60 transition-opacity">Submit</button>
          </div>
          <div className="flex gap-6 items-center">
            {currentUser ? (
              <button onClick={() => setIsMyPageOpen(true)} className="text-[10px] uppercase tracking-widest flex items-center gap-2"><UserIcon /> {currentUser.name}</button>
            ) : (
              <button onClick={() => setIsAuthOpen(true)} className="text-[10px] uppercase tracking-widest">Login</button>
            )}
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-1">{isDarkMode ? <SunIcon /> : <MoonIcon />}</button>
          </div>
        </div>

        {/* --- HEADER --- */}
        <header className="relative pt-32 pb-20 px-6 text-center border-b border-[#E6E2D8] dark:border-[#2A2723] overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] dark:opacity-[0.02]">
            <div className="font-serif text-[15rem] font-bold">ARCHIVE</div>
          </div>
          <h1 className="font-serif text-6xl md:text-8xl font-semibold tracking-tighter relative z-10 cursor-default">dooriary</h1>
          <p className="mt-4 text-[10px] tracking-[0.4em] uppercase text-[#8C877D]">An Archive of Doors</p>
        </header>

        {/* --- FILTER & CONTROLS --- */}
        <div className="sticky top-0 bg-[#F4F1EA]/90 dark:bg-[#1A1816]/90 backdrop-blur-md z-40 border-b border-[#E6E2D8] dark:border-[#2A2723] py-4 px-6">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <span className="text-[10px] uppercase tracking-widest text-[#8C877D]">Color</span>
              {COLORS.map(c => (
                <button key={c.id} onClick={() => setColorFilter(prev => prev === c.id ? 'all' : c.id)} className={`w-4 h-4 rounded-full transition-transform ${c.class} ${colorFilter === c.id ? 'scale-125 ring-2 ring-offset-2 ring-gray-400' : 'hover:scale-110 opacity-70'}`} />
              ))}
              <div className="w-px h-3 bg-gray-300 mx-2" />
              <button onClick={() => setSortOrder(prev => prev === 'latest' ? 'popular' : prev === 'popular' ? 'least' : 'latest')} className="text-[10px] uppercase tracking-widest font-semibold text-[#8C877D]">Sort: {sortOrder}</button>
            </div>
            <nav className="flex gap-8 text-[11px] font-semibold uppercase tracking-[0.3em]">
              {['all', 'korea', 'world'].map(cat => (
                <button key={cat} onClick={() => setCategoryFilter(cat)} className={`relative ${categoryFilter === cat ? 'text-black dark:text-white' : 'text-[#8C877D] hover:text-black'}`}>
                  {cat}{categoryFilter === cat && <span className="absolute -bottom-2 left-1/2 w-1 h-1 bg-black rounded-full -translate-x-1/2" />}
                </button>
              ))}
            </nav>
            <div className="flex gap-4 items-center">
              <div className="flex bg-gray-200 dark:bg-gray-800 rounded-full p-1">
                <button onClick={() => setViewMode('grid')} className={`px-4 py-1.5 rounded-full text-[10px] tracking-widest uppercase flex items-center gap-2 ${viewMode === 'grid' ? 'bg-white text-black shadow-sm' : 'text-gray-500'}`}><GridIcon /> Grid</button>
                <button onClick={() => setViewMode('map')} className={`px-4 py-1.5 rounded-full text-[10px] tracking-widest uppercase flex items-center gap-2 ${viewMode === 'map' ? 'bg-white text-black shadow-sm' : 'text-gray-500'}`}><MapIcon /> Map</button>
              </div>
            </div>
          </div>
        </div>

        {/* --- MAIN CONTENT --- */}
        <main className="max-w-[1400px] mx-auto px-6 py-12">
          {viewMode === 'grid' && (
            <>
              {showFeatured && featuredPosts.length > 0 && (
                <section className="mb-12 relative aspect-[21/9] overflow-hidden rounded-lg cursor-pointer group" onClick={() => setSelectedPost(featuredPosts[featuredIndex])}>
                  {featuredPosts.map((p, i) => (
                    <div key={p.id} className={`absolute inset-0 transition-opacity duration-1000 ${i === featuredIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                      <img src={p.imgUrl} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-12 text-white">
                        <span className="text-[10px] tracking-[0.3em] uppercase mb-2">Editor's Pick</span>
                        <h2 className="font-serif text-5xl">{p.location}</h2>
                      </div>
                    </div>
                  ))}
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
                    {featuredPosts.map((_, i) => (
                      <button key={i} onClick={(e) => { e.stopPropagation(); setFeaturedIndex(i); }} className={`w-1.5 h-1.5 rounded-full ${i === featuredIndex ? 'bg-white scale-125' : 'bg-white/40'}`} />
                    ))}
                  </div>
                </section>
              )}
              <div className={`grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-${gridCols}`}>
                {paginatedGridPosts.map(post => (
                  <div key={post.id} className="relative aspect-[3/4] bg-[#EBE7DD] dark:bg-[#2A2723] overflow-hidden group cursor-pointer" onClick={() => setSelectedPost(post)}>
                    <img src={post.imgUrl} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" />
                    <button onClick={(e) => toggleLike(e, post.id)} className="absolute top-4 right-4 z-20 p-2 opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md">
                      {currentUser?.likedPostIds.includes(post.id) ? <HeartFilledIcon /> : <HeartIcon />}
                    </button>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end text-white">
                      <div className="flex justify-between items-center mb-1">
                        <p className="text-[10px] font-mono">{post.date}</p>
                        <span className="text-[10px] flex items-center gap-1"><HeartFilledIcon /> {post.likes}</span>
                      </div>
                      <h3 className="font-serif text-3xl">{post.location}</h3>
                    </div>
                  </div>
                ))}
              </div>
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-8 mt-16">
                  <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="text-[10px] uppercase tracking-widest disabled:opacity-30">Prev</button>
                  <span className="text-[10px] font-mono">{currentPage} / {totalPages}</span>
                  <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="text-[10px] uppercase tracking-widest disabled:opacity-30">Next</button>
                </div>
              )}
            </>
          )}
          {viewMode === 'map' && (
            <div className="h-[70vh] bg-gray-100 dark:bg-gray-900 rounded-lg relative overflow-hidden flex items-center justify-center">
              <p className="text-gray-400">Interactive Map Visualization with {posts.length} Pins</p>
            </div>
          )}
        </main>

        {/* --- MODALS (Auth, Submit, MyPage, Detail) --- */}
        {isAuthOpen && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-[#FDFBF7] dark:bg-[#242220] w-full max-w-md p-10 rounded shadow-2xl relative">
              <button onClick={() => setIsAuthOpen(false)} className="absolute top-6 right-6 text-2xl font-light">✕</button>
              <h2 className="font-serif text-3xl mb-8 text-center">Join dooriary</h2>
              <div className="flex flex-col gap-3 mb-8">
                <button onClick={() => handleSocialLogin('Google')} className="w-full py-3 bg-white dark:bg-[#1A1816] border border-[#E6E2D8] dark:border-[#4A453F] rounded flex items-center justify-center gap-3 text-xs font-semibold hover:bg-gray-50 transition-colors"><GoogleIcon /> Continue with Google</button>
                <button onClick={() => handleSocialLogin('Kakao')} className="w-full py-3 bg-[#FEE500] text-[#3A1D1D] rounded flex items-center justify-center gap-3 text-xs font-semibold hover:bg-[#FADA0A] transition-colors"><KakaoIcon /> Continue with Kakao</button>
              </div>
            </div>
          </div>
        )}

        {isSubmitOpen && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
             <div className="bg-[#FDFBF7] dark:bg-[#242220] w-full max-w-2xl p-10 rounded shadow-2xl relative overflow-y-auto max-h-[90vh]">
                <button onClick={() => setIsSubmitOpen(false)} className="absolute top-6 right-6 text-2xl font-light">✕</button>
                <h2 className="font-serif text-3xl mb-8">Submit a Door</h2>
                <form onSubmit={handlePostSubmit} className="flex flex-col gap-6">
                   <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Location" value={submitForm.location} onChange={e => setSubmitForm({...submitForm, location: e.target.value})} className="p-3 bg-transparent border border-[#E6E2D8] rounded outline-none text-sm" required />
                      <input type="text" placeholder="Camera / Specs" value={submitForm.specs} onChange={e => setSubmitForm({...submitForm, specs: e.target.value})} className="p-3 bg-transparent border border-[#E6E2D8] rounded outline-none text-sm" required />
                   </div>
                   <textarea placeholder="The Story Behind the Door..." rows="5" value={submitForm.story} onChange={e => setSubmitForm({...submitForm, story: e.target.value})} className="p-3 bg-transparent border border-[#E6E2D8] rounded outline-none text-sm resize-none" required></textarea>
                   <button className="py-4 bg-[#2D2A26] dark:bg-[#E6E1D6] text-white dark:text-black rounded text-xs font-semibold uppercase tracking-widest transition-opacity hover:opacity-90">Submit to Review</button>
                </form>
             </div>
          </div>
        )}

        {isMyPageOpen && (
          <div className="fixed inset-0 z-[100] bg-[#F4F1EA] dark:bg-[#1A1816] p-10 overflow-y-auto animate-fade-in">
             <div className="max-w-5xl mx-auto">
                <div className="flex justify-between items-end mb-12 border-b border-[#E6E2D8] pb-6">
                   <h2 className="font-serif text-5xl">{currentUser?.name}'s Archive</h2>
                   <button onClick={() => setIsMyPageOpen(false)} className="text-xs uppercase tracking-widest">Close</button>
                </div>
                <div className="grid grid-cols-4 gap-4">
                   {posts.filter(p => p.authorEmail === currentUser?.email).map(post => (
                     <div key={post.id} className="relative aspect-[3/4] bg-[#EBE7DD] dark:bg-[#2A2723] group">
                        <img src={post.imgUrl} className="w-full h-full object-cover" />
                        {post.status === 'pending' && <div className="absolute top-2 right-2 bg-[#E63946] text-white text-[8px] font-bold px-2 py-1 rounded">심사 중</div>}
                        <button onClick={() => setPosts(posts.filter(p => p.id !== post.id))} className="absolute bottom-4 right-4 p-2 bg-black/40 text-white rounded hover:bg-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><TrashIcon /></button>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {selectedPost && (
          <div className="fixed inset-0 z-[100] bg-[#F4F1EA]/95 dark:bg-[#1A1816]/95 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in">
            <div className="relative w-full h-full max-w-7xl bg-[#FDFBF7] dark:bg-[#242220] shadow-2xl flex flex-col md:flex-row overflow-hidden rounded-lg border border-[#E6E2D8] dark:border-[#2A2723]">
              <button onClick={() => setSelectedPost(null)} className="absolute top-4 right-4 text-3xl font-light z-20">✕</button>
              <div className="w-full md:w-1/2 h-[40vh] md:h-full bg-gray-100"><img src={selectedPost.imgUrl} className="w-full h-full object-cover" /></div>
              <div className="w-full md:w-1/2 p-12 overflow-y-auto">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#8C877D]">{selectedPost.category} Archive</span>
                  <button onClick={(e) => toggleLike(e, selectedPost.id)} className="flex items-center gap-2 text-xs">{currentUser?.likedPostIds.includes(selectedPost.id) ? <HeartFilledIcon /> : <HeartIcon />} {selectedPost.likes}</button>
                </div>
                <h2 className="font-serif text-5xl mb-6">{selectedPost.location}</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-loose mb-12">{selectedPost.story}</p>
                <div className="pt-8 border-t border-[#E6E2D8]"><h4 className="text-[10px] uppercase text-[#8C877D] mb-2">Camera & Specs</h4><p className="text-sm font-mono">{selectedPost.specs}</p></div>
              </div>
            </div>
          </div>
        )}

        {showScrollTop && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-8 right-8 z-40 p-4 bg-[#2D2A26] dark:bg-[#E6E1D6] text-white dark:text-black rounded-full shadow-lg animate-float"><ArrowUpIcon /></button>}

        <footer className="py-20 border-t border-[#E6E2D8] text-center">
           <h2 className="font-serif text-4xl mb-4 opacity-50 underline decoration-1 underline-offset-8">dooriary</h2>
           <p className="text-[10px] text-[#8C877D] uppercase tracking-widest">© 2026 dooriary Archive. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
