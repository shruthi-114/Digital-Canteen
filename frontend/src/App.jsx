import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Navbar';

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <Router>
                    <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-900">
                        <Navbar />
                        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                            <AppRoutes />
                        </main>
                        <Toaster position="bottom-right" />
                    </div>
                </Router>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
