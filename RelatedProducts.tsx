import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, ShoppingCart } from 'lucide-react';

const relatedProducts = [
  {
    id: 1,
    title: "Pet Portrait Keychain",
    price: 29.99,
    originalPrice: 39.99,
    image: "https://images.unsplash.com/photo-1582309184259-ad7701b34a84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBwb3J0cmFpdCUyMGtleWNoYWlufGVufDF8fHx8MTc2NjE2NjU2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8
  },
  {
    id: 2,
    title: "Engraved Bracelet",
    price: 54.99,
    originalPrice: 74.99,
    image: "https://images.unsplash.com/photo-1764593820890-25e8ef6f2bc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBwaG90byUyMG5lY2tsYWNlfGVufDF8fHx8MTc2NjE2NjU2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0
  },
  {
    id: 3,
    title: "Custom Photo Ring",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1762505465319-459da2a2cb8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBwZW5kYW50JTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NjYxNjY1Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9
  },
  {
    id: 4,
    title: "Matching Couple Set",
    price: 89.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMGpld2VscnklMjBuZWNrbGFjZXxlbnwxfHx8fDE3NjYxNjY1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0
  }
];

export function RelatedProducts() {
  return (
    <div className="py-12">
      <h2 className="text-3xl tracking-tight text-gray-900 mb-8">You May Also Like</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <div
            key={product.id}
            className="group bg-white/40 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/60 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
          >
            <div className="relative h-64 overflow-hidden">
              <ImageWithFallback
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Heart className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            
            <div className="p-5 space-y-3">
              <h3 className="text-lg text-gray-900">{product.title}</h3>
              
              <div className="flex items-center gap-2">
                <span className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600">
                  ${product.price}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              </div>

              <div className="flex items-center gap-1 text-sm text-gray-600">
                <span className="text-amber-500">★</span>
                <span>{product.rating}</span>
              </div>

              <button className="w-full px-4 py-3 bg-gradient-to-r from-rose-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
