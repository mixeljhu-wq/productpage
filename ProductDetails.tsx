import { useState } from 'react';
import { Heart, ShoppingCart, Truck, Shield, RotateCcw, Star, Upload } from 'lucide-react';

export function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const [selectedMaterial, setSelectedMaterial] = useState('silver');
  const [selectedShape, setSelectedShape] = useState('heart');

  const materials = [
    { id: 'silver', name: 'Sterling Silver', price: 49.99 },
    { id: 'gold', name: 'Gold Plated', price: 69.99 },
    { id: 'rose-gold', name: 'Rose Gold', price: 64.99 }
  ];

  const shapes = [
    { id: 'heart', name: 'Heart' },
    { id: 'circle', name: 'Circle' },
    { id: 'square', name: 'Square' },
    { id: 'oval', name: 'Oval' }
  ];

  const currentPrice = materials.find(m => m.id === selectedMaterial)?.price || 49.99;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <a href="#" className="hover:text-rose-600">Home</a>
        <span>/</span>
        <a href="#" className="hover:text-rose-600">Necklaces</a>
        <span>/</span>
        <span className="text-gray-900">Custom Photo Necklace</span>
      </div>

      {/* Title & Rating */}
      <div>
        <h1 className="text-4xl tracking-tight text-gray-900 mb-3">
          Custom Engraved Photo Necklace
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-5 h-5 text-amber-500 fill-amber-500" />
            ))}
          </div>
          <span className="text-gray-600">(128 reviews)</span>
          <span className="text-green-600">In Stock</span>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600">
          ${currentPrice}
        </span>
        <span className="text-xl text-gray-400 line-through">$89.99</span>
        <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm">
          Save 30%
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed">
        Transform your cherished memories into a timeless treasure. Our custom engraved photo necklace 
        allows you to carry your loved ones, pets, or special moments close to your heart. Each piece is 
        meticulously handcrafted with precision engraving technology to ensure exceptional quality.
      </p>

      {/* Material Selection */}
      <div className="space-y-3">
        <label className="text-sm text-gray-900">Material</label>
        <div className="grid grid-cols-3 gap-3">
          {materials.map((material) => (
            <button
              key={material.id}
              onClick={() => setSelectedMaterial(material.id)}
              className={`px-4 py-3 rounded-xl border-2 transition-all ${
                selectedMaterial === material.id
                  ? 'border-rose-600 bg-rose-50 text-rose-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-sm">{material.name}</div>
              <div className="text-xs text-gray-500">${material.price}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Shape Selection */}
      <div className="space-y-3">
        <label className="text-sm text-gray-900">Shape</label>
        <div className="grid grid-cols-4 gap-3">
          {shapes.map((shape) => (
            <button
              key={shape.id}
              onClick={() => setSelectedShape(shape.id)}
              className={`px-4 py-3 rounded-xl border-2 transition-all ${
                selectedShape === shape.id
                  ? 'border-rose-600 bg-rose-50 text-rose-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {shape.name}
            </button>
          ))}
        </div>
      </div>

      {/* Photo Upload */}
      <div className="p-6 bg-gradient-to-r from-rose-50 to-purple-50 rounded-2xl border-2 border-dashed border-rose-300">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <Upload className="w-8 h-8 text-rose-600" />
          </div>
          <div>
            <p className="text-gray-900 mb-1">Upload Your Photo</p>
            <p className="text-sm text-gray-600">Choose a photo of your loved one, pet, or special moment</p>
          </div>
          <button className="px-6 py-2 bg-white border border-gray-300 rounded-full hover:shadow-md transition-all">
            Browse Files
          </button>
          <p className="text-xs text-gray-500">Supports: JPG, PNG (Max 10MB)</p>
        </div>
      </div>

      {/* Quantity */}
      <div className="space-y-3">
        <label className="text-sm text-gray-900">Quantity</label>
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full border border-gray-300">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 py-2 hover:bg-gray-100 rounded-l-full transition-colors"
            >
              −
            </button>
            <span className="px-6 py-2">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-4 py-2 hover:bg-gray-100 rounded-r-full transition-colors"
            >
              +
            </button>
          </div>
          <span className="text-gray-600">Only 12 left in stock!</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button className="flex-1 px-8 py-4 bg-gradient-to-r from-rose-600 to-purple-600 text-white rounded-full hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          Add to Cart
        </button>
        <button className="px-6 py-4 bg-white/60 backdrop-blur-sm border border-gray-300 rounded-full hover:shadow-md transition-all">
          <Heart className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      <button className="w-full px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all">
        Buy Now
      </button>

      {/* Features */}
      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
            <Truck className="w-6 h-6 text-rose-600" />
          </div>
          <div className="text-sm">
            <p className="text-gray-900">Free Shipping</p>
            <p className="text-xs text-gray-500">On orders over $50</p>
          </div>
        </div>
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-sm">
            <p className="text-gray-900">Secure Payment</p>
            <p className="text-xs text-gray-500">100% Protected</p>
          </div>
        </div>
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
            <RotateCcw className="w-6 h-6 text-amber-600" />
          </div>
          <div className="text-sm">
            <p className="text-gray-900">Easy Returns</p>
            <p className="text-xs text-gray-500">30-day guarantee</p>
          </div>
        </div>
      </div>
    </div>
  );
}
