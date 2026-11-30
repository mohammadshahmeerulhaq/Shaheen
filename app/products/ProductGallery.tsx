
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProductGallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const galleryImages = [
    { src: "/processing-plant.jpg", category: "processing", title: "Processing Plant" },
    { src: "/production-hall.jpg", category: "facility", title: "Modern Processing Hall" },
    { src: "/storage-barrels.jpg", category: "storage", title: "Salted Casings Storage" },
    { src: "/stuffing-machine.png", category: "processing", title: "Sausage Stuffing" },
    { src: "/sausage-filler-machine.png", category: "processing", title: "Filler Machine" },
    { src: "/sausage-production.png", category: "processing", title: "Production Process" },
    { src: "/hand-made-sausage.png", category: "processing", title: "Hand-Made Sausage" },
    { src: "/processing-machine.png", category: "processing", title: "Twin-Head Processing" },
    { src: "/cleaning-casings.png", category: "team", title: "Skilled Processing Team" },
    { src: "/sausages-display.png", category: "team", title: "Production Selection" },
    { src: "/casings-ring.png", category: "facility", title: "Natural Casing Product" },
    { src: "/packed-casings-crate.png", category: "products", title: "Packed Natural Casings" },
    { src: "/sheep-closeup.png", category: "products", title: "Sheep Casings" },
    { src: "/beef-digestive.png", category: "products", title: "Beef Casings" },
    { src: "/bundled-casings.png", category: "quality", title: "Quality Bundling" },
    { src: "/halal-seal.png", category: "quality", title: "Halal Food Certified" },
    { src: "/iso-seal.png", category: "quality", title: "ISO Certified Company" }
  ];

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'products', name: 'Natural Casings' },
    { id: 'processing', name: 'Processing' },
    { id: 'facility', name: 'Facilities' },
    { id: 'quality', name: 'Quality Control' },
    { id: 'team', name: 'Our Team' },
    { id: 'other', name: 'Other Products' }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Production Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a look at our state-of-the-art facilities, skilled team, and quality products
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="aspect-square bg-gray-200 overflow-hidden">
                <img 
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-end">
                <div className="p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                  <h3 className="font-semibold">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            We also deal in Football and Leather working Gloves
          </p>
          <Link href="/contact" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
            Request Product Information
          </Link>
        </div>
      </div>
    </section>
  );
}
