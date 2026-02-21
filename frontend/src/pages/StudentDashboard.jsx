import { useState, useEffect } from 'react';
import api from '../services/api';
import MenuCard from '../components/MenuCard';
import { toast } from 'react-hot-toast';
import { Search, SlidersHorizontal, Loader2, UtensilsCrossed } from 'lucide-react';

const StudentDashboard = () => {
    const [menu, setMenu] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
        try {
            const response = await api.get('/menu');
            setMenu(response.data.filter(item => item.isAvailable));
        } catch (error) {
            toast.error('Could not load the menu');
        } finally {
            setLoading(false);
        }
    };

    const filteredMenu = menu.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
                <Loader2 className="w-10 h-10 text-green-600 animate-spin" />
                <p className="text-gray-500 font-medium">Fetching today's specials...</p>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-500">
            {/* Search and Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Today's Menu</h1>
                    <p className="text-gray-500 mt-1">Freshly prepared meals for you</p>
                </div>

                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search for dishes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            {/* Menu Grid */}
            {filteredMenu.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredMenu.map(item => (
                        <MenuCard key={item._id} item={item} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                    <UtensilsCrossed className="w-16 h-16 text-gray-300 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900">No items found</h3>
                    <p className="text-gray-500 mt-1">Try searching for something else</p>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
