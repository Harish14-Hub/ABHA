import { motion } from "framer-motion";
import { FileText, Calendar, Activity, Pill, ChevronRight, QrCode } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";
import { Avatar } from "../components/ui/Avatar";

const actionCards = [
    { title: "Health Records", icon: FileText, color: "text-blue-500", bg: "bg-blue-50" },
    { title: "Appointments", icon: Calendar, color: "text-purple-500", bg: "bg-purple-50" },
    { title: "Lab Reports", icon: Activity, color: "text-green-500", bg: "bg-green-50" },
    { title: "Prescriptions", icon: Pill, color: "text-orange-500", bg: "bg-orange-50" },
];

const recentActivity = [
    { title: "Blood Test Report", date: "Today, 10:30 AM", type: "Lab" },
    { title: "Dr. Sharma Visit", date: "Yesterday, 4:15 PM", type: "Consultation" },
    { title: "Paracetamol Prescribed", date: "2 days ago", type: "Prescription" },
];

export function Dashboard() {
    return (
        <div className="p-6 space-y-6 pt-12">
            <header className="flex justify-between items-center">
                <div>
                    <p className="text-sm font-medium text-slate-500">Good Morning,</p>
                    <h1 className="text-2xl font-bold text-slate-900">Rahul Kumar</h1>
                </div>
                <Avatar fallback="RK" />
            </header>

            {/* Digital Health ID Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Card className="bg-gradient-to-br from-primary to-primary-700 text-white border-none shadow-lg shadow-primary-500/30">
                    <CardContent className="p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10" />
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full -ml-8 -mb-8" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <p className="text-primary-100 text-sm font-medium mb-1">ABHA Number</p>
                                    <p className="font-mono text-xl font-bold tracking-wider">12-3456-7890-1234</p>
                                </div>
                                <div className="bg-white p-2 rounded-xl">
                                    <QrCode className="text-slate-900" size={32} />
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <Avatar fallback="RK" className="w-14 h-14 border-2 border-white/20" />
                                <div>
                                    <h2 className="font-semibold text-lg">Rahul Kumar</h2>
                                    <p className="text-primary-100 text-sm">Male • 32 Years</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Quick Actions */}
            <section>
                <h3 className="text-lg font-bold text-slate-900 mb-4 tracking-tight">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                    {actionCards.map((card, index) => {
                        const Icon = card.icon;
                        return (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="hover:shadow-md transition-shadow cursor-pointer active:scale-95 duration-200">
                                    <CardContent className="p-4 flex flex-col items-center text-center space-y-3">
                                        <div className={`p-3 rounded-full ${card.bg} ${card.color}`}>
                                            <Icon size={24} />
                                        </div>
                                        <span className="text-sm font-medium text-slate-700">{card.title}</span>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Recent Activity */}
            <section>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recent Activity</h3>
                    <button className="text-sm font-medium text-primary hover:text-primary-600 transition-colors">See All</button>
                </div>
                <Card>
                    <div className="divide-y divide-slate-100">
                        {recentActivity.map((activity, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + (index * 0.1) }}
                                className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors"
                            >
                                <div>
                                    <p className="font-medium text-slate-900 text-sm">{activity.title}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">{activity.date} • {activity.type}</p>
                                </div>
                                <ChevronRight size={18} className="text-slate-400" />
                            </motion.div>
                        ))}
                    </div>
                </Card>
            </section>

            {/* Bottom spacing for nav */}
            <div className="h-6" />
        </div>
    );
}
