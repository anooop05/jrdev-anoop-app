import { useState } from 'react';
import { useCart } from './CartContext';
import productsData from '../data/items.json';
import NavBar from './ui/navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Explore() {
  const { addToCart } = useCart();

  const [addedItem, setAddedItem] = useState<string | null>(null);

  const handleAddToCart = (product: any) => {
    addToCart(product);


    setAddedItem(product.name);


    setTimeout(() => {
      setAddedItem(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 px-4 pb-12">
      <NavBar />

      <AnimatePresence>
        {addedItem && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-50 flex items-center gap-3 bg-emerald-600 text-white px-6 py-3 rounded-full shadow-2xl border border-emerald-400 pointer-events-none">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-medium uppercase tracking-wide">
              {addedItem} added to cart!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-slate-100">
          Explore Collections
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productsData.map((product) => (
            <div key={product.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="aspect-square overflow-hidden bg-slate-100">
                <img
                  src={product.imgUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 text-slate-900 dark:text-slate-100">
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  VergeStore Original
                </span>
                <h3 className="text-lg font-semibold mt-1 uppercase">
                  {product.name}
                </h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-bold">₹{product.price.toFixed(2)}</span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors active:scale-95 cursor-pointer">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}