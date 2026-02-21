import { useState } from 'react';
import { ShoppingBag, User, Home, Search } from 'lucide-react';

const PremiumDashboard = () => {
    const foodItems = [
        { id: 1, name: 'Masala Dosa', price: 60, image: '/images/masala_dosa.png' },
        { id: 2, name: 'Chicken Biryani', price: 80, image: '/images/chicken_biryani.png' },
        { id: 3, name: 'Veg Sandwich', price: 50, image: '/images/veg_sandwich.png' },
        { id: 4, name: 'Cold Coffee', price: 45, image: '/images/cold_coffee.png' }
    ];

    return (
        <div className="flex justify-center items-center min-h-screen bg-[#121212] font-['Outfit']">
            {/* Mockup Frame */}
            <div className="w-[375px] h-[812px] bg-[#000000] rounded-[40px] border-[4px] border-[#1a1a1a] shadow-[0_0_50px_rgba(255,98,0,0.15)] overflow-hidden flex flex-col relative">

                {/* Browser Tab Bar Mockup */}
                <div className="h-11 bg-pink-500/5 flex items-center px-5 border-b border-white/5">
                    <span className="text-[10px] text-gray-500 font-medium">Digital Canteen - What are you craving?</span>
                </div>

                {/* Main Content */}
                <div className="flex-1 bg-gradient-to-br from-[#0A0F1E] to-[#000000] p-6 overflow-y-auto custom-scrollbar">

                    {/* Header */}
                    <div className="flex justify-center items-center gap-2.5 mt-6 mb-10">
                        <h1 className="text-white text-2xl font-bold tracking-tight">What are you craving?</h1>
                        <div className="w-3.5 h-3.5 bg-[#FF6200] rotate-45 shadow-[0_0_10px_#FF6200]"></div>
                    </div>

                    {/* Food Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {foodItems.map((item) => (
                            <div
                                key={item.id}
                                className="group relative bg-[#161B2E] rounded-3xl overflow-hidden aspect-[1/1.1] border border-[#FF6200]/5 hover:border-[#FF6200]/30 transition-all duration-300 shadow-[6px_6px_12px_#05070f,-6px_-6px_12px_#0f172d] hover:-translate-y-1"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover brightness-[0.8] group-hover:brightness-90 transition-all"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                                    <h3 className="text-white font-bold text-base mb-1 drop-shadow-md">{item.name}</h3>
                                    <span className="text-[#FF6200] font-bold text-xl">₹{item.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Search / Filter Section (Quick addition for app feel) */}
                    <div className="mt-8 bg-white/5 rounded-2xl p-4 flex items-center justify-between border border-white/5">
                        <div className="flex items-center gap-3">
                            <Search className="w-5 h-5 text-gray-500" />
                            <span className="text-gray-500 text-sm">Search for snacks...</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Navigation */}
                <div className="h-[70px] bg-black border-t border-white/5 flex justify-around items-center px-4">
                    <button className="flex flex-col items-center text-[#FF6200]">
                        <Home className="w-6 h-6" />
                    </button>
                    <button className="flex flex-col items-center text-gray-600 hover:text-white transition-colors">
                        <ShoppingBag className="w-6 h-6" />
                    </button>
                    <button className="flex flex-col items-center text-gray-600 hover:text-white transition-colors">
                        <User className="w-6 h-6" />
                    </button>
                </div>

                {/* iPhone Notch Spacer */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-[#1a1a1a] rounded-b-2xl"></div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap');
                
                .custom-scrollbar::-webkit-scrollbar {
                    width: 0px;
                }
            `}} />
        </div>
    );
};

export default PremiumDashboard;
