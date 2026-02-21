import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import api from '../services/api';
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus, CreditCard, Loader2 } from 'lucide-react';
import { useState } from 'react';

const Cart = () => {
    const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        if (cart.length === 0) return;

        setLoading(true);
        try {
            const orderData = {
                items: cart.map(item => ({
                    menuItemId: item._id,
                    quantity: item.quantity
                }))
            };

            await api.post('/orders', orderData);
            toast.success('Order placed successfully!');
            clearCart();
            navigate('/orders'); // Redirect to order status page
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <div className="bg-gray-100 p-8 rounded-full mb-6">
                    <ShoppingBag className="w-16 h-16 text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-md shadow-green-100 flex items-center gap-2"
                >
                    <ArrowLeft className="w-5 h-5" /> Browse Menu
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-10 flex items-center gap-3">
                <ShoppingBag className="w-8 h-8 text-green-600" /> Your Cart
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Cart Items List */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.map(item => (
                        <div key={item._id} className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
                            <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center">
                                <span className="text-2xl font-bold text-green-600">{item.name[0]}</span>
                            </div>

                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900">{item.name}</h3>
                                <p className="text-sm text-gray-400">₹{item.price} per item</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 bg-gray-50 px-2 py-1 rounded-xl border border-gray-100">
                                    <button
                                        onClick={() => updateQuantity(item._id, -1)}
                                        className="p-1 hover:bg-white rounded-full text-gray-500 shadow-sm"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-6 text-center font-bold text-gray-900">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item._id, 1)}
                                        className="p-1 hover:bg-white rounded-full text-gray-500 shadow-sm"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item._id)}
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary Section */}
                <div className="lg:col-span-1">
                    <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm sticky top-32">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-gray-500">
                                <span>Subtotal</span>
                                <span>₹{cartTotal}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Taxes</span>
                                <span>₹0</span>
                            </div>
                            <div className="h-px bg-gray-100 my-2"></div>
                            <div className="flex justify-between text-2xl font-black text-gray-900">
                                <span>Total</span>
                                <span>₹{cartTotal}</span>
                            </div>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={loading}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-green-100 disabled:bg-green-400"
                        >
                            {loading ? (
                                <Loader2 className="w-6 h-6 animate-spin" />
                            ) : (
                                <><CreditCard className="w-6 h-6" /> Pay & Place Order</>
                            )}
                        </button>

                        <p className="text-[10px] text-gray-400 text-center mt-4 uppercase font-bold tracking-widest">
                            Secure payment simulated
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
