import { Header } from './Header';
import { ProductGallery } from './ProductGallery';
import { ProductDetails } from './ProductDetails';
import { ProductTabs } from './ProductTabs';
import { Reviews } from './Reviews';
import { RelatedProducts } from './RelatedProducts';
import { Footer } from './Footer';

export function ProductPage() {
  return (
    <div>
      <Header />
      
      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <ProductGallery />
          <ProductDetails />
        </div>

        <ProductTabs />
        <Reviews />
        <RelatedProducts />
      </div>

      <Footer />
    </div>
  );
}
