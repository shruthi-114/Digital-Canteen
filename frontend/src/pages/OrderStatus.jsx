import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { Package, Clock, CheckCircle2, CheckCircle, RefreshCw, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderStatus = () => {
    const [latestOrder, setLatestOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchLatestOrder = async () => {
        try {
            const response = await api.get('/orders/myorders');
            if (response.data.length > 0) {
                // Get the most recent order (assuming backend returns sorted by date desc, or we sort here)
                const sorted = response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                setLatestOrder(sorted[0]);
            }
        } catch (error) {
            toast.error('Failed to update order status');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLatestOrder();
        // Poll for updates every 10 seconds for the demo
        const interval = setInterval(fetchLatestOrder, 10000);
        return () => clearInterval(interval);
    }, []);

    const getStatusStep = (status) => {
        switch (status) {
            case 'pending': return 1;
            case 'preparing': return 2;
            case 'ready': return 3;
            case 'completed': return 4;
            default: return 1;
        }
    };

    if (loading) return <div className="flex justify-center py-20"><RefreshCw className="w-8 h-8 animate-spin text-green-600" /></div>;

    if (!latestOrder) {
        return (
            <div className="text-center py-20">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900">No active orders</h2>
                <Link to="/dashboard" className="text-green-600 font-bold hover:underline mt-4 inline-block">Order something delicious!</Link>
            </div>
        );
    }

    const currentStep = getStatusStep(latestOrder.status?.toLowerCase());

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">Track Your Order</h1>

            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                <div className="flex justify-between items-start mb-10">
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
                        <p className="font-mono text-sm text-gray-600 tracking-tighter">#{latestOrder._id.slice(-8).toUpperCase()}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total</p>
                        <p className="text-xl font-black text-gray-900">₹{latestOrder.totalAmount || latestOrder.totalPrice}</p>
                    </div>
                </div>

                {/* Progress Indicator */}
                <div className="relative mb-12">
                    <div className="absolute top-5 left-0 w-full h-1 bg-gray-100 -z-10"></div>
                    <div className="flex justify-between">
                        {[
                            { label: 'Pending', icon: Clock, step: 1 },
                            { label: 'Preparing', icon: RefreshCw, step: 2 },
                            { label: 'Ready', icon: CheckCircle2, step: 3 },
                            { label: 'Completed', icon: CheckCircle, step: 4 }
                        ].map((s) => (
                            <div key={s.label} className="flex flex-col items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-all ${currentStep >= s.step
                                    ? 'bg-green-600 border-green-50 text-white shadow-lg shadow-green-100'
                                    : 'bg-white border-gray-50 text-gray-300'
                                    }`}>
                                    <s.icon className={`w-5 h-5 ${currentStep === s.step && s.step < 4 ? 'animate-pulse' : ''}`} />
                                </div>
                                <span className={`text-[10px] font-bold uppercase tracking-wider ${currentStep >= s.step ? 'text-green-600' : 'text-gray-400'
                                    }`}>
                                    {s.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Order Details */}
                <div className="space-y-4">
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <Package className="w-4 h-4 text-green-600" /> Items in this order
                    </h3>
                    <div className="bg-gray-50 rounded-2xl p-4 divide-y divide-gray-200/50">
                        {latestOrder.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between py-3 first:pt-0 last:pb-0">
                                <p className="text-sm font-medium text-gray-700">
                                    <span className="font-bold text-green-600">{item.quantity}x</span> {item.menuItemId.name}
                                </p>
                                <p className="text-sm font-bold text-gray-900">₹{(item.menuItemId.price * item.quantity)}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-10 flex justify-center">
                    <Link to="/history" className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-green-600 transition-colors">
                        View order history <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderStatus;
