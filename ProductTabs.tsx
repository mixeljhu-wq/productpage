import { useState } from 'react';
import { Package, Ruler, Heart } from 'lucide-react';

export function ProductTabs() {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    { id: 'description', name: 'Description', icon: Package },
    { id: 'specifications', name: 'Specifications', icon: Ruler },
    { id: 'care', name: 'Care Instructions', icon: Heart }
  ];

  return (
    <div className="py-12">
      {/* Tab Headers */}
      <div className="flex gap-2 mb-8 border-b border-gray-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 flex items-center gap-2 transition-all relative ${
                activeTab === tab.id
                  ? 'text-rose-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              {tab.name}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-600 to-purple-600"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white/40 backdrop-blur-sm rounded-3xl p-8 border border-white/60">
        {activeTab === 'description' && (
          <div className="space-y-4">
            <h3 className="text-2xl text-gray-900 mb-4">Product Description</h3>
            <p className="text-gray-600 leading-relaxed">
              Our Custom Engraved Photo Necklace is the perfect way to keep your most precious memories 
              close to your heart. Each necklace is expertly crafted using advanced laser engraving 
              technology to reproduce your photo with stunning clarity and detail.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether it's a photo of your loved one, a cherished pet, or a special moment you want to 
              remember forever, this necklace makes the perfect gift for any occasion – birthdays, 
              anniversaries, Mother's Day, or just because.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-rose-600 mt-1">✓</span>
                <span>High-quality engraving with exceptional detail</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 mt-1">✓</span>
                <span>Hypoallergenic materials safe for sensitive skin</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 mt-1">✓</span>
                <span>Waterproof and tarnish-resistant</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 mt-1">✓</span>
                <span>Comes in a beautiful gift box</span>
              </li>
            </ul>
          </div>
        )}

        {activeTab === 'specifications' && (
          <div className="space-y-4">
            <h3 className="text-2xl text-gray-900 mb-4">Specifications</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Material</span>
                  <span className="text-gray-900">Sterling Silver / Gold Plated</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Pendant Size</span>
                  <span className="text-gray-900">20mm x 20mm</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Chain Length</span>
                  <span className="text-gray-900">18 inches (adjustable)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Weight</span>
                  <span className="text-gray-900">8.5g</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Engraving Method</span>
                  <span className="text-gray-900">Laser Engraving</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Clasp Type</span>
                  <span className="text-gray-900">Lobster Clasp</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Production Time</span>
                  <span className="text-gray-900">3-5 business days</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Warranty</span>
                  <span className="text-gray-900">1 Year</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'care' && (
          <div className="space-y-4">
            <h3 className="text-2xl text-gray-900 mb-4">Care Instructions</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              To keep your engraved necklace looking beautiful for years to come, please follow these care instructions:
            </p>
            <div className="space-y-3">
              <div className="p-4 bg-rose-50 rounded-xl">
                <h4 className="text-gray-900 mb-2">Daily Care</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Remove before showering, swimming, or exercising</li>
                  <li>• Avoid contact with perfumes, lotions, and harsh chemicals</li>
                  <li>• Store in a cool, dry place when not wearing</li>
                </ul>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <h4 className="text-gray-900 mb-2">Cleaning</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Gently wipe with a soft, lint-free cloth after each wear</li>
                  <li>• For deeper cleaning, use warm water and mild soap</li>
                  <li>• Dry thoroughly before storing</li>
                </ul>
              </div>
              <div className="p-4 bg-amber-50 rounded-xl">
                <h4 className="text-gray-900 mb-2">Storage</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Keep in the provided jewelry box or pouch</li>
                  <li>• Store separately to prevent scratches</li>
                  <li>• Avoid exposure to direct sunlight for extended periods</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
