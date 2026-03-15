import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';

export const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <PageTransition>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <motion.img
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2070"
              alt="Fashion Hero"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
          
          <div className="relative z-10 text-center px-4 flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white tracking-tighter mb-6"
            >
              PASHION
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-lg md:text-xl text-white/90 font-light tracking-wide mb-10 max-w-2xl"
            >
              Redefining modern elegance. Discover our new collection of timeless pieces designed for the contemporary wardrobe.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <Link
                to="/shop"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 group"
              >
                Shop Collection
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Marquee */}
        <div className="bg-black text-white py-4 overflow-hidden flex whitespace-nowrap">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex text-sm font-bold uppercase tracking-widest"
          >
            {[...Array(10)].map((_, i) => (
              <span key={i} className="mx-8">
                NEW ARRIVALS • SUSTAINABLE MATERIALS • FREE SHIPPING OVER $200 • 
              </span>
            ))}
          </motion.div>
        </div>

        {/* Featured Categories */}
        <section className="py-24 bg-zinc-50">
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-gray-900 mb-4">Curated Collections</h2>
                <p className="text-gray-500 max-w-xl">Explore our carefully selected pieces designed to elevate your everyday style.</p>
              </div>
              <Link to="/collections" className="hidden md:flex items-center text-sm font-bold uppercase tracking-widest hover:text-gray-600 transition-colors">
                View All <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'Essentials', image: 'https://images.unsplash.com/photo-1434389678369-184bf38b222b?auto=format&fit=crop&q=80&w=800' },
                { title: 'Outerwear', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800' },
                { title: 'Accessories', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800' }
              ].map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="group relative aspect-[4/5] overflow-hidden bg-gray-200 cursor-pointer"
                >
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-3xl font-serif font-bold text-white tracking-wide">{category.title}</h3>
                  </div>
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm font-bold uppercase tracking-widest border-b border-white pb-1">Shop Now</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="py-24">
          <div className="container mx-auto px-4 md:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-gray-900 mb-4">New Arrivals</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">The latest additions to our collection, featuring premium materials and contemporary silhouettes.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <Link
                to="/shop"
                className="inline-block border border-black px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors duration-300"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section className="py-24 bg-zinc-900 text-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative aspect-[3/4] lg:aspect-square overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1000"
                  alt="Brand Story"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-xl"
              >
                <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-8">The Pashion Philosophy</h2>
                <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                  We believe that true style is timeless. Our garments are crafted with meticulous attention to detail, using only the finest sustainable materials to ensure longevity and comfort.
                </p>
                <p className="text-zinc-400 text-lg leading-relaxed mb-10">
                  Every piece in our collection is designed to be a versatile staple in your wardrobe, seamlessly transitioning from season to season.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center text-sm font-bold uppercase tracking-widest border-b border-white pb-1 hover:text-zinc-300 hover:border-zinc-300 transition-colors"
                >
                  Read Our Story <ArrowRight size={16} className="ml-2" />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
