import { ShoppingCart, Heart, Search, Menu, User, Instagram, Twitter, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-black tracking-tighter text-black">LUXE.</h1>
            <div className="hidden md:flex gap-6 text-sm font-medium uppercase tracking-wider text-gray-600">
              <a href="#" className="hover:text-black transition-colors">Shop</a>
              <a href="#" className="hover:text-black transition-colors">Collections</a>
              <a href="#" className="hover:text-black transition-colors">Stories</a>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <Search className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
            <User className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
            <div className="relative">
              <ShoppingCart className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </div>
            <Menu className="w-5 h-5 md:hidden" />
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2070" 
          className="w-full h-full object-cover brightness-75"
          alt="Hero"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <span className="inline-block px-4 py-1 border border-white/30 backdrop-blur-sm rounded-full text-xs font-semibold tracking-widest uppercase mb-6">
            New Arrival 2024
          </span>
          <h2 className="text-6xl md:text-8xl font-bold leading-tight mb-8">
            Define Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">Elegance.</span>
          </h2>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-black hover:text-white transition-all duration-300">
              Shop Now
            </button>
            <button className="px-8 py-4 border border-white/50 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all duration-300">
              Explore
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProductCard = ({ image, title, price, category }: any) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden aspect-[3/4] mb-4 bg-gray-100">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors" />
        <button className="absolute bottom-4 left-4 right-4 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          Add to Cart
        </button>
        <button className="absolute top-4 right-4 p-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className="w-4 h-4" />
        </button>
      </div>
      <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">{category}</p>
      <h3 className="font-medium text-gray-900 group-hover:underline">{title}</h3>
      <p className="text-sm font-bold mt-1">${price}</p>
    </motion.div>
  );
};

const FeaturedProducts = () => {
  const products = [
    { id: 1, title: 'Tailored Blazer', price: '299', category: 'Outerwear', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1000' },
    { id: 2, title: 'Silk Slip Dress', price: '185', category: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1000' },
    { id: 3, title: 'Cashmere Knit', price: '240', category: 'Knitwear', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=1000' },
    { id: 4, title: 'Leather Boots', price: '450', category: 'Footwear', image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=1000' },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">The Essentials</h2>
          <p className="text-gray-500 mt-2">Selected pieces for your seasonal wardrobe.</p>
        </div>
        <button className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1">View All</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
};

const PromoSection = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="relative h-[600px] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-12 text-white">
            <h3 className="text-4xl font-bold mb-4">Summer <br /> Collection</h3>
            <button className="w-fit border-b-2 border-white pb-1 text-sm font-bold uppercase tracking-widest">Discover</button>
          </div>
        </div>
        <div className="relative h-[600px] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-12 text-white">
            <h3 className="text-4xl font-bold mb-4">Luxury <br /> Accessories</h3>
            <button className="w-fit border-b-2 border-white pb-1 text-sm font-bold uppercase tracking-widest">Shop Now</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-black tracking-tighter mb-6">LUXE.</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Curating the world's finest luxury apparel since 1994. Quality, sustainability, and timeless design.
            </p>
            <div className="flex gap-4">
              <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Shopping</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Men</li>
              <li className="hover:text-white cursor-pointer transition-colors">Women</li>
              <li className="hover:text-white cursor-pointer transition-colors">Accessories</li>
              <li className="hover:text-white cursor-pointer transition-colors">Sale</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Our Story</li>
              <li className="hover:text-white cursor-pointer transition-colors">Sustainability</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
              <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Join our list for exclusive releases.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm flex-grow focus:outline-none focus:border-white transition-colors"
              />
              <button className="bg-white text-black px-6 font-bold uppercase text-[10px] tracking-widest">Join</button>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          <p>© 2024 LUXE. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased text-black">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <PromoSection />
        <section className="py-24 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-16">
               <h2 className="text-5xl font-black mb-4">Quality Matters.</h2>
               <p className="text-gray-500 max-w-xl mx-auto">We source the finest materials from across the globe to ensure your pieces last a lifetime.</p>
             </div>
             <div className="flex flex-wrap justify-center gap-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Vogue_Logo.svg/1200px-Vogue_Logo.svg.png" className="h-6" alt="Logo" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Elle_magazine_logo.svg/1200px-Elle_magazine_logo.svg.png" className="h-6" alt="Logo" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/GQ_logo.svg/2560px-GQ_logo.svg.png" className="h-6" alt="Logo" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Bazaar_logo.svg/1200px-Bazaar_logo.svg.png" className="h-6" alt="Logo" />
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
