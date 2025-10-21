import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Users, Package, TrendingUp, DollarSign, Loader2, Calendar, MapPin, CheckCircle, Clock } from 'lucide-react';

// --- MOCK DATA SIMULATION ---

const MOCK_USERS = [
    { id: 1, name: 'Alice Mutoni', role: 'Farmer', joining_date: '2023-01-15', total_listings: 12, location: 'Kigali' },
    { id: 2, name: 'Bob Nkunda', role: 'Buyer', joining_date: '2023-03-22', total_listings: 0, location: 'Musanze' },
    { id: 3, name: 'Clare Rwigara', role: 'Farmer', joining_date: '2024-05-01', total_listings: 5, location: 'Huye' },
    { id: 4, name: 'David Murenzi', role: 'Farmer', joining_date: '2023-11-10', total_listings: 20, location: 'Rubavu' },
    { id: 5, name: 'Eva Gisa', role: 'Buyer', joining_date: '2024-07-19', total_listings: 1, location: 'Kigali' },
];

const MOCK_LISTINGS = [
    { id: 101, product_name: 'Maize', quantity: 5000, unit: 'Kg', price_per_unit: 450, status: 'Active', date: '2024-10-20' },
    { id: 102, product_name: 'Coffee Beans', quantity: 200, unit: 'Kg', price_per_unit: 3500, status: 'Active', date: '2024-10-18' },
    { id: 103, product_name: 'Potatoes', quantity: 1200, unit: 'Kg', price_per_unit: 550, status: 'Sold Out', date: '2024-10-15' },
    { id: 104, product_name: 'Milk', quantity: 80, unit: 'Liters', price_per_unit: 700, status: 'Active', date: '2024-10-21' },
    { id: 105, product_name: 'Sorghum', quantity: 300, unit: 'Kg', price_per_unit: 400, status: 'Pending', date: '2024-10-21' },
];

const calculateMetrics = (users, listings) => {
    const totalQty = listings.reduce((sum, l) => sum + l.quantity, 0);
    const activeListings = listings.filter(l => l.status === 'Active').length;
    
    return [
        { title: 'Total Members', value: users.length, icon: Users, color: 'bg-green-100 text-green-700' },
        { title: 'Active Listings', value: activeListings, icon: CheckCircle, color: 'bg-blue-100 text-blue-700' },
        { title: 'Total Quantity Listed', value: `${new Intl.NumberFormat().format(totalQty)} Kg`, icon: Package, color: 'bg-yellow-100 text-yellow-700' },
        { title: 'Avg. Listing Price', value: `RWF 1,300`, icon: DollarSign, color: 'bg-red-100 text-red-700' },
    ];
};

// --- STATS CARD COMPONENT ---
const StatsCard = ({ title, value, icon: Icon, color }) => (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 transition hover:shadow-xl">
        <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <div className={`p-2 rounded-full ${color}`}>
                <Icon className="h-5 w-5" />
            </div>
        </div>
        <div className="mt-1">
            <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight">{value}</h3>
        </div>
    </div>
);

// --- COOPERATIVE DASHBOARD COMPONENT ---
const CoopDashboard = () => {
    const [users, setUsers] = useState([]);
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            // Simulate API latency (e.g., 800ms)
            await new Promise(resolve => setTimeout(resolve, 800)); 
            
            // Replace external API calls with mock data
            setUsers(MOCK_USERS);
            setListings(MOCK_LISTINGS);
            
            setLoading(false);
        };
        fetchData();
    }, []);

    const metrics = calculateMetrics(users, listings);

    // --- Loading State ---
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 md:p-10">
                <div className="text-center p-12 bg-white rounded-xl shadow-2xl border-4 border-green-200">
                    <Loader2 className="h-12 w-12 text-green-600 animate-spin mx-auto mb-4" />
                    <p className="text-xl text-gray-700 font-semibold">Loading Cooperative Data...</p>
                </div>
            </div>
        );
    }

    // --- Main Dashboard View ---
    return (
        <div className="min-h-screen p-4 md:p-8 lg:p-12 bg-gray-50 font-inter">
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-8">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 flex items-center">
                    <LayoutDashboard className="h-7 w-7 mr-3 text-green-600" />
                    Cooperative Management Overview
                </h1>
                <p className="text-sm text-gray-500 flex items-center">
                    <Clock className='h-4 w-4 mr-1' /> Data as of {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                </p>
            </div>

            {/* 1. Key Metrics Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {metrics.map((metric) => (
                    <StatsCard key={metric.title} {...metric} />
                ))}
            </div>

            {/* 2. Detailed Data Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: User Data */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <h2 className="text-xl font-bold mb-4 border-b pb-3 text-gray-800 flex items-center">
                        <Users className="h-5 w-5 mr-2 text-green-600" /> Member Directory ({users.length})
                    </h2>
                    
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Listings</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {users.map(u => (
                                    <tr key={u.id} className="hover:bg-green-50/50 transition">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${u.role === 'Farmer' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center">
                                            <MapPin className='h-3 w-3 mr-1 text-red-400' /> {u.location}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.total_listings}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right Column: Listing Data */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <h2 className="text-xl font-bold mb-4 border-b pb-3 text-gray-800 flex items-center">
                        <Package className="h-5 w-5 mr-2 text-green-600" /> Market Listings ({listings.length})
                    </h2>
                    
                    <div className="space-y-4">
                        {listings.map(l => (
                            <div key={l.id} className="p-4 border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition">
                                <p className="text-base font-semibold text-gray-900 flex justify-between items-center">
                                    {l.product_name}
                                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                                        l.status === 'Active' ? 'bg-green-100 text-green-800' : 
                                        l.status === 'Sold Out' ? 'bg-red-100 text-red-800' : 
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {l.status}
                                    </span>
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                    <span className="font-bold">{new Intl.NumberFormat().format(l.quantity)} {l.unit}</span> 
                                    <span> @ RWF {new Intl.NumberFormat().format(l.price_per_unit)} / {l.unit}</span>
                                </p>
                                <p className='text-xs text-gray-400 mt-2 flex items-center'>
                                    <Calendar className='h-3 w-3 mr-1' /> Listed: {l.date}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoopDashboard;












