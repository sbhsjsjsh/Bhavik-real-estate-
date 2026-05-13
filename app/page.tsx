'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Search, 
  Menu, 
  X, 
  ArrowRight,
  Phone,
  Mail,
  Home,
  CheckCircle2,
  Key
} from 'lucide-react';

const BLUR_DATA_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

const properties = [
  {
    id: 1,
    title: 'Modern 4 BHK Villa',
    location: 'Bandra West, Mumbai',
    price: '₹15.5 Cr',
    beds: 4,
    baths: 4,
    sqft: '4,200',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=60&w=600'
  },
  {
    id: 2,
    title: 'Luxury 3 BHK Flat',
    location: 'DLF Phase 5, Gurugram',
    price: '₹8.5 Cr',
    beds: 3,
    baths: 3,
    sqft: '2,800',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=60&w=600'
  },
  {
    id: 3,
    title: 'Independent Bungalow',
    location: 'Jubilee Hills, Hyderabad',
    price: '₹22.0 Cr',
    beds: 5,
    baths: 6,
    sqft: '6,500',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=60&w=600'
  },
  {
    id: 4,
    title: 'Premium 3 BHK Apartment',
    location: 'Indiranagar, Bengaluru',
    price: '₹4.2 Cr',
    beds: 3,
    baths: 3,
    sqft: '2,100',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=60&w=600'
  },
  {
    id: 5,
    title: 'Sea-facing Penthouse',
    location: 'Worli, Mumbai',
    price: '₹35.0 Cr',
    beds: 4,
    baths: 5,
    sqft: '5,400',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=60&w=600'
  },
  {
    id: 6,
    title: 'Spacious 4 BHK Duplex',
    location: 'Koregaon Park, Pune',
    price: '₹6.8 Cr',
    beds: 4,
    baths: 4,
    sqft: '3,200',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=60&w=600'
  }
];

export default function BhavikRealEstate() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('buy');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-sky-600" />
              <span className="font-serif text-2xl font-bold tracking-tight text-slate-900">
                Bhavik
                <span className="text-sky-600 font-sans text-sm tracking-widest uppercase ml-2 hidden sm:inline-block">Real Estate</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="font-medium text-slate-600 hover:text-sky-600 transition-colors">Home</a>
              <a href="#properties" className="font-medium text-slate-600 hover:text-sky-600 transition-colors">Properties</a>
              <a href="#services" className="font-medium text-slate-600 hover:text-sky-600 transition-colors">Services</a>
              <a href="#about" className="font-medium text-slate-600 hover:text-sky-600 transition-colors">About Us</a>
              <button className="bg-sky-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-sky-700 transition-colors shadow-lg shadow-sky-600/20">
                Contact Agent
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2 shadow-xl"
          >
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-sky-600 hover:bg-slate-50">Home</a>
            <a href="#properties" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-sky-600 hover:bg-slate-50">Properties</a>
            <a href="#services" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-sky-600 hover:bg-slate-50">Services</a>
            <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-sky-600 hover:bg-slate-50">About Us</a>
            <button className="w-full text-center mt-4 bg-sky-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-sky-700">
              Contact Agent
            </button>
          </motion.div>
        )}
      </nav>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=60&w=1000"
              alt="Luxury Home"
              fill
              sizes="100vw"
              className="object-cover"
              priority
              unoptimized
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/80"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl text-center mx-auto"
            >
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Discover Your <span className="text-sky-400">Perfect</span> Space
              </h1>
              <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">
                Find extraordinary properties in premium locations. Your next chapter begins with Bhavik Real Estate.
              </p>
            </motion.div>

            {/* Search Component */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="max-w-4xl mx-auto bg-white rounded-2xl p-4 shadow-2xl backdrop-blur-xl bg-white/95"
            >
              <div className="flex space-x-4 mb-4 px-2">
                {['buy', 'rent', 'sell'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`capitalize px-6 py-2 rounded-full font-medium transition-all ${
                      activeTab === tab 
                        ? 'bg-sky-600 text-white shadow-md' 
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 px-2">
                <div className="md:col-span-1.5 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-10 pr-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                    placeholder="Location, Zip, or City"
                  />
                </div>
                <div className="relative">
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 appearance-none transition-all">
                    <option>Property Type</option>
                    <option>House / Villa</option>
                    <option>Apartment / Flat</option>
                    <option>Builder Floor</option>
                    <option>Plot / Land</option>
                  </select>
                </div>
                <div className="relative">
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 appearance-none transition-all">
                    <option>Price Range</option>
                    <option>₹50L - ₹1Cr</option>
                    <option>₹1Cr - ₹3Cr</option>
                    <option>₹3Cr - ₹10Cr</option>
                    <option>₹10Cr+</option>
                  </select>
                </div>
                <button className="bg-slate-900 text-white rounded-xl py-3.5 px-6 font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                  <Search className="h-5 w-5" />
                  Search
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Properties */}
        <section id="properties" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">Featured Properties</h2>
                <p className="text-slate-600 text-lg">Explore our handpicked selection of premium real estate options designed for extraordinary living.</p>
              </div>
              <button className="flex items-center text-sky-600 font-medium hover:text-sky-700 transition-colors shrink-0">
                View all properties <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map((property, index) => (
                <div 
                  key={property.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      unoptimized
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full font-semibold text-slate-900 text-sm">
                      {property.price}
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center text-slate-500 mb-2 mt-auto">
                      <MapPin className="h-4 w-4 mr-1 text-sky-500" />
                      <span className="text-sm">{property.location}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 mb-6 group-hover:text-sky-600 transition-colors">
                      {property.title}
                    </h3>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-slate-600 text-sm mt-auto">
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1.5 text-slate-400" />
                        <span>{property.beds} Beds</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1.5 text-slate-400" />
                        <span>{property.baths} Baths</span>
                      </div>
                      <div className="flex items-center">
                        <Square className="h-4 w-4 mr-1.5 text-slate-400" />
                        <span>{property.sqft} sqft</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="services" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                  <Image
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=60&w=800"
                    alt="Agent showing home"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    unoptimized
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute top-1/2 -left-12 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-xl z-20 border border-slate-100 hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-full bg-sky-100 flex items-center justify-center">
                      <Home className="h-7 w-7 text-sky-600" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-slate-900">15+</p>
                      <p className="text-slate-600 text-sm font-medium">Years Experience</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-4xl font-bold text-slate-900 mb-6">Why Partner With Bhavik?</h2>
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                  We don't just sell houses; we curate lifestyles. Our team of experienced professionals ensures that your journey, whether buying or selling, is seamless, transparent, and rewarding.
                </p>

                <div className="space-y-6">
                  {[
                    { icon: Key, title: 'Vastu Compliant', desc: '100% Vastu verified premium properties for peace and prosperity.' },
                    { icon: CheckCircle2, title: 'Expert Guidance', desc: 'Step-by-step advisory through complex real estate transactions.' },
                    { icon: Building2, title: 'Market Intelligence', desc: 'Data-driven insights to ensure you make the best investment.' },
                  ].map((feature, i) => (
                    <div 
                      key={i}
                      className="flex gap-4"
                    >
                      <div className="mt-1 bg-sky-50 p-3 rounded-xl h-fit">
                        <feature.icon className="h-6 w-6 text-sky-600" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h4>
                        <p className="text-slate-600">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-slate-900 relative overflow-hidden text-center">
          <div className="absolute inset-0 opacity-10">
            <Image
              src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=60&w=1000"
              alt="Architecture"
              fill
              sizes="100vw"
              className="object-cover"
              unoptimized
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to find your dream property?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Our agents are ready to help you discover the perfect home that fits your lifestyle and aspirations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-sky-500 text-white px-8 py-4 rounded-full font-medium hover:bg-sky-400 transition-colors text-lg flex items-center justify-center">
                Browse Properties
              </button>
              <button className="bg-transparent border border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-slate-900 transition-all duration-300 text-lg flex items-center justify-center">
                Contact an Agent
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Building2 className="h-8 w-8 text-sky-500" />
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  Bhavik
                </span>
              </div>
              <p className="text-slate-400 mb-6">
                Providing exceptional real estate services, redefining luxury living, and delivering outstanding investment opportunities.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Home</a></li>
                <li><a href="#properties" className="text-slate-400 hover:text-sky-400 transition-colors">Properties</a></li>
                <li><a href="#about" className="text-slate-400 hover:text-sky-400 transition-colors">About Us</a></li>
                <li><a href="#services" className="text-slate-400 hover:text-sky-400 transition-colors">Testimonials</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Services</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Buy a Property</a></li>
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Selling</a></li>
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Renting</a></li>
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Property Management</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-sky-500 shrink-0 mt-0.5" />
                  <span className="text-slate-400">Level 4, Trade Centre, BKC<br/>Mumbai, MH 400051</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-sky-500 shrink-0" />
                  <span className="text-slate-400">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-sky-500 shrink-0" />
                  <span className="text-slate-400">hello@bhavikrealestate.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Bhavik Real Estate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
