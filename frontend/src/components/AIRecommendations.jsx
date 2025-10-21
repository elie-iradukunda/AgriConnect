import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext.jsx';
import { Zap, TrendingUp, CloudRain, AlertTriangle, Loader2, Info } from 'lucide-react'; 

const AIRecommendations = () => {
    const { user } = useAuth(); // ✅ FIXED: use useAuth() instead of useContext(AuthContext)
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAI = async () => {
            setLoading(true);
            setError(null);

            const role = user?.role || 'guest';

            try {
                const res = await api.get(`/ai/recommendations?role=${role}&userId=${user?.id || ''}`);
                setRecommendations(res.data.recommendations || res.data);
            } catch (err) {
                console.error("AI Fetch Error:", err);
                setError("Failed to load AI insights. Market data may be unavailable.");
            } finally {
                setLoading(false);
            }
        };
        fetchAI();
    }, [user]);

    const getRecommendationStyle = (type) => {
        switch (type) {
            case 'price_optimize':
                return { icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' };
            case 'market_demand':
                return { icon: Zap, color: 'text-blue-600', bg: 'bg-blue-50' };
            case 'weather_alert':
                return { icon: CloudRain, color: 'text-red-600', bg: 'bg-red-50' };
            default:
                return { icon: Info, color: 'text-gray-600', bg: 'bg-gray-50' };
        }
    };

    const handleActionClick = (action, content) => {
        alert(`Action: ${action}\nRecommendation: ${content.substring(0, 50)}...`);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center border-b pb-2">
                <Zap className="w-6 h-6 mr-2 text-blue-600" />
                Personalized AI Insights
            </h2>

            {loading && (
                <div className="text-center py-6">
                    <Loader2 className="h-6 w-6 text-blue-500 animate-spin mx-auto mb-2" />
                    <p className="text-gray-600 text-sm">Analyzing market data...</p>
                </div>
            )}

            {error && (
                <div className="flex items-center p-4 bg-red-100 border border-red-300 rounded-lg text-red-800">
                    <AlertTriangle className="h-5 w-5 mr-3 flex-shrink-0" />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}

            {!loading && !error && recommendations.length === 0 && (
                <div className="p-6 text-center text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                    <p className="font-medium">No actionable insights for you right now.</p>
                    <p className="text-sm mt-1">Check back later or review your active listings.</p>
                </div>
            )}

            {!loading && recommendations.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {recommendations.map((rec, i) => {
                        const { icon: Icon, color, bg } = getRecommendationStyle(rec.type);
                        return (
                            <div
                                key={i}
                                className={`p-5 rounded-xl shadow-md ${bg} border border-gray-100 transition duration-300 hover:shadow-lg`}
                            >
                                <div className="flex items-start">
                                    <Icon className={`w-6 h-6 flex-shrink-0 mr-3 ${color}`} />
                                    <h3 className="text-lg font-bold text-gray-800 flex-grow">{rec.title}</h3>
                                </div>

                                <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                                    {rec.content}
                                </p>

                                {rec.action && (
                                    <button
                                        onClick={() => handleActionClick(rec.action, rec.content)}
                                        className={`mt-4 w-full text-sm font-semibold py-2 px-4 rounded-lg transition duration-150 
                                            bg-blue-600 text-white hover:bg-blue-700 shadow-md`}
                                    >
                                        {rec.action}
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default AIRecommendations;
