import React from 'react';
import { TrendingUp, Users, AlertCircle, Activity, Globe } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, trend, subtext }) => (
    <div className="stat-card">
        <div className="stat-info">
            <span className="stat-title">{title}</span>
            <h3 className="stat-value">{value}</h3>
            <div className={`stat-trend ${trend}`}>
                <TrendingUp size={14} className={trend === 'down' ? 'rotate-180' : ''} />
                <span>{change}</span>
            </div>
            {subtext && <p className="text-[10px] text-muted mt-1 uppercase font-bold tracking-wider">{subtext}</p>}
        </div>
        <div className={`stat-icon-wrapper ${trend}`}>
            <Icon size={24} />
        </div>
    </div>
);

const DashboardStats = ({ stats }) => {
    if (!stats) return null;

    const displayStats = [
        {
            title: 'Total Community Base',
            value: (124832 + (stats.total_patients || 0)).toLocaleString(),
            change: '+0.5%',
            icon: Users,
            trend: 'up',
            subtext: "Institutional + Regional"
        },
        {
            title: 'Community Health Sync',
            value: stats.community_sync || 'Checking...',
            change: '0.0%',
            icon: Globe,
            trend: 'up',
            subtext: stats.community_sync === 'Aligned' ? 'Trends Match' : 'Divergent Patterns'
        },
        {
            title: 'Institutional Acuity',
            value: stats.admitted_count || 0,
            change: stats.local_vs_community_delta || 'Stable',
            icon: Activity,
            trend: stats.local_vs_community_delta?.startsWith('+') ? 'up' : 'down',
            subtext: "vs Regional Median"
        },
        {
            title: 'ICU Resource Buffer',
            value: stats.icu_occupancy || 0,
            change: 'Safe',
            icon: AlertCircle,
            trend: 'up',
            subtext: "Critical Occupancy"
        },
    ];

    return (
        <div className="stats-grid">
            {displayStats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
};

export default DashboardStats;
