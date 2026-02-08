import React, { useState, useEffect } from 'react';
import { Bell, ShieldCheck, Zap, AlertTriangle } from 'lucide-react';

const icons = {
    alert: AlertTriangle,
    insight: Zap,
    security: ShieldCheck,
    info: Bell
};

const colors = {
    alert: 'text-red-500 bg-red-50',
    insight: 'text-purple-500 bg-purple-50',
    security: 'text-green-500 bg-green-50',
    info: 'text-blue-500 bg-blue-50'
};

const LiveFeed = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchActivities = async () => {
        try {
            const response = await fetch("http://localhost:8000/patients/analytics/recent-activity/");
            const data = await response.json();
            if (Array.isArray(data)) {
                setItems(data);
            }
        } catch (error) {
            console.error("Error fetching activities:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchActivities();
        const interval = setInterval(fetchActivities, 10000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (timeStr) => {
        const date = new Date(timeStr);
        const now = new Date();
        const diffInSecs = Math.floor((now - date) / 1000);

        if (diffInSecs < 60) return 'Just now';
        if (diffInSecs < 3600) return `${Math.floor(diffInSecs / 60)} mins ago`;
        if (diffInSecs < 86400) return `${Math.floor(diffInSecs / 3600)} hours ago`;
        return date.toLocaleDateString();
    };

    return (
        <div className="live-feed-card">
            <div className="card-header">
                <h2 className="card-title">Live Big Data Feed</h2>
                <div className="live-indicator">
                    <span className="dot"></span>
                    LIVE
                </div>
            </div>
            <div className="feed-container">
                {items.length === 0 ? (
                    <p className="text-muted text-center p-4">No recent clinical activity detected.</p>
                ) : (
                    items.map((item) => {
                        const Icon = icons[item.type] || Bell;
                        return (
                            <div key={item.id} className="feed-item fade-in">
                                <div className={`feed-icon ${item.type}`}>
                                    <Icon size={18} />
                                </div>
                                <div className="feed-content">
                                    <p className="feed-message">{item.message}</p>
                                    <span className="feed-time">{formatTime(item.time)}</span>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default LiveFeed;
