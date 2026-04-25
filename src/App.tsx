import { useState } from "react";
import { ArrowDown, Camera, Lightbulb, Mic, Smartphone, Menu, X, Search, MessageCircle } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import ProductCard from "./components/ProductCard";
import TrustSection from "./components/TrustSection";
import { collections as initialCollections, Product } from "./data";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [boardsData, setBoardsData] = useState(initialCollections);
  const [searchQuery, setSearchQuery] = useState("");

  const scrollToCollections = () => {
    document.getElementById("boards")?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredCollections = boardsData.map(collection => {
    return {
      ...collection,
      products: collection.products.filter(product => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    };
  }).filter(collection => collection.products.length > 0);

  const scrollToProduct = (keyword: string) => {
    const keywordToId: Record<string, string> = {
      'Ring Light': 'yt-1',
      'Creator Mic': 'yt-2',
      'Pro Tripods': 'yt-3',
      'Phone Mounts': 'yt-6',
    };

    const targetId = keywordToId[keyword];
    if (targetId) {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.classList.add('ring-4', 'ring-blue-500', 'ring-offset-4', 'scale-105', 'z-20');
        setTimeout(() => {
          element.classList.remove('ring-4', 'ring-blue-500', 'ring-offset-4', 'scale-105', 'z-20');
        }, 2000);
      }
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900 bg-gray-50/30 flex">
      {/* Mobile Drawer Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden transition-opacity" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Pinned Left Sidebar */}
      <aside 
        className={`fixed top-0 left-0 h-full w-72 bg-white/90 backdrop-blur-xl border-r border-gray-100 z-[70] transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)]`}
      >
        <div className="p-6 border-b border-gray-100/50 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10 mt-2">
          <div className="flex items-center gap-3">
            <div className="relative flex flex-col items-center justify-center w-10 h-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00CDB4] to-teal-300 rounded-full shadow-[0_4px_14px_rgba(0,205,180,0.4)]"></div>
              <svg className="absolute w-5 h-5 text-white z-10 -ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <rect x="5" y="2" width="14" height="20" rx="3" ry="3" />
              </svg>
              <svg className="absolute w-3.5 h-3.5 text-white z-20 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-[11px] tracking-[0.2em] text-gray-400 uppercase selection:bg-teal-100">Creator</span>
              <div className="font-black text-xl tracking-tight leading-none mt-0.5">
                <span className="text-[#00CDB4]">Gear</span>
                <span className="text-[#1d1d1f] ml-1">Hub</span>
              </div>
            </div>
          </div>
          <button onClick={() => setIsMenuOpen(false)} className="lg:hidden p-2 -mr-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <nav className="p-4 flex-1 overflow-y-auto space-y-1 custom-scrollbar">
          {filteredCollections.map((collection, idx) => (
            <button
              key={`drawer-${collection.id}`}
              onClick={() => {
                setIsMenuOpen(false);
                setTimeout(() => {
                  document.getElementById(collection.id)?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="w-full group flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 text-gray-600 hover:text-blue-700 transition-all duration-300 border border-transparent hover:border-blue-100/50 text-left"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 group-hover:bg-white text-gray-400 group-hover:text-blue-600 font-bold text-sm shadow-sm border border-gray-100 group-hover:border-blue-200 group-hover:shadow-[0_4px_12px_rgba(37,99,235,0.1)] transition-all">
                {idx + 1}
              </div>
              <span className="font-semibold text-[15px]">{collection.title}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-h-screen">
        {/* Header/Nav */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-0 lg:h-16 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full lg:w-auto">
              <div className="flex items-center gap-6 lg:hidden">
                <button 
                  onClick={() => setIsMenuOpen(true)}
                  className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Menu className="w-6 h-6 text-gray-700" />
                </button>
                <div className="flex items-center gap-2.5">
                  <div className="relative flex flex-col items-center justify-center w-8 h-8">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#00CDB4] to-teal-300 rounded-full shadow-[0_2px_10px_rgba(0,205,180,0.3)]"></div>
                    <svg className="absolute w-4 h-4 text-white z-10 -ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    </svg>
                    <svg className="absolute w-3 h-3 text-white z-20 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="font-bold text-[9px] tracking-[0.2em] text-gray-400 uppercase">Creator</span>
                    <div className="font-black text-lg tracking-tight leading-none mt-0.5">
                      <span className="text-[#00CDB4]">Gear</span>
                      <span className="text-[#1d1d1f] ml-1">Hub</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="w-full lg:flex-1 lg:max-w-md relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-11 pr-4 py-2.5 lg:py-2 border border-gray-200 rounded-2xl lg:rounded-xl leading-5 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 sm:text-sm transition-all duration-300 shadow-sm shadow-black/5"
                placeholder="Search products, gear, keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Header Menu */}
            <nav className="hidden lg:flex items-center gap-6">
              <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Home</a>
              <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({behavior: 'smooth'}); }} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">About</a>
              <a href="https://wa.me/+919664157830" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Contact</a>
            </nav>
          </div>
        </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-24 pb-20 sm:pt-36 sm:pb-32 text-center px-4">
        {/* Subtle background circles for that Apple-like polished feel */}
        <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-40">
          <div className="w-[800px] h-[800px] bg-gradient-to-tr from-slate-100 to-slate-50 rounded-full blur-3xl transform translate-y-1/4"></div>
        </div>
        
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-slate-900 text-white text-[11px] font-bold tracking-[0.2em] uppercase mb-8 shadow-md">
            Top Picks for 2026
          </span>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Best Budget Creator Setups{" "}
            <span className="text-slate-400 block sm:inline">(Under $100)</span>
          </h1>
          <p className="text-xl sm:text-2xl text-slate-500 mb-14 max-w-2xl font-medium leading-relaxed">
            Upgrade your content with affordable gear that actually works
          </p>
          <button 
            onClick={scrollToCollections}
            className="flex items-center gap-3 bg-slate-900 hover:bg-black text-white font-bold text-lg px-10 py-5 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-slate-900/20 mb-24"
          >
            Explore Setups
            <ArrowDown className="w-5 h-5 animate-bounce mt-1" />
          </button>

          {/* Featured Visual Grid - Replaces static image */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-5xl mx-auto">
            {/* Ring Light */}
            <div 
              onClick={() => scrollToProduct('Ring Light')}
              className="bg-white/80 backdrop-blur-md border border-slate-100 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-slate-200/50 flex flex-col items-center transition-all hover:-translate-y-2 duration-400 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-600 mb-5 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb strokeWidth={2} className="w-8 h-8" />
              </div>
              <span className="font-bold text-slate-900 text-lg">Ring Light</span>
              <span className="text-sm font-medium text-slate-500 mt-1">Starting at $19</span>
            </div>
            
            {/* Mic */}
            <div 
              onClick={() => scrollToProduct('Creator Mic')}
              className="bg-white/80 backdrop-blur-md border border-slate-100 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-slate-200/50 flex flex-col items-center transition-all hover:-translate-y-2 duration-400 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-600 mb-5 group-hover:scale-110 transition-transform duration-300">
                <Mic strokeWidth={2} className="w-8 h-8" />
              </div>
              <span className="font-bold text-slate-900 text-lg">Creator Mic</span>
              <span className="text-sm font-medium text-slate-500 mt-1">Starting at $35</span>
            </div>

            {/* Tripod */}
            <div 
              onClick={() => scrollToProduct('Pro Tripods')}
              className="bg-white/80 backdrop-blur-md border border-slate-100 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-slate-200/50 flex flex-col items-center transition-all hover:-translate-y-2 duration-400 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-600 mb-5 group-hover:scale-110 transition-transform duration-300">
                <Camera strokeWidth={2} className="w-8 h-8" />
              </div>
              <span className="font-bold text-slate-900 text-lg">Pro Tripods</span>
              <span className="text-sm font-medium text-slate-500 mt-1">Starting at $25</span>
            </div>

            {/* Phone Setup */}
            <div 
              onClick={() => scrollToProduct('Phone Mounts')}
              className="bg-white/80 backdrop-blur-md border border-slate-100 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-slate-200/50 flex flex-col items-center transition-all hover:-translate-y-2 duration-400 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-600 mb-5 group-hover:scale-110 transition-transform duration-300">
                <Smartphone strokeWidth={2} className="w-8 h-8" />
              </div>
              <span className="font-bold text-slate-900 text-lg">Phone Mounts</span>
              <span className="text-sm font-medium text-slate-500 mt-1">Starting at $15</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustSection />

      {/* Boards / Collections */}
      <main id="boards" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 space-y-40">
        {filteredCollections.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No products found for "{searchQuery}"</p>
          </div>
        ) : (
          filteredCollections.map((collection, idx) => (
          <section key={collection.id} id={collection.id} className="scroll-mt-32 lg:scroll-mt-32">
            <div className="mb-14 text-center sm:text-left">
              <div className="flex items-center gap-4 justify-center sm:justify-start mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100/50 text-blue-700 font-bold text-lg shadow-sm border border-blue-200/50">
                  {idx + 1}
                </span>
                <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                  {collection.title}
                </h2>
              </div>
              <p className="text-xl text-slate-500 max-w-3xl leading-relaxed sm:ml-14">
                {collection.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 sm:gap-10">
              {collection.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
          ))
        )}
      </main>

      {/* About Section */}
      <section id="about" className="bg-blue-50/50 py-24 px-4 mt-12 border-t border-blue-100/50 scroll-mt-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] mb-6">
            About Creator Gear Hub
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We help beginners find budget-friendly creator setups and tools for YouTube, TikTok, and content creation.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="font-bold text-xl tracking-tight text-gray-300 mb-4">
            Creator Gear Hub
          </div>
          <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
            Disclaimer: This page contains affiliate links. We may earn a commission at no extra cost to you when you purchase through these links. Prices and availability are subject to change on Amazon.
          </p>
          <div className="mt-8 text-xs text-gray-300">
            &copy; {new Date().getFullYear()} Creator Gear Hub. All rights reserved.
          </div>
        </div>
      </footer>
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/+919664157830" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2.5 bg-[#25D366] text-white px-5 py-3.5 md:py-4 md:px-6 rounded-full shadow-xl shadow-green-500/20 hover:scale-105 hover:bg-[#20bd5a] transition-all duration-300 pointer-events-auto"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="font-semibold text-base md:inline hidden tracking-wide">Chat with us</span>
      </a>
      <Analytics />
      </div>
    </div>
  );
}
