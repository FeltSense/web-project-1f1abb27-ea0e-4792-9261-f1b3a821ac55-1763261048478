import Image from 'next/image';

export default function Testimonials() {
  return (
    <section className="relative bg-gradient-to-b from-stone-50 to-white py-24 md:py-32 overflow-hidden">
  {/* Subtle background pattern */}
  <div className="absolute inset-0 opacity-[0.02]">
    <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '32px 32px'}}></div>
  </div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
    {/* Section header */}
    <div className="text-center mb-16 md:mb-20">
      <div className="inline-block mb-4">
        <div className="flex items-center gap-2 text-sm tracking-[0.3em] text-stone-400 uppercase">
          <span className="w-8 h-[1px] bg-stone-300"></span>
          <span>Client Stories</span>
          <span className="w-8 h-[1px] bg-stone-300"></span>
        </div>
      </div>
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-4">
        Styled to Perfection
      </h2>
      <p className="text-stone-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        Real women, real transformations. Discover how our curated collections and personal styling have elevated their wardrobes.
      </p>
    </div>

    {/* Testimonials grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
      {/* Testimonial 1 */}
      <div className="group relative">
        <div className="bg-white p-8 md:p-10 rounded-sm shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100 h-full flex flex-col">
          {/* Quote icon */}
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>
          
          <div className="mb-6">
            <div className="flex gap-1 mb-5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <p className="text-stone-700 leading-relaxed text-[15px] mb-6">
              "I found the perfect capsule wardrobe for my new corporate role. The stylist helped me select 12 pieces that mix into 40+ outfits. I went from spending 30 minutes each morning deciding what to wear to just 5 minutes. The silk blouses and tailored trousers have become my signature look."
            </p>
          </div>

          <div className="mt-auto flex items-center gap-4 pt-6 border-t border-stone-100">
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-stone-100">
              <Image 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" 
                alt="Sarah Mitchell"
                width={56}
                height={56}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <h4 className="font-medium text-stone-900 text-sm mb-0.5">Sarah Mitchell</h4>
              <p className="text-stone-500 text-xs tracking-wide">Marketing Director, NYC</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 2 - Featured (slightly larger) */}
      <div className="group relative md:col-span-2 lg:col-span-1">
        <div className="bg-stone-900 p-8 md:p-10 rounded-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col relative overflow-hidden">
          {/* Elegant corner accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400/10 to-transparent"></div>
          
          <div className="mb-6 relative z-10">
            <div className="flex gap-1 mb-5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <p className="text-stone-100 leading-relaxed text-[15px] mb-6">
              "The wedding guest styling consultation was a game-changer. I had 5 weddings in one summer and was panicking. My stylist created a versatile plan with 3 dresses that could be accessorized differently. Saved me $2,000+ and got compliments at every event. The blush midi dress with different jewelry was worn to 3 weddings!"
            </p>
          </div>

          <div className="mt-auto flex items-center gap-4 pt-6 border-t border-stone-700 relative z-10">
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-amber-400/30">
              <Image 
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop" 
                alt="Elena Rodriguez"
                width={56}
                height={56}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <h4 className="font-medium text-white text-sm mb-0.5">Elena Rodriguez</h4>
              <p className="text-stone-400 text-xs tracking-wide">Event Planner, Miami</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="group relative md:col-span-2 lg:col-span-1">
        <div className="bg-white p-8 md:p-10 rounded-sm shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100 h-full flex flex-col">
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>
          
          <div className="mb-6">
            <div className="flex gap-1 mb-5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <p className="text-stone-700 leading-relaxed text-[15px] mb-6">
              "Post-baby body confidence was low until I discovered their petite collection. The high-waisted trousers and structured blazers gave me back my power look. Within 3 months of working with my stylist, I rebuilt my entire professional wardrobe. Now I feel like myself again – just an elevated version."
            </p>
          </div>

          <div className="mt-auto flex items-center gap-4 pt-6 border-t border-stone-100">
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-stone-100">
              <Image 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop" 
                alt="Jessica Chen"
                width={56}
                height={56}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <h4 className="font-medium text-stone-900 text-sm mb-0.5">Jessica Chen</h4>
              <p className="text-stone-500 text-xs tracking-wide">Tech Entrepreneur, San Francisco</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 4 */}
      <div className="group relative">
        <div className="bg-white p-8 md:p-10 rounded-sm shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100 h-full flex flex-col">
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>
          
          <div className="mb-6">
            <div className="flex gap-1 mb-5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <p className="text-stone-700 leading-relaxed text-[15px] mb-6">
              "The seasonal wardrobe refresh service is brilliant. Every quarter, I get 8-10 curated pieces that work with what I already own. It&apos;s like having a personal shopper who actually knows my style. This spring&apos;s linen collection elevated my weekend wardrobe completely. Worth every penny of the $800 styling fee."
            </p>
          </div>

          <div className="mt-auto flex items-center gap-4 pt-6 border-t border-stone-100">
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-stone-100">
              <Image 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" 
                alt="Michael Anderson"
                width={56}
                height={56}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <h4 className="font-medium text-stone-900 text-sm mb-0.5">Olivia Thompson</h4>
              <p className="text-stone-500 text-xs tracking-wide">Architect, Chicago</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom CTA */}
    <div className="text-center mt-16 md:mt-20">
      <p className="text-stone-600 mb-6 text-lg">Ready to transform your wardrobe?</p>
      <button className="group inline-flex items-center gap-3 bg-stone-900 text-white px-8 py-4 rounded-sm hover:bg-stone-800 transition-all duration-300 text-sm tracking-wider uppercase">
        Book Your Style Consultation
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</section>
  );
}