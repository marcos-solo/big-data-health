import React from 'react';
import { Lightbulb, AlertCircle, BarChart3, TrendingUp } from 'lucide-react';

const DecisionSupport = ({ stats }) => {
    if (!stats) return null;

    const insights = [
        {
            title: "Community Alignment",
            description: stats.community_sync === "Aligned"
                ? "Institutional trends match regional outbreaks. Continue current resource allocation."
                : `Local data diverges from community. Top regional threat is ${stats.top_community_threat}. Recommend screening for this.`,
            icon: BarChart3,
            type: stats.community_sync === "Aligned" ? "success" : "warning"
        },
        {
            title: "Resource Continuity",
            description: stats.icu_occupancy > 5
                ? "ICU occupancy is high. Consider delaying elective procedures to maintain buffer."
                : "Operational capacity is stable. Resource levels are adequate for current throughput.",
            icon: AlertCircle,
            type: stats.icu_occupancy > 5 ? "danger" : "info"
        },
        {
            title: "Predictive Guidance",
            description: `Community analysis predicts a ${stats.local_vs_community_delta} surge in respiratory cases. Suggest increasing sterile stock.`,
            icon: TrendingUp,
            type: "insight"
        }
    ];

    return (
        <div className="chart-card card bg-white">
            <div className="chart-header flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold">Evidence-Based Decision Support</h2>
                    <p className="text-sm text-muted">Big Data-driven operative information for resource management</p>
                </div>
                <Lightbulb size={24} className="text-amber-500" />
            </div>

            <div className="flex flex-col gap-4">
                {insights.map((insight, index) => {
                    const Icon = insight.icon;
                    return (
                        <div key={index} className={`p-4 rounded-lg border flex gap-4 ${insight.type === 'success' ? 'bg-emerald-50 border-emerald-100' :
                            insight.type === 'warning' ? 'bg-amber-50 border-amber-100' :
                                insight.type === 'danger' ? 'bg-red-50 border-red-100' :
                                    insight.type === 'insight' ? 'bg-indigo-50 border-indigo-100' :
                                        'bg-slate-50 border-slate-100'
                            }`}>
                            <div className={`p-2 rounded-full h-fit ${insight.type === 'success' ? 'bg-emerald-100 text-emerald-600' :
                                insight.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                                    insight.type === 'danger' ? 'bg-red-100 text-red-600' :
                                        insight.type === 'insight' ? 'bg-indigo-100 text-indigo-600' :
                                            'bg-slate-100 text-slate-600'
                                }`}>
                                <Icon size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">{insight.title}</h4>
                                <p className="text-sm text-slate-700 leading-relaxed">{insight.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                <p className="text-xs text-slate-500 italic">
                    Note: Recommendations are based on bridging institutional (Local DB) and community (PySpark Engine) health datasets.
                </p>
            </div>
        </div>
    );
};

export default DecisionSupport;
