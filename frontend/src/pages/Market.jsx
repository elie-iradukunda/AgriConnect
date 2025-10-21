import React, { useEffect, useState, useContext, createContext } from 'react';
import { MapPin, Search, ChevronLeft, ChevronRight, Zap, Loader2, Filter, DollarSign, Package, ShoppingCart, X, Trash2 } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api/listings';

// --- Cart Context ---
const CartContext = createContext();
const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(p => p.id === product.id);
            if (existing) return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
            return [...prev, { ...product, quantity: 1 }];
        });
    };
    const removeFromCart = (id) => setCart(prev => prev.filter(p => p.id !== id));
    const clearCart = () => setCart([]);
    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems }}>
            {children}
        </CartContext.Provider>
    );
};

// --- Listing Card ---
const ListingCard = ({ listing, showAddCart = false }) => {
    const fallbackImage = `https://source.unsplash.com/400x200/?${listing.product_name || 'agriculture'}`;
    const { addToCart } = useContext(CartContext);

    return (
        <div className="border border-gray-100 bg-white p-5 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
            <div className="mb-4 h-40 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                <img src={listing.image_url || fallbackImage} alt={listing.product_name} className="w-full h-full object-cover" onError={e => e.target.src = fallbackImage} />
            </div>
            <div>
                <h2 className="text-2xl font-extrabold mb-2 text-green-700">{listing.product_name}</h2>
                <p className="text-gray-600 text-sm flex items-center mb-1"><MapPin className="h-4 w-4 mr-1 text-red-500" />{listing.user_location}</p>
                <p className="text-base font-semibold flex items-center"><Package className="h-4 w-4 mr-1 text-gray-400" />{listing.quantity} {listing.unit}</p>
                {listing.ai_suggestion && <p className="text-xs text-blue-700 flex items-center mt-2 p-2 bg-blue-50 rounded-lg border border-blue-200"><Zap className="h-3 w-3 mr-1" />AI Forecast: RWF {new Intl.NumberFormat().format(listing.ai_suggestion)}</p>}
                <p className="text-3xl font-black text-gray-900 mt-3">RWF {new Intl.NumberFormat().format(listing.price)} <span className="text-sm text-gray-500 ml-1">/ {listing.unit}</span></p>
            </div>
            {showAddCart && (
                <button onClick={() => addToCart(listing)} className="mt-3 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-full flex items-center justify-center text-sm">
                    <ShoppingCart className="h-4 w-4 mr-1" /> Add to Cart
                </button>
            )}
        </div>
    );
};

// --- Content View ---
const ContentView = ({ showCartButton = true }) => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ product: '', location: '', minPrice: '', maxPrice: '' });
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const listingsPerPage = 9;
    const [totalListings, setTotalListings] = useState(0);
    const totalPages = Math.ceil(totalListings / listingsPerPage) || 1;

    const fetchListings = async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams({
                page: currentPage,
                limit: listingsPerPage,
                product: filters.product,
                location: filters.location,
                search: searchTerm
            });
            const res = await fetch(`${API_BASE_URL}?${query}`);
            if (!res.ok) throw new Error(`HTTP Error! Status: ${res.status}`);
            const data = await res.json();
            setListings(data.listings || data);
            setTotalListings(data.totalCount || data.length);
        } catch (err) {
            console.error(err);
            setListings([]);
            setTotalListings(0);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchListings();
    }, [filters, searchTerm, currentPage]);

    return (
        <div className="flex flex-col lg:flex-row lg:space-x-8">
            <aside className="w-full lg:w-1/4 mb-8 lg:mb-0">
                <div className="p-6 bg-white border rounded-xl shadow-xl">
                    <h2 className="text-xl font-bold mb-6 text-green-700 flex items-center"><Filter className="h-5 w-5 mr-2" /> Filters</h2>
                    <input type="text" placeholder="Search..." value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }} className="w-full mb-4 p-3 border rounded-lg" />
                    <input type="text" name="location" placeholder="Location" value={filters.location} onChange={e => { setFilters({ ...filters, location: e.target.value }); setCurrentPage(1); }} className="w-full mb-4 p-3 border rounded-lg" />
                    <input type="text" name="product" placeholder="Product" value={filters.product} onChange={e => { setFilters({ ...filters, product: e.target.value }); setCurrentPage(1); }} className="w-full mb-4 p-3 border rounded-lg" />
                </div>
            </aside>
            <main className="w-full lg:w-3/4">
                {loading ? <div className="text-center p-12"><Loader2 className="h-10 w-10 text-green-600 animate-spin mx-auto" /></div> :
                    listings.length === 0 ? <div className="text-center p-16 bg-white rounded-xl border-4 border-dashed border-gray-200 text-gray-600"><Zap className="h-8 w-8 text-green-400 mx-auto mb-4" /><p>No listings found</p></div> :
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {listings.map(l => <ListingCard key={l.id} listing={l} showAddCart={showCartButton} />)}
                        </div>
                }
                {totalListings > listingsPerPage && (
                    <div className="mt-12 flex justify-center items-center space-x-6">
                        <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} className="p-3 border rounded-full hover:bg-green-50"><ChevronLeft className="h-5 w-5" /></button>
                        <span className="text-lg font-medium">Page {currentPage} of {totalPages}</span>
                        <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage >= totalPages} className="p-3 border rounded-full hover:bg-green-50"><ChevronRight className="h-5 w-5" /></button>
                    </div>
                )}
            </main>
        </div>
    );
};

// --- Cart ---
const Cart = ({ setView }) => {
    const { cart, removeFromCart, clearCart, totalItems } = useContext(CartContext);
    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 bg-white shadow-2xl rounded-xl mt-8">
            <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h1 className="text-3xl font-extrabold text-gray-800 flex items-center">
                    <ShoppingCart className="h-6 w-6 mr-3 text-green-600" /> Your Cart ({totalItems} items)
                </h1>
                <button onClick={() => setView('market')} className="flex items-center text-sm font-semibold text-gray-600 hover:text-green-700 transition"><ChevronLeft className="h-4 w-4 mr-1" /> Back</button>
            </div>
            {cart.length === 0 ? <div className="text-center p-16 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">Your cart is empty.</div> :
                <div className="space-y-4">
                    {cart.map(item => (
                        <div key={item.id} className="flex justify-between items-center p-4 border rounded-lg">
                            <div><span className="font-semibold">{item.product_name}</span> <span>({item.quantity} x RWF {item.price})</span></div>
                            <div className="flex items-center space-x-4">
                                <span className="font-bold">RWF {item.price * item.quantity}</span>
                                <button onClick={() => removeFromCart(item.id)} className="text-red-600"><X className="h-5 w-5" /></button>
                            </div>
                        </div>
                    ))}
                    <div className="mt-6 flex justify-between items-center">
                        <span className="text-2xl font-black">Total: RWF {total}</span>
                        <div className="flex space-x-4">
                            <button onClick={clearCart} className="bg-red-100 text-red-700 px-6 py-2 rounded-full flex items-center"><Trash2 className="h-5 w-5 mr-2" /> Clear</button>
                            <button className="bg-green-700 text-white px-6 py-2 rounded-full">Checkout</button>
                        </div>
                    </div>
                </div>
            }
        </div>
    );
};

// --- Market Component ---
const Market = () => {
    const [view, setView] = useState('market');

    const Header = () => {
        const { totalItems } = useContext(CartContext);
        return (
            <header className="bg-white shadow-lg sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-black text-green-700">AgriConnect</h1>
                    <nav className="flex items-center space-x-4">
                        <button onClick={() => setView('market')} className={`px-3 py-2 rounded-lg font-semibold ${view==='market'?'bg-green-50 text-green-700':'text-gray-600 hover:text-green-700 hover:bg-gray-50'}`}>Marketplace</button>
                        <button onClick={() => setView('listings')} className={`px-3 py-2 rounded-lg font-semibold ${view==='listings'?'bg-green-50 text-green-700':'text-gray-600 hover:text-green-700 hover:bg-gray-50'}`}>Listings</button>
                        <button onClick={() => setView('cart')} className={`px-3 py-2 rounded-full relative flex items-center ${view==='cart'?'bg-green-700 text-white':'text-gray-600 hover:text-green-700 hover:bg-gray-100'}`}>
                            <ShoppingCart className="h-6 w-6" />
                            {totalItems>0 && <span className={`absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 w-5 h-5 text-xs font-bold flex items-center justify-center ${view==='cart'?'bg-white text-green-700':'bg-red-500 text-white'} rounded-full`}>{totalItems}</span>}
                        </button>
                    </nav>
                </div>
            </header>
        );
    }

    return (
        <CartProvider>
            <div className="min-h-screen bg-gray-50 font-inter">
                <Header />
                <div className="p-4 md:p-8 max-w-7xl mx-auto">
                    {view==='market' && <ContentView showCartButton={true} />}
                    {view==='listings' && <ContentView showCartButton={false} />}
                    {view==='cart' && <Cart setView={setView} />}
                </div>
            </div>
        </CartProvider>
    );
};

export default Market;
