export default function SeraedaWebsite() {
  const products = [
    {
      name: 'Noir Phantom',
      price: '$240',
      category: 'Shield Frame',
      image:
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Velour Eclipse',
      price: '$280',
      category: 'Luxury Oval',
      image:
        'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Azure Obsidian',
      price: '$260',
      category: 'Editorial Frame',
      image:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const campaigns = [
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop',
  ];

  return (
    <div className="bg-[#060816] text-white min-h-screen overflow-x-hidden selection:bg-fuchsia-500/40 font-sans">
      {/* BACKGROUND GLOW */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-fuchsia-500/20 blur-[160px] rounded-full animate-pulse" />
        <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* NAV */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
          <div>
            <h1 className="text-2xl tracking-[0.4em] font-light">SERAEDA</h1>
            <p className="text-[10px] tracking-[0.5em] text-white/50 mt-1">
              LUXURY EYEWEAR
            </p>
          </div>

          <div className="hidden md:flex gap-10 uppercase tracking-[0.25em] text-sm text-white/70">
            <a href="#home" className="hover:text-fuchsia-300 transition-all duration-300">
              Home
            </a>
            <a href="#shop" className="hover:text-blue-300 transition-all duration-300">
              Shop
            </a>
            <a href="#campaign" className="hover:text-purple-300 transition-all duration-300">
              Campaign
            </a>
            <a href="#contact" className="hover:text-white transition-all duration-300">
              Contact
            </a>
          </div>

          <button className="bg-white/10 border border-white/10 px-5 py-3 rounded-full text-sm tracking-[0.2em] uppercase backdrop-blur-xl hover:bg-white hover:text-black transition-all duration-300">
            Cart (0)
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#090b18]/70 to-[#060816]" />

        <div className="relative z-10 text-center max-w-5xl">
          <p className="uppercase tracking-[0.6em] text-sm text-blue-200/80 mb-6">
            Cinematic Luxury Eyewear
          </p>

          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-light leading-none tracking-[0.18em] mb-8 bg-gradient-to-r from-white via-fuchsia-200 to-blue-200 bg-clip-text text-transparent">
            SERAEDA
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-2xl text-white/70 leading-relaxed mb-12">
            Precision-crafted silhouettes infused with midnight tones, editorial elegance, and futuristic energy.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button className="px-10 py-5 rounded-full bg-gradient-to-r from-blue-500 to-fuchsia-500 uppercase tracking-[0.25em] text-sm shadow-2xl hover:scale-105 transition-all duration-500">
              Shop Collection
            </button>

            <button className="px-10 py-5 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl uppercase tracking-[0.25em] text-sm hover:bg-white hover:text-black transition-all duration-500">
              Watch Campaign
            </button>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/20 to-blue-500/20 blur-3xl rounded-[3rem]" />

            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop"
              className="relative rounded-[3rem] h-[700px] object-cover w-full border border-white/10 shadow-[0_0_80px_rgba(99,102,241,0.25)]"
            />
          </div>

          <div>
            <p className="uppercase tracking-[0.5em] text-sm text-fuchsia-200/70 mb-5">
              The Vision
            </p>

            <h2 className="text-5xl md:text-7xl font-light leading-tight mb-8">
              Dark luxury with a futuristic soul.
            </h2>

            <p className="text-white/70 text-lg leading-relaxed mb-8">
              SERAEDA merges fashion editorial aesthetics with modern masculine energy. Every frame is engineered to feel cinematic, confident, and elevated.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[2rem] p-8 hover:-translate-y-2 transition-all duration-500">
                <h3 className="text-4xl font-light mb-3 text-blue-200">UV400</h3>
                <p className="text-white/60">Premium lens protection with luxury finishing.</p>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[2rem] p-8 hover:-translate-y-2 transition-all duration-500">
                <h3 className="text-4xl font-light mb-3 text-fuchsia-200">Luxury</h3>
                <p className="text-white/60">Editorial-inspired silhouettes and statement design.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="shop" className="py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-8 mb-16">
            <div>
              <p className="uppercase tracking-[0.5em] text-sm text-blue-200/60 mb-5">
                Featured Collection
              </p>

              <h2 className="text-5xl md:text-7xl font-light">
                Signature Frames
              </h2>
            </div>

            <button className="border border-white/15 bg-white/5 backdrop-blur-xl rounded-full px-8 py-4 uppercase tracking-[0.25em] text-sm hover:bg-white hover:text-black transition-all duration-300">
              View All
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {products.map((product, index) => (
              <div
                key={index}
                className="group rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl hover:-translate-y-3 transition-all duration-700 shadow-[0_0_50px_rgba(168,85,247,0.08)]"
              >
                <div className="overflow-hidden h-[520px] relative">
                  <img
                    src={product.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80" />

                  <div className="absolute top-5 right-5 bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em]">
                    New
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-5 gap-4">
                    <div>
                      <p className="uppercase tracking-[0.25em] text-xs text-white/40 mb-2">
                        {product.category}
                      </p>

                      <h3 className="text-3xl font-light">{product.name}</h3>
                    </div>

                    <p className="text-fuchsia-200 tracking-[0.15em]">{product.price}</p>
                  </div>

                  <p className="text-white/60 leading-relaxed mb-8">
                    Crafted for elevated presence with cinematic detailing and luxury UV protection.
                  </p>

                  <div className="flex gap-4">
                    <button className="flex-1 py-4 rounded-full bg-gradient-to-r from-blue-500 to-fuchsia-500 uppercase tracking-[0.2em] text-sm hover:scale-[1.02] transition-all duration-300">
                      Add To Cart
                    </button>

                    <button className="px-6 py-4 rounded-full border border-white/15 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 text-sm uppercase tracking-[0.2em]">
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT DETAIL PREVIEW */}
      <section className="py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-2xl grid lg:grid-cols-2">
          <div className="relative min-h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1400&auto=format&fit=crop"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div className="p-10 md:p-16 flex flex-col justify-center">
            <p className="uppercase tracking-[0.4em] text-sm text-fuchsia-200/70 mb-5">
              Product Detail
            </p>

            <h2 className="text-5xl md:text-6xl font-light mb-6">
              Midnight Phantom
            </h2>

            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Sculpted matte-black titanium frames infused with violet lens gradients and editorial-inspired geometry.
            </p>

            <div className="flex gap-6 mb-10 flex-wrap">
              <div className="px-5 py-3 rounded-full bg-white/5 border border-white/10">
                Titanium Frame
              </div>
              <div className="px-5 py-3 rounded-full bg-white/5 border border-white/10">
                UV400 Lens
              </div>
              <div className="px-5 py-3 rounded-full bg-white/5 border border-white/10">
                Luxury Finish
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              <p className="text-4xl text-blue-200">$320</p>

              <button className="px-10 py-5 rounded-full bg-gradient-to-r from-blue-500 to-fuchsia-500 uppercase tracking-[0.25em] text-sm hover:scale-105 transition-all duration-300">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM CAMPAIGN */}
      <section id="campaign" className="py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.5em] text-sm text-blue-200/60 mb-5">
              Editorial Campaign
            </p>

            <h2 className="text-5xl md:text-7xl font-light mb-6">
              Built for social impact.
            </h2>

            <p className="text-white/60 max-w-3xl mx-auto text-lg leading-relaxed">
              A luxury visual identity inspired by fashion editorials, nightlife photography, and cinematic streetwear campaigns.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {campaigns.map((image, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-2xl"
              >
                <div className="overflow-hidden h-[600px] relative">
                  <img
                    src={image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                    <div>
                      <p className="uppercase tracking-[0.25em] text-xs text-white/50 mb-2">
                        @seraeda
                      </p>
                      <h3 className="text-2xl font-light">Campaign Visual</h3>
                    </div>

                    <button className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 hover:bg-white hover:text-black transition-all duration-300">
                      ↗
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-28 px-6 md:px-10">
        <div className="max-w-5xl mx-auto text-center bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[3rem] p-10 md:p-20">
          <p className="uppercase tracking-[0.5em] text-sm text-fuchsia-200/70 mb-6">
            Join SERAEDA
          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-tight mb-8">
            Enter the next era of luxury.
          </h2>

          <p className="text-white/60 text-lg max-w-3xl mx-auto leading-relaxed mb-12">
            Receive exclusive drops, campaign access, and members-only product launches.
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input
              placeholder="Enter your email"
              className="flex-1 bg-black/20 border border-white/10 px-6 py-5 rounded-full outline-none backdrop-blur-xl"
            />

            <button className="px-10 py-5 rounded-full bg-gradient-to-r from-blue-500 to-fuchsia-500 uppercase tracking-[0.25em] text-sm hover:scale-105 transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="px-6 md:px-10 py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div>
            <h2 className="text-2xl tracking-[0.4em] mb-5">SERAEDA</h2>
            <p className="text-white/50 leading-relaxed">
              Luxury eyewear built with cinematic precision and modern masculine energy.
            </p>
          </div>

          <div>
            <h3 className="uppercase tracking-[0.25em] text-sm text-white/40 mb-5">
              Shop
            </h3>
            <div className="space-y-3 text-white/70">
              <p>New Arrivals</p>
              <p>Signature Frames</p>
              <p>Editorial Collection</p>
            </div>
          </div>

          <div>
            <h3 className="uppercase tracking-[0.25em] text-sm text-white/40 mb-5">
              Brand
            </h3>
            <div className="space-y-3 text-white/70">
              <p>About</p>
              <p>Campaigns</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h3 className="uppercase tracking-[0.25em] text-sm text-white/40 mb-5">
              Social
            </h3>
            <div className="space-y-3 text-white/70">
              <p>Instagram</p>
              <p>TikTok</p>
              <p>Pinterest</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between gap-4 text-white/30 text-sm">
          <p>© 2026 SERAEDA. All rights reserved.</p>
          <p>Luxury Eyewear • Editorial Inspired • Cinematic Design</p>
        </div>
      </footer>
    </div>
  );
}
