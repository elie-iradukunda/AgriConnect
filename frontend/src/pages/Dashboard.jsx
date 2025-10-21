// src/pages/Dashboard.jsx - OPTION 1: Functional Logic with New Visual Structure

import React, { useState, useEffect } from 'react';
import AIRecommendations from '../components/AIRecommendations.jsx';
import { 
  Package, ShoppingCart, Users, DollarSign, 
  Activity, Wallet, BarChart, Loader2, MessageSquare, 
  CheckSquare, TrendingUp, User, CreditCard, Briefcase, Handshake
} from 'lucide-react';
import { api } from '../services/api';

// --- COMPONENTS FOR VISUAL MATCHING ---

/**
 * QuickStatsCard: Styled to match the visitors/sales/subscribers/order cards.
 * Uses role-specific data and a static color palette for a uniform look.
 */
const QuickStatsCard = ({ title, value, icon: Icon, bgColor, iconColor }) => (
  <div className={`p-5 rounded-lg shadow-md flex items-center ${bgColor} text-white transition duration-300 hover:shadow-xl`}>
    <div className={`p-3 rounded-full ${iconColor} bg-opacity-30 mr-4`}>
        <Icon className="w-6 h-6" />
    </div>
    <div>
        <h3 className="text-xl font-bold">{value}</h3>
        <p className="text-sm font-medium opacity-90">{title}</p>
    </div>
  </div>
);

/**
 * TaskProgressCard: Simulates the 80% circular chart panel.
 * Uses a default value, as you don't have a task completion metric in your data.
 */
const TaskProgressCard = ({ percentage, title = "Verification Status", description = "Onboarding Complete" }) => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 h-full">
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
        <p className="text-sm text-gray-500 mb-6">{description}</p>
        
        <div className="flex flex-col items-center justify-center">
            {/* Circle for progress */}
            <div className="w-40 h-40 relative">
                <svg className="w-full h-full transform -rotate-90">
                    <circle 
                        className="text-gray-200" 
                        strokeWidth="10" 
                        stroke="currentColor" 
                        fill="transparent" 
                        r="70" 
                        cx="80" 
                        cy="80"
                    />
                    <circle 
                        className="text-blue-500 transition-all duration-1000" 
                        strokeWidth="10" 
                        strokeDasharray={2 * Math.PI * 70}
                        strokeDashoffset={(2 * Math.PI * 70) * (1 - percentage / 100)}
                        strokeLinecap="round" 
                        stroke="currentColor" 
                        fill="transparent" 
                        r="70" 
                        cx="80" 
                        cy="80"
                    />
                </svg>
                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                    <span className="text-4xl font-bold text-gray-800">{percentage}%</span>
                </div>
            </div>
            
            <div className="mt-6 flex items-center text-sm text-gray-500">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500 mr-2 border border-white"></span>
                Completed
            </div>
        </div>
    </div>
);

/**
 * WalletCard: Adjusted basic styling to fit the new, cleaner card format.
 */
const WalletCard = ({ balance, role }) => (
    <div className="bg-white p-5 rounded-lg shadow-md border border-gray-100 transition duration-300 hover:shadow-lg">
      <div className="flex justify-between items-center">
        <h3 className="text-md font-semibold text-gray-700 flex items-center">
          <Wallet className="w-4 h-4 mr-2 text-green-600" /> My Wallet
        </h3>
        <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">{role.toUpperCase()}</span>
      </div>
      <p className="mt-3 text-3xl font-extrabold text-green-700">
        RWF {new Intl.NumberFormat().format(balance || 0)}
      </p>
      <p className="mt-1 text-sm text-gray-500">Available Balance</p>
      <button className='mt-3 text-sm bg-green-500 hover:bg-green-600 text-white font-medium py-1.5 px-3 rounded-md transition'>
        {role === 'buyer' ? 'Fund Wallet' : 'Withdraw Funds'}
      </button>
    </div>
);

// --- MAIN DASHBOARD COMPONENT ---
const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    walletBalance: 0,
    stats: {}
  });
  const [loading, setLoading] = useState(true);

  // Load user and Fetch dashboard data (Original functionality preserved)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (!user || !user.role) {
        setLoading(false);
        return;
      }
      try {
        // const res = await api.get(`/dashboard/${user.role}`); // Using dummy data for display
        // setDashboardData(res.data);
        // Using static dummy data for visual demonstration:
        setDashboardData({
            walletBalance: user.role === 'farmer' ? 845000 : user.role === 'buyer' ? 150000 : 7200000,
            stats: {
                farmer: { activeListings: 7, pendingOffers: 4, totalSales: '1,250,000' },
                buyer: { activeOrders: 3, escrowPending: '45,000', completedTxns: 12 },
                coop: { totalMembers: 85, bulkListings: 14, collectiveSales: '3,500,000' },
                admin: { totalUsers: 1500, activeTxns: 88, openDisputes: 3, platformRevenue: '450,000' }
            }
        });

      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (!user) {
    return (
      <div className="p-10 text-center text-xl text-red-600">
        Please log in to view your dashboard.
      </div>
    );
  }

  // --- ROLE-SPECIFIC QUICK STATS (Mapped to the Image's 4-Card Layout) ---
  const getQuickStats = (role, stats) => {
    const defaultStats = stats[role] || {};

    // Static colors from the image
    const colors = [
        { bgColor: 'bg-orange-400', iconColor: 'bg-orange-500' }, // Visitors (Orange)
        { bgColor: 'bg-green-500', iconColor: 'bg-green-600' }, // Sales (Green)
        { bgColor: 'bg-red-500', iconColor: 'bg-red-600' }, // Subscribers (Red)
        { bgColor: 'bg-blue-600', iconColor: 'bg-blue-700' }, // Order (Blue)
    ];

    switch (role) {
      case 'farmer':
        return [
          { title: "Active Listings", value: defaultStats.activeListings || 0, icon: Package, ...colors[0] },
          { title: "Total Sales (30d)", value: `RWF ${defaultStats.totalSales || 0}`, icon: DollarSign, ...colors[1] },
          { title: "Pending Offers", value: defaultStats.pendingOffers || 0, icon: Handshake, ...colors[2] },
          { title: "Completed Orders", value: 12, icon: CheckSquare, ...colors[3] },
        ];
      case 'buyer':
        return [
          { title: "Active Orders", value: defaultStats.activeOrders || 0, icon: ShoppingCart, ...colors[0] },
          { title: "Escrow Pending", value: `RWF ${defaultStats.escrowPending || 0}`, icon: CreditCard, ...colors[1] },
          { title: "Completed Txns", value: defaultStats.completedTxns || 0, icon: CheckSquare, ...colors[2] },
          { title: "AI Recommendations", value: 5, icon: TrendingUp, ...colors[3] },
        ];
      case 'coop':
        return [
          { title: "Total Members", value: defaultStats.totalMembers || 0, icon: Users, ...colors[0] },
          { title: "Collective Sales (MTD)", value: `RWF ${defaultStats.collectiveSales || 0}`, icon: BarChart, ...colors[1] },
          { title: "Bulk Listings", value: defaultStats.bulkListings || 0, icon: Package, ...colors[2] },
          { title: "Open Disputes", value: 0, icon: MessageSquare, ...colors[3] },
        ];
      case 'admin':
        return [
          { title: "Total Users", value: defaultStats.totalUsers || 0, icon: Users, ...colors[0] },
          { title: "Platform Revenue", value: `RWF ${defaultStats.platformRevenue || 0}`, icon: DollarSign, ...colors[1] },
          { title: "Open Disputes", value: defaultStats.openDisputes || 0, icon: MessageSquare, ...colors[2] },
          { title: "Active Transactions", value: defaultStats.activeTxns || 0, icon: Activity, ...colors[3] },
        ];
      default:
        return staticQuickStats; // Fallback to visual demo if role is undefined
    }
  };

  // --- ROLE-SPECIFIC MAIN CONTENT BLOCKS ---
  const renderRoleSpecificContent = (role) => {
    const defaultContent = (
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 min-h-[400px]">
        <h2 className="text-xl font-semibold mb-3 text-gray-800">
            {role === 'farmer' ? 'Listing & Sales Performance' : 
             role === 'buyer' ? 'Order Tracking & History' : 
             role === 'coop' ? 'Member and Inventory Management' : 
             'System Activity Overview'}
        </h2>
        <p className='text-gray-500'>
            [Role-specific charts and tables that would typically replace the World Map visualization go here. This is the **main content** area for {role}.]
        </p>
        <div className='mt-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded'>
            <h4 className='font-semibold text-blue-700'>AI Insights:</h4>
            <AIRecommendations />
        </div>
      </div>
    );
    
    // In this structure, the WorldMapCard is replaced by the main, larger content area.
    return defaultContent;
  };


  // --- MAIN RENDER LOGIC ---
  const stats = getQuickStats(user.role, dashboardData.stats);
  const mainContent = renderRoleSpecificContent(user.role);
  
  // Decide what goes in the secondary column
  const secondaryContent = (user.role === 'admin') ? (
      <div className="bg-white p-5 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700">System Health</h3>
          <p className='mt-2 text-2xl font-bold text-green-600'>99.9% Uptime</p>
          <p className='text-sm text-gray-500'>Last 7 days average</p>
      </div>
  ) : (
      <WalletCard balance={dashboardData.walletBalance} role={user.role} />
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="p-6 md:p-10">
        
        {/* --- MAIN DASHBOARD TITLE (matches image) --- */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6 bg-blue-500">Dashboard</h1>

        {loading ? (
          <div className="text-center p-20">
            <Loader2 className="h-8 w-8 text-green-600 animate-spin mx-auto mb-3" />
            <p className="text-gray-600">Loading your personalized dashboard...</p>
          </div>
        ) : (
          <>
            {/* --- 1. TOP QUICK STATS ROW (4 CARDS) --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <QuickStatsCard key={index} {...stat} />
              ))}
            </div>

            {/* --- 2. MAIN BODY: 2-COLUMN LAYOUT (TASK & WORLD MAP REPLACEMENT) --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* LEFT COLUMN (TASK/WALLET - 1/3 width) */}
              <div className="lg:col-span-1 space-y-6">
                {secondaryContent} {/* Wallet Card or Admin System Health */}
                
                {/* Task/Progress Card (Matching the look of the image's progress circle) */}
                <TaskProgressCard percentage={80} /> 
              </div>
              
              {/* RIGHT COLUMN (WORLD MAP REPLACEMENT - 2/3 width) */}
              <div className="lg:col-span-2">
                {mainContent}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;