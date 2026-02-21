import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { ClipboardList, Clock, CheckCircle, Package, User, ChevronRight, Loader2, Search } from 'lucide-react';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        fetchOrders();
        // Polling for new orders
        const interval = setInterval(fetchOrders, 15000);
        return () => clearInterval(interval);
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders');
            setOrders(response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        } catch (error) {
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (orderId, newStatus) => {
        try {
            // Must match backend Enum EXACTLY: 'Pending', 'Preparing', 'Ready', 'Completed'
            const formattedStatus = newStatus.charAt(0).toUpperCase() + newStatus.slice(1);
            await api.put(`/orders/${orderId}/status`, { status: formattedStatus });
            toast.success(`Order status updated to ${formattedStatus}`);
            fetchOrders();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const filteredOrders = filterStatus === 'all'
        ? orders
        : orders.filter(o => o.status.toLowerCase() === filterStatus);

    if (loading) return <div className="flex justify-center py-20 text-gray-400">Loading orders...</div>;

    const stats = {
        pending: orders.filter(o => o.status.toLowerCase() === 'pending').length,
        preparing: orders.filter(o => o.status.toLowerCase() === 'preparing').length,
        ready: orders.filter(o => o.status.toLowerCase() === 'ready').length,
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Active Orders</h1>
                    <p className="text-gray-500 mt-1">Manage kitchen workflow and order statuses</p>
                </div>

                <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
                    {['all', 'pending', 'preparing', 'ready', 'completed'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-tighter transition-all ${filterStatus === status
                                ? 'bg-gray-900 text-white shadow-lg'
                                : 'text-gray-400 hover:text-gray-900'
                                }`}
                        >
                            {status}
                            {status !== 'all' && status !== 'completed' && stats[status] > 0 && (
                                <span className="ml-2 bg-green-500 text-white px-1.5 py-0.5 rounded-full text-[8px]">
                                    {stats[status]}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOrders.map((order) => (
                    <div key={order._id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center">
                                    <User className="w-5 h-5 text-gray-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">{order.studentId?.name || 'Student'}</p>
                                    <p className="text-[10px] font-mono text-gray-400 uppercase">#{order._id.slice(-6)}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-400 font-bold tracking-widest uppercase mb-1">Status</p>
                                <select
                                    value={order.status?.toLowerCase() || 'pending'}
                                    onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                    className={`text-[10px] font-black uppercase tracking-tighter rounded-full border px-3 py-1 outline-none cursor-pointer transition-colors ${order.status?.toLowerCase() === 'pending' ? 'bg-red-50 text-red-700 border-red-100' :
                                        order.status?.toLowerCase() === 'preparing' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                                            order.status?.toLowerCase() === 'ready' ? 'bg-green-50 text-green-700 border-green-100' :
                                                'bg-gray-50 text-gray-500 border-gray-100'
                                        }`}
                                >
                                    <option value="pending">Pending</option>
                                    <option value="preparing">Preparing</option>
                                    <option value="ready">Ready</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex-1 p-6 bg-gray-50/20">
                            <ul className="space-y-4">
                                {order.items.map((item, idx) => (
                                    <li key={idx} className="flex justify-between items-start">
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 flex items-center justify-center font-black text-[10px] text-green-600 bg-green-50 rounded-lg">
                                                {item.quantity}x
                                            </div>
                                            <p className="text-sm font-bold text-gray-700">{item.menuItemId.name}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="p-6 border-t border-gray-50 flex justify-between items-center bg-white">
                            <div className="flex items-center gap-2 text-[10px] text-gray-400 font-black uppercase">
                                <Clock className="w-3 h-3" />
                                {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <div className="text-lg font-black text-gray-900">
                                ₹{order.totalAmount || order.totalPrice}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredOrders.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                    <ClipboardList className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-400 font-black uppercase tracking-widest text-sm">No orders found</p>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
