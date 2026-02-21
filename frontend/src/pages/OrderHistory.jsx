import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { History, Package, Calendar, Clock, ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/orders/myorders');
                // Sort by date descending
                setOrders(response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
            } catch (error) {
                toast.error('Failed to load order history');
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case 'completed': return 'bg-blue-50 text-blue-700 border-blue-100';
            case 'ready': return 'bg-green-50 text-green-700 border-green-100';
            case 'preparing': return 'bg-yellow-50 text-yellow-700 border-yellow-100';
            default: return 'bg-gray-50 text-gray-700 border-gray-100';
        }
    };

    if (loading) return <div className="flex justify-center py-20 text-gray-400">Loading history...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-3 tracking-tight">
                <History className="w-8 h-8 text-green-600" /> Order History
            </h1>

            {orders.length > 0 ? (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                            {/* Header */}
                            <div className="p-6 border-b border-gray-50 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="bg-gray-50 p-3 rounded-2xl">
                                        <Package className="w-6 h-6 text-gray-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900 mb-0.5">Order #{order._id.slice(-8).toUpperCase()}</p>
                                        <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(order.createdAt).toLocaleDateString()}</span>
                                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-tighter border ${getStatusStyle(order.status)}`}>
                                    {order.status}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 bg-gray-50/30">
                                <ul className="space-y-3">
                                    {order.items.map((item, idx) => (
                                        <li key={idx} className="flex justify-between text-sm">
                                            <span className="text-gray-600 font-medium"><span className="text-gray-900 font-bold">{item.quantity}x</span> {item.menuItemId.name}</span>
                                            <span className="text-gray-900 font-bold">₹{item.menuItemId.price * item.quantity}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Amount</span>
                                    <span className="text-xl font-black text-gray-900">₹{order.totalAmount || order.totalPrice}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                    <AlertCircle className="w-16 h-16 text-gray-300 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900">No orders yet</h3>
                    <p className="text-gray-500 mt-1">Visit the menu to place your first order!</p>
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
