import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import DashboardStats from "./DashboardStats";
import LiveFeed from "./LiveFeed";
import DecisionSupport from "./DecisionSupport";
import { Activity } from "lucide-react";

const COLORS = ["#8b5cf6", "#06b6d4", "#f43f5e", "#fbbf24", "#10b981", "#3b82f6", "#ec4899", "#a855f7", "#14b8a6", "#f97316"];

const BigDataDashboard = () => {
    const [trends, setTrends] = useState([]);
    const [demographics, setDemographics] = useState([]);
    const [summaryStats, setSummaryStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [trendsRes, demoRes, summaryRes] = await Promise.all([
                    fetch("http://localhost:8000/patients/analytics/trends/"),
                    fetch("http://localhost:8000/patients/analytics/demographics/"),
                    fetch("http://localhost:8000/patients/analytics/summary/")
                ]);

                const trendsData = await trendsRes.json();
                const demoData = await demoRes.json();
                const summaryData = await summaryRes.json();


                if (trendsData.error || demoData.error || summaryData.error) {
                    setError(trendsData.error || demoData.error || summaryData.error);
                } else {
                    setTrends(Array.isArray(trendsData) ? trendsData : []);
                    setDemographics(Array.isArray(demoData) ? demoData : []);
                    setSummaryStats(summaryData);
                }
            } catch (error) {
                console.error("Error fetching big data analytics:", error);
                setError("Could not connect to the analytics server.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return (
        <div className="error-container text-gray-600">
            <h1 className="dashboard-title">Initializing Big Data Analytics...</h1>
            <div className="loading-spinner"></div>
            <p className="mt-4 text-sm italic">Processing 100k+ records using PySpark architecture</p>
        </div>
    );

    if (error) return (
        <div className="error-container">
            <h1 className="dashboard-title" style={{ color: '#ef4444' }}>Analytics Outage</h1>
            <div className="error-card">
                <p style={{ color: '#ef4444', fontWeight: 'bold' }}>Failed to load Big Data insights:</p>
                <p className="text-gray-600 mt-2">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="retry-btn"
                >
                    Retry Data Link
                </button>
            </div>
        </div>
    );

    return (
        <div className="dashboard-container">
            <header className="mb-8">
                <h1 className="dashboard-title">Big Data Command Center</h1>
                <p className="text-muted">Real-time predictive analytics and population health monitoring.</p>
            </header>

            <DashboardStats stats={summaryStats} />

            <div className="dashboard-grid-main">
                <div className="flex flex-col gap-8">
                    {/* Disease Trends Chart */}
                    <div className="chart-card">
                        <div className="chart-header flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-xl font-bold">Distributed Disease Prevalence</h2>
                                <p className="text-sm text-muted">Analysis of 124,832 historical data points</p>
                            </div>
                            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">SPARK DISTRIBUTED ENGINE</span>
                        </div>
                        <div className="chart-wrapper">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={trends} layout="vertical" margin={{ left: 30, right: 30 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="disease" type="category" width={150} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)' }}
                                        itemStyle={{ color: '#f8fafc' }}
                                    />
                                    <Bar dataKey="count" fill="url(#purpleGradient)" radius={[0, 4, 4, 0]} name="Cases" barSize={20} />
                                    <defs>
                                        <linearGradient id="purpleGradient" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stopColor="#8b5cf6" />
                                            <stop offset="100%" stopColor="#c084fc" />
                                        </linearGradient>
                                    </defs>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="chart-card floating-3d">
                        <DecisionSupport stats={summaryStats} />
                    </div>

                    {/* Demographics Chart */}
                    <div className="chart-card">
                        <div className="chart-header flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-xl font-bold">Demographic Vulnerability Analysis</h2>
                                <p className="text-sm text-muted">Correlating age groups to admission risk</p>
                            </div>
                            <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">AI CLUSTER</span>
                        </div>
                        <div className="chart-wrapper">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={demographics}
                                        dataKey="count"
                                        nameKey="age_group"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={120}
                                        paddingAngle={5}
                                        fill="#06b6d4"
                                        stroke="none"
                                        label={({ age_group }) => `${age_group}s`}
                                    >
                                        {demographics.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                                    />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="sidebar-aux flex flex-col gap-6">
                    <div className="chart-card bg-blue-900 text-white border-none shadow-xl floating-3d">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold">Node Intelligence</h3>
                            <Activity size={20} className="text-emerald-400" />
                        </div>
                        <div className="flex flex-col gap-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-blue-200">Processing Node A</span>
                                <span className="text-emerald-400 font-mono">98% Load</span>
                            </div>
                            <div className="w-full bg-blue-800 h-1 rounded-full overflow-hidden">
                                <div className="bg-emerald-400 h-full w-[98%]"></div>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-blue-200">Latency</span>
                                <span className="text-blue-100 font-mono">12ms</span>
                            </div>
                        </div>
                    </div>

                    <LiveFeed />

                    <div className="info-banner">
                        <h4 className="font-semibold text-blue-900 mb-2">Big Data Analysis</h4>
                        <p className="text-blue-800 text-sm">
                            Our distributed PySpark engine is processing <strong>124,832 active records</strong>. Every registration and diagnosis updates the prediction model in real-time.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BigDataDashboard;
