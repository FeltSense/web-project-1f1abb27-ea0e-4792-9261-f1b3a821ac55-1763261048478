import Image from 'next/image';

export default function Services() {
  return (
    <section className="relative bg-[#FAFAF9] py-24 md:py-32 overflow-hidden">
  {/* Decorative elements */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-rose-50 to-transparent rounded-full blur-3xl opacity-60" />
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-50 to-transparent rounded-full blur-3xl opacity-40" />
  
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    {/* Section header */}
    <div className="text-center mb-20">
      <div className="inline-block mb-4">
        <span className="text-xs tracking-[0.3em] uppercase text-neutral-500 font-light">Our Services</span>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-neutral-900 mb-6 tracking-tight">
        Curated for <span className="italic font-serif">You</span>
      </h2>
      <p className="text-lg text-neutral-600 max-w-2xl mx-auto font-light leading-relaxed">
        Experience personalized fashion curation that celebrates your unique style and elevates every occasion
      </p>
    </div>

    {/* Services grid - Asymmetric layout */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
      {/* Featured service - spans more columns */}
      <div className="lg:col-span-7 group cursor-pointer">
        <div className="relative h-[400px] md:h-[500px] overflow-hidden bg-neutral-100">
          <Image 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=800&fit=crop"
            width={1200}
            height={800}
            alt="Hand-curated designer collections"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          {/* Content overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-white/60" />
              <span className="text-xs tracking-[0.2em] uppercase font-light">01</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">
              Designer Collections
            </h3>
            <p className="text-white/90 font-light leading-relaxed max-w-xl mb-6">
              Hand-curated designer collections from emerging and established fashion houses. Each piece is carefully selected to offer timeless elegance and contemporary edge.
            </p>
            <div className="flex items-center gap-2 text-sm tracking-wide group-hover:gap-4 transition-all duration-300">
              <span className="font-light">Explore Collections</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Service 2 */}
      <div className="lg:col-span-5 group cursor-pointer">
        <div className="relative h-[400px] md:h-[500px] overflow-hidden bg-neutral-100">
          <Image 
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&h=1000&fit=crop"
            width={800}
            height={1000}
            alt="Personalized styling consultations"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/30 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-[1px] bg-white/60" />
              <span className="text-xs tracking-[0.2em] uppercase font-light">02</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-light mb-3 tracking-tight">
              Style Consultations
            </h3>
            <p className="text-white/85 text-sm font-light leading-relaxed mb-4">
              Personalized styling consultations tailored to your lifestyle and preferences. Discover your signature look.
            </p>
            <div className="flex items-center gap-2 text-sm tracking-wide group-hover:gap-4 transition-all duration-300">
              <span className="font-light">Book Session</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom row services */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Service 3 */}
      <div className="group cursor-pointer">
        <div className="relative h-[350px] overflow-hidden bg-neutral-100">
          <Image 
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&h=700&fit=crop"
            width={900}
            height={700}
            alt="Lookbook galleries"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rose-900/75 via-rose-900/25 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-[1px] bg-white/60" />
              <span className="text-xs tracking-[0.2em] uppercase font-light">03</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-light mb-3 tracking-tight">
              Lookbook Galleries
            </h3>
            <p className="text-white/85 text-sm font-light leading-relaxed mb-4">
              Exclusive lookbook galleries with shoppable styled outfits. Get inspired by complete looks curated by our team.
            </p>
            <div className="flex items-center gap-2 text-sm tracking-wide group-hover:gap-4 transition-all duration-300">
              <span className="font-light">View Lookbooks</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Service 4 */}
      <div className="group cursor-pointer">
        <div className="relative h-[350px] overflow-hidden bg-neutral-100">
          <Image 
            src="https://images.unsplash.com/photo-1558769132-cb1aea1c8b1e?w=900&h=700&fit=crop"
            width={900}
            height={700}
            alt="Expert styling tips"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-900/75 via-amber-900/25 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-[1px] bg-white/60" />
              <span className="text-xs tracking-[0.2em] uppercase font-light">04</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-light mb-3 tracking-tight">
              Styling Expertise
            </h3>
            <p className="text-white/85 text-sm font-light leading-relaxed mb-4">
              Expert styling tips and trend forecasts from fashion professionals. Stay ahead of trends with insider knowledge.
            </p>
            <div className="flex items-center gap-2 text-sm tracking-wide group-hover:gap-4 transition-all duration-300">
              <span className="font-light">Read Tips</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom CTA */}
    <div className="mt-20 text-center">
      <div className="inline-flex flex-col items-center gap-6 p-12 bg-white/60 backdrop-blur-sm border border-neutral-200/50 rounded-sm">
        <p className="text-neutral-700 font-light text-lg max-w-2xl leading-relaxed">
          Not sure where to start? Let our stylists guide you through a personalized fashion journey
        </p>
        <button className="group relative px-10 py-4 bg-neutral-900 text-white tracking-[0.1em] text-sm uppercase font-light overflow-hidden transition-all duration-300 hover:bg-neutral-800">
          <span className="relative z-10">Schedule Consultation</span>
          <div className="absolute inset-0 bg-gradient-to-r from-rose-900/20 to-amber-900/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
        </button>
      </div>
    </div>
  </div>
</section>
  );
}