import React, { useState } from 'react';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const MenuCard = ({ item }) => {
    const { addToCart, cart, updateQuantity } = useCart();

    const cartItem = cart.find(i => i._id === item._id);

    const [imgError, setImgError] = useState(false);

    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group overflow-hidden">
            <div>
                {/* Food Image */}
                <div className="w-full h-40 bg-gray-50 rounded-xl mb-4 overflow-hidden relative">
                    {item.image && !imgError ? (
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={() => setImgError(true)}
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-gray-100">
                            <span className="font-bold uppercase tracking-widest text-xs mb-1">No Image</span>
                            <span className="text-[9px] text-gray-400 max-w-[80%] text-center">Invalid Image URL provided</span>
                        </div>
                    )}
                </div>

                <div className="flex justify-between items-start mb-2 mt-2">
                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-green-600 transition-colors">{item.name}</h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${item.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                        {item.isAvailable ? 'Available' : 'Sold Out'}
                    </span>
                </div>
                <div className="flex items-center justify-between mb-4">
                    <p className="text-gray-500 text-sm line-clamp-2">{item.category}</p>
                    {item.isAvailable && item.servings > 0 && (
                        <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded-md">
                            {item.servings} left
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                <span className="text-xl font-bold text-gray-900">₹{item.price}</span>

                {cartItem ? (
                    <div className="flex items-center gap-3 bg-gray-50 px-2 py-1 rounded-xl border border-gray-100">
                        <button
                            onClick={() => updateQuantity(item._id, -1)}
                            className="p-1 hover:bg-white rounded-full text-gray-500 hover:text-red-500 transition-all shadow-sm"
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-4 text-center text-sm font-bold text-gray-900">{cartItem.quantity}</span>
                        <button
                            onClick={() => updateQuantity(item._id, 1)}
                            className="p-1 hover:bg-white rounded-full text-gray-500 hover:text-green-500 transition-all shadow-sm"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => addToCart(item)}
                        disabled={!item.isAvailable}
                        className="bg-green-600 hover:bg-green-700 disabled:bg-gray-200 disabled:cursor-not-allowed text-white p-2.5 rounded-xl transition-all shadow-sm hover:shadow-green-200"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default MenuCard;
