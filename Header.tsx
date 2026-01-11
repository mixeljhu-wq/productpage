import { Heart, ShoppingCart, Menu, Search, User } from 'lucide-react';

export function Header() {
  return (
    <header className="relative z-20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-rose-600 fill-rose-600" />
            <span className="text-2xl tracking-tight">Engraved Moments</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">Shop</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">Collections</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">Customization</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">About</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User className="w-5 h-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-rose-600 to-purple-600 text-white text-xs rounded-full flex items-center justify-center">
                2
              </span>
            </button>
            <button className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}