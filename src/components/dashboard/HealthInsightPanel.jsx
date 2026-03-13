import { motion } from "framer-motion";
import { Activity, HeartPulse, AlertTriangle, CheckCircle2, ShieldCheck, Heart } from "lucide-react";
import { Card, CardContent } from "../ui/Card";
import { cn } from "../../lib/utils";

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export function HealthInsightPanel({ data }) {
    if (!data) return null;

    const {
        health_summary,
        health_score,
        risk_level,
        lifestyle_analysis,
        patterns_identified,
        risk_indicators,
        recommendations,
        preventive_suggestions
    } = data;

    const getRiskColor = (level) => {
        switch (level?.toLowerCase()) {
            case 'low': return 'text-green-600 bg-green-50 border-green-200';
            case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
            case 'high': return 'text-red-600 bg-red-50 border-red-200';
            default: return 'text-slate-600 bg-slate-50 border-slate-200';
        }
    };

    const scoreColor = health_score >= 80 ? 'text-green-500' : health_score >= 60 ? 'text-orange-500' : 'text-red-500';

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6"
        >
            {/* Header / Main Summary Card */}
            <motion.div variants={itemVariants}>
                <Card className="bg-gradient-to-br from-primary-900 to-primary text-white overflow-visible relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <HeartPulse size={120} />
                    </div>
                    <CardContent className="p-6 relative z-10">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-primary-100 text-sm font-semibold uppercase tracking-wider mb-1">AI Analysis Summary</h3>
                                <h2 className="text-2xl font-bold">Health Overview</h2>
                            </div>

                            {health_score && (
                                <div className="flex flex-col items-center justify-center bg-white rounded-2xl p-3 shadow-lg transform -translate-y-2">
                                    <span className={cn("text-3xl font-black leading-none", scoreColor)}>{health_score}</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Score</span>
                                </div>
                            )}
                        </div>

                        <p className="text-lg leading-relaxed text-primary-50 mb-6 font-medium">
                            {health_summary}
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <span className={cn(
                                "px-4 py-1.5 rounded-full text-sm font-bold border shadow-sm flex items-center",
                                getRiskColor(risk_level)
                            )}>
                                <AlertTriangle size={16} className="mr-2" />
                                Risk Level: {risk_level}
                            </span>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Grid for Lifestyle and Patterns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={itemVariants}>
                    <Card className="h-full border-t-4 border-t-blue-400">
                        <CardContent className="p-5">
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="bg-blue-50 p-2 rounded-lg text-blue-500">
                                    <Activity size={20} />
                                </div>
                                <h3 className="font-bold text-slate-800">Lifestyle & Vitals Analysis</h3>
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {lifestyle_analysis}
                            </p>
                        </CardContent>
                    </Card>
                </motion.div>

                {patterns_identified && patterns_identified.length > 0 && (
                    <motion.div variants={itemVariants}>
                        <Card className="h-full border-t-4 border-t-purple-400">
                            <CardContent className="p-5">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="bg-purple-50 p-2 rounded-lg text-purple-500">
                                        <Heart size={20} />
                                    </div>
                                    <h3 className="font-bold text-slate-800">Identified Patterns</h3>
                                </div>
                                <ul className="space-y-3">
                                    {patterns_identified.map((pattern, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <div className="min-w-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 mr-3" />
                                            <span className="text-sm text-slate-600 leading-relaxed">{pattern}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </div>

            {/* Risk Indicators and Recommendations */}
            <motion.div variants={itemVariants}>
                <Card>
                    <div className="divide-y divide-slate-100">
                        {risk_indicators && risk_indicators.length > 0 && (
                            <div className="p-5">
                                <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                                    <AlertTriangle className="text-orange-500 mr-2" size={18} />
                                    Risk Indicators
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {risk_indicators.map((risk, idx) => (
                                        <span key={idx} className="bg-red-50 text-red-600 border border-red-100 px-3 py-1.5 rounded-lg text-sm font-medium">
                                            {risk}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {recommendations && recommendations.length > 0 && (
                            <div className="p-5 bg-slate-50/50">
                                <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                                    <CheckCircle2 className="text-green-500 mr-2" size={18} />
                                    Actionable Recommendations
                                </h3>
                                <ul className="space-y-3">
                                    {recommendations.map((rec, idx) => (
                                        <li key={idx} className="flex items-start bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                            <CheckCircle2 size={18} className="text-primary mt-0.5 mr-3 shrink-0" />
                                            <span className="text-sm text-slate-700 font-medium">{rec}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </Card>
            </motion.div>

            {/* Preventive Suggestions */}
            {preventive_suggestions && preventive_suggestions.length > 0 && (
                <motion.div variants={itemVariants}>
                    <h3 className="font-bold text-slate-800 mb-4 tracking-tight px-1">Preventive Care Suggestions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {preventive_suggestions.map((sug, idx) => (
                            <Card key={idx} className="hover:shadow-md transition-shadow">
                                <CardContent className="p-4">
                                    <div className="flex items-start space-x-3">
                                        <div className="bg-teal-50 text-teal-600 p-2 rounded-lg shrink-0">
                                            <ShieldCheck size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-800 text-sm mb-1">{sug.title}</h4>
                                            <p className="text-xs text-slate-500 leading-relaxed">{sug.description}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Disclaimer */}
            <motion.div variants={itemVariants} className="text-center pt-4 pb-8">
                <p className="text-xs text-slate-400 font-medium max-w-sm mx-auto flex items-center justify-center">
                    <AlertTriangle size={12} className="mr-1.5" />
                    This AI-generated analysis is not a medical diagnosis. Please consult your doctor.
                </p>
            </motion.div>

        </motion.div>
    );
}
