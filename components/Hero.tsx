import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
  {/* Background Image with Overlay */}
  <div className="absolute inset-0 z-0">
    <Image 
      src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
      fill
      alt="Elegant fashion boutique showcase"
      className="object-cover object-center"
      priority
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
  </div>

  {/* Content Container */}
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="min-h-screen flex items-center">
      <div className="w-full lg:w-2/3 xl:w-1/2 py-20 lg:py-32">
        
        {/* Season Badge */}
        <div className="inline-flex items-center gap-2 mb-6 group cursor-default">
          <span className="h-px w-8 bg-white/60 group-hover:w-12 transition-all duration-500"></span>
          <span className="text-xs tracking-[0.3em] text-white/90 uppercase font-light">
            Spring/Summer 2024
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white mb-6 leading-[1.1] tracking-tight">
          Curated
          <span className="block font-serif italic text-amber-100/90">Elegance</span>
          <span className="block text-4xl sm:text-5xl lg:text-6xl mt-2 text-white/80">
            for the Modern Woman
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-xl leading-relaxed font-light">
          Discover hand-selected designer pieces that define your unique style. 
          From emerging talents to established houses, each collection tells a story.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <button 
            className="group relative px-10 py-4 bg-white text-black font-light tracking-wide uppercase text-sm overflow-hidden transition-all duration-300 hover:bg-amber-50"
            onClick={() => {}}
          >
            <span className="relative z-10">Explore Collection</span>
            <span className="absolute inset-0 border border-white/20 translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300"></span>
          </button>
          
          <button 
            className="group px-10 py-4 bg-transparent text-white font-light tracking-wide uppercase text-sm border border-white/40 hover:bg-white/10 hover:border-white transition-all duration-300"
            onClick={() => {}}
          >
            <span className="inline-flex items-center gap-2">
              Book Consultation
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap gap-3">
          <div className="group flex items-center gap-2 px-5 py-3 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-default">
            <svg className="w-5 h-5 text-amber-200/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span className="text-sm text-white/90 font-light">Curated Collections</span>
          </div>
          
          <div className="group flex items-center gap-2 px-5 py-3 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-default">
            <svg className="w-5 h-5 text-amber-200/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-sm text-white/90 font-light">Personal Styling</span>
          </div>
          
          <div className="group flex items-center gap-2 px-5 py-3 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-default">
            <svg className="w-5 h-5 text-amber-200/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm text-white/90 font-light">Lookbook Gallery</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Scroll Indicator */}
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-3 animate-bounce">
    <span className="text-xs text-white/60 uppercase tracking-widest font-light">Scroll</span>
    <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent"></div>
  </div>

  {/* Decorative Elements */}
  <div className="absolute top-1/4 right-8 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl"></div>
  <div className="absolute bottom-1/4 left-8 w-96 h-96 bg-rose-400/5 rounded-full blur-3xl"></div>
</section>
  );
}