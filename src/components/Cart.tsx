import { useCart } from './CartContext';
import { Trash2, ArrowLeft, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';


export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 px-4 text-slate-900 dark:text-slate-100">
      <div className="max-w-3xl mx-auto">
        <Link to="/explore" className="flex items-center gap-2 text-slate-500 mb-8 hover:text-emerald-500 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Shopping
        </Link>

        <h1 className="text-4xl font-bold mb-8">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
            <p className="text-slate-500 text-lg">Your cart is empty.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-6 p-4 rounded-2xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/50">
                <img src={item.imgUrl} alt={item.name} className="h-24 w-24 object-cover rounded-xl" />

                <div className="flex-1">
                  <h3 className="font-bold text-lg uppercase">{item.name}</h3>
                  <p className="text-emerald-600 font-semibold">₹{item.price.toFixed(2)}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                  <button onClick={() => updateQuantity(item.id, -1)} className="hover:text-emerald-500 cursor-pointer">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-bold w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="hover:text-emerald-500 cursor-pointer">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors cursor-pointer">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}

            <div className="mt-10 p-8 rounded-3xl bg-slate-900 text-white dark:bg-slate-900 dark:text-slate-900">
              <div className="flex justify-between items-center mb-6">
                <span className="text-slate-400 dark:text-slate-500">Total Amount</span>
                <span className="text-xl font-bold text-slate-400 dark:text-slate-500">₹{totalPrice.toFixed(2)}</span>
              </div>
              <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-emerald-500/20 cursor-pointer">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}