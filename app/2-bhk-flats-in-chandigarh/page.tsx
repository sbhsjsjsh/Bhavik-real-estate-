import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, Building2, CheckCircle2, Home, Star, ChevronDown } from 'lucide-react';

export const metadata: Metadata = {
  title: '2 BHK Flats in Chandigarh | ABC Estates',
  description: 'Explore premium 2 BHK flats in Chandigarh with ABC Estates. View pricing, amenities, locations, and available properties.',
  openGraph: {
    title: '2 BHK Flats in Chandigarh | ABC Estates',
    description: 'Explore premium 2 BHK flats in Chandigarh with ABC Estates. View pricing, amenities, locations, and available properties.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '2 BHK Flats in Chandigarh | ABC Estates',
    description: 'Explore premium 2 BHK flats in Chandigarh with ABC Estates. View pricing, amenities, locations, and available properties.',
  }
};

const BLUR_DATA_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://abcestates.com/2-bhk-flats-in-chandigarh",
      "url": "https://abcestates.com/2-bhk-flats-in-chandigarh",
      "name": "2 BHK Flats in Chandigarh | ABC Estates",
      "description": "Explore premium 2 BHK flats in Chandigarh with ABC Estates. View pricing, amenities, locations, and available properties."
    },
    {
      "@type": "RealEstateAgent",
      "@id": "https://abcestates.com/#organization",
      "name": "ABC Estates",
      "url": "https://abcestates.com",
      "logo": "https://i.ibb.co/TMMHyDXZ/file-00000000673c72078673207fb996d3d0.png",
      "image": "https://i.ibb.co/TMMHyDXZ/file-00000000673c72078673207fb996d3d0.png",
      "telephone": "+91 98765 43210",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Level 4, Trade Centre",
        "addressLocality": "Chandigarh",
        "addressRegion": "CH",
        "postalCode": "160001",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "LocalBusiness",
      "name": "ABC Estates",
      "image": "https://i.ibb.co/TMMHyDXZ/file-00000000673c72078673207fb996d3d0.png",
      "@id": "https://abcestates.com",
      "url": "https://abcestates.com",
      "telephone": "+91 98765 43210",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Level 4, Trade Centre",
        "addressLocality": "Chandigarh",
        "addressRegion": "CH",
        "postalCode": "160001",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the average price of a 2 BHK flat in Chandigarh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The price of a 2 BHK flat in Chandigarh varies depending on the sector and amenities, offering both affordable and luxury options."
          }
        },
        {
          "@type": "Question",
          "name": "Are there luxury 2 BHK flats available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, ABC Estates features numerous premium and luxury 2 BHK flats equipped with modern amenities across top locations in Chandigarh."
          }
        }
      ]
    }
  ]
};

export default function TwoBhkFlatsChandigarh() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link href="/" className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-sky-600" />
              <span className="font-serif text-2xl font-bold tracking-tight text-slate-900">
                ABC <span className="text-sky-600 font-sans text-sm tracking-widest uppercase ml-2 hidden sm:inline-block">Estates</span>
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="#contact">
                <button className="bg-sky-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-sky-700 transition-colors shadow-lg shadow-sky-600/20 hidden md:inline-flex">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-slate-900 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=60&w=1200"
              alt="Buy 2 BHK Flat in Chandigarh"
              fill
              className="object-cover opacity-40"
              unoptimized
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              priority
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              2 BHK Flats in Chandigarh
            </h1>
            <p className="text-xl text-slate-200 max-w-2xl mx-auto font-light mb-8">
              Discover your dream home. Explore premium residential flats in Chandigarh with ABC Estates.
            </p>
            <Link href="#contact">
              <button className="bg-sky-500 text-white px-8 py-4 rounded-full font-medium hover:bg-sky-400 transition-colors text-lg shadow-xl">
                View Available Properties
              </button>
            </Link>
          </div>
        </section>

        <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              
              {/* Introduction / Why Buy */}
              <section id="why-buy">
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">Why Buy a 2 BHK Flat in Chandigarh?</h2>
                <div className="prose prose-lg text-slate-600 max-w-none">
                  <p>
                    Chandigarh, famously known as the City Beautiful, offers an unparalleled standard of living. If you are looking to <strong>buy a 2 BHK flat in Chandigarh</strong>, you are investing in a well-planned infrastructure, robust connectivity, and serene green environments.
                  </p>
                  <p>
                    From young professionals to small families, <strong>apartments in Chandigarh</strong> cater to diverse lifestyles. The demand for <strong>Chandigarh property for sale</strong> continues to rise owing to its clean surroundings, top-tier educational institutions, and thriving job market.
                  </p>
                </div>
              </section>

              {/* Available Properties */}
              <section id="properties">
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">Available 2 BHK Properties</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Property Card 1 */}
                  <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-shadow">
                    <div className="relative h-48">
                      <Image
                        src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=60&w=800"
                        alt="Luxury 2 BHK Flats"
                        fill
                        unoptimized
                        className="object-cover"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                      />
                      <div className="absolute top-4 right-4 bg-sky-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Premium
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">Luxury 2 BHK Apartment</h3>
                      <p className="flex items-center text-slate-500 mb-4 text-sm">
                        <MapPin className="h-4 w-4 mr-1 text-sky-500" /> Sector 44, Chandigarh
                      </p>
                      <ul className="text-slate-600 text-sm space-y-2 mb-6">
                        <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-sky-500"/> Spacious balcony</li>
                        <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-sky-500"/> 24/7 Security</li>
                      </ul>
                    </div>
                  </div>
                  
                  {/* Property Card 2 */}
                  <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-shadow">
                    <div className="relative h-48">
                      <Image
                        src="https://images.unsplash.com/photo-1502672260266-1c1de2d9d000?auto=format&fit=crop&q=60&w=800"
                        alt="Residential Flats in Chandigarh"
                        fill
                        unoptimized
                        className="object-cover"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">Modern Residential Flat</h3>
                      <p className="flex items-center text-slate-500 mb-4 text-sm">
                        <MapPin className="h-4 w-4 mr-1 text-sky-500" /> Sector 20, Chandigarh
                      </p>
                      <ul className="text-slate-600 text-sm space-y-2 mb-6">
                        <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-sky-500"/> Modular Kitchen</li>
                        <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-sky-500"/> Power Backup</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Amenities & Features */}
              <section id="amenities" className="bg-sky-50 p-8 rounded-3xl">
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">Amenities & Features</h2>
                <p className="text-slate-600 mb-6 text-lg">
                  Our <strong>residential flats in Chandigarh</strong> are equipped with world-class amenities ensuring maximum comfort and convenience.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Vastu Compliant Layouts",
                    "Dedicated Car Parking",
                    "Clubhouse & Gym",
                    "Lush Green Parks & Walking Tracks",
                    "Gated Communities with CCTV",
                    "Proximity to Markets & Schools"
                  ].map((amenity, i) => (
                    <div key={i} className="flex items-start">
                      <CheckCircle2 className="h-6 w-6 text-sky-600 mr-3 shrink-0" />
                      <span className="text-slate-700 font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Prime Locations */}
              <section id="locations">
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">Prime Locations in Chandigarh</h2>
                <p className="prose prose-lg text-slate-600 mb-6">
                  Finding the right neighborhood is as important as finding the right home. <strong>Luxury 2 BHK flats</strong> are available in several sought-after sectors. Whether you prefer the bustling vibe of central sectors or the tranquil environment of the southern sectors, <strong>Chandigarh property for sale</strong> spans across strategic locations offering excellent connectivity.
                </p>
              </section>

              {/* About ABC Estates */}
              <section id="about">
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">About ABC Estates</h2>
                <div className="prose prose-lg text-slate-600">
                  <p>
                    <strong>ABC Estates</strong> is a trusted name in the regional real estate market. We specialize in helping families and investors discover premium properties. Our transparent process, extensive portfolio, and dedication ensure you find the perfect <strong>2 BHK flat in Chandigarh</strong> without the typical hassles of property hunting.
                  </p>
                </div>
              </section>

              {/* FAQs */}
              <section id="faq" className="border-t border-slate-200 pt-16">
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">What is the average price of a 2 BHK flat in Chandigarh?</h3>
                    <p className="text-slate-600">The average price relies heavily on the sector and the property's age. Prices can range from affordable segments to high-end luxury residences in central sectors.</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Are there luxury 2 BHK flats available?</h3>
                    <p className="text-slate-600">Yes! ABC Estates offers a curated list of luxury 2 BHK flats featuring modern amenities, top-tier security, and exquisite interiors.</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Can you help with legal paperwork for buying a flat?</h3>
                    <p className="text-slate-600">Absolutely. Navigating the legal documentation for buying a residential flat in Chandigarh is a core part of the comprehensive service provided by ABC Estates.</p>
                  </div>
                </div>
              </section>

            </div>

            {/* Sidebar / Contact Us */}
            <aside className="lg:col-span-1">
              <div className="bg-slate-900 rounded-3xl p-8 sticky top-28 text-white shadow-xl">
                <h2 className="font-serif text-2xl font-bold mb-6">Contact Us</h2>
                <p className="text-slate-300 mb-8 text-sm">
                  Ready to explore <strong>2 BHK flats in Chandigarh</strong>? Get in touch with our experts today.
                </p>
                
                <form className="space-y-4 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                    <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Phone Number</label>
                    <input type="tel" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Message</label>
                    <textarea className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 h-24" placeholder="I'm looking for a 2 BHK flat..."></textarea>
                  </div>
                  <button type="button" className="w-full bg-sky-500 text-white font-medium py-3 rounded-xl hover:bg-sky-400 transition-colors flex justify-center items-center gap-2">
                    Request Call Back
                  </button>
                </form>

                <div className="border-t border-slate-800 pt-6 space-y-4">
                  <a href="tel:+919876543210" className="flex items-center text-slate-300 hover:text-sky-400 transition-colors">
                    <Phone className="h-5 w-5 mr-3 text-sky-500" /> 
                    <span className="font-medium">+91 98765 43210</span>
                  </a>
                  <a href="mailto:hello@abcestates.com" className="flex items-center text-slate-300 hover:text-sky-400 transition-colors">
                    <Mail className="h-5 w-5 mr-3 text-sky-500" />
                    hello@abcestates.com
                  </a>
                  <div className="flex items-start text-slate-300">
                    <MapPin className="h-5 w-5 mr-3 mt-1 text-sky-500 shrink-0" />
                    <span>Level 4, Trade Centre, Sector 17, Chandigarh 160017</span>
                  </div>
                </div>
              </div>
            </aside>

          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 pt-16 pb-8 border-t border-slate-900 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-sky-500" />
              <span className="font-serif text-xl font-bold tracking-tight text-white">
                ABC Estates
              </span>
            </div>
            <div className="text-slate-500 text-sm text-center md:text-right">
              <p>&copy; {new Date().getFullYear()} ABC Estates. All rights reserved.</p>
              <p className="mt-1">Your trusted partner for Chandigarh Property for Sale.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
