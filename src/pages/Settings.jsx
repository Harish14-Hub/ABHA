import { motion } from "framer-motion";
import { Shield, Bell, Lock, HelpCircle, LogOut, ChevronRight, Globe } from "lucide-react";
import { Card } from "../components/ui/Card";
import { useState } from "react";
import { cn } from "../lib/utils";

const Switch = ({ checked, onChange }) => (
    <button
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={cn(
            "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            checked ? "bg-primary" : "bg-slate-200"
        )}
    >
        <span
            className={cn(
                "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                checked ? "translate-x-5" : "translate-x-0"
            )}
        />
    </button>
);

export function Settings() {
    const [notifications, setNotifications] = useState(true);
    const [dataSharing, setDataSharing] = useState(true);
    const [biometrics, setBiometrics] = useState(false);

    const sections = [
        {
            title: "Security & Privacy",
            items: [
                { icon: Shield, title: "Data Sharing Consent", desc: "Manage who can view your health data", action: <Switch checked={dataSharing} onChange={() => setDataSharing(!dataSharing)} /> },
                { icon: Lock, title: "Biometric Login", desc: "Use Face ID or Touch ID to login", action: <Switch checked={biometrics} onChange={() => setBiometrics(!biometrics)} /> },
            ]
        },
        {
            title: "App Settings",
            items: [
                { icon: Bell, title: "Push Notifications", desc: "Receive alerts for appointments and reports", action: <Switch checked={notifications} onChange={() => setNotifications(!notifications)} /> },
                { icon: Globe, title: "Language", desc: "English", action: <ChevronRight size={20} className="text-slate-400" /> },
            ]
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-slate-50 pb-24">
            <header className="bg-white border-b border-slate-200 px-6 py-4 pt-12 sticky top-0 z-10">
                <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
            </header>

            <div className="p-6 space-y-6">
                {sections.map((section, idx) => (
                    <motion.div
                        key={section.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">{section.title}</h3>
                        <Card>
                            <div className="divide-y divide-slate-100">
                                {section.items.map((item, i) => {
                                    const Icon = item.icon;
                                    return (
                                        <div key={i} className="flex items-center justify-between p-4">
                                            <div className="flex items-center space-x-4">
                                                <div className="bg-slate-50 p-2.5 rounded-xl">
                                                    <Icon className="text-slate-600" size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900">{item.title}</p>
                                                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                                                </div>
                                            </div>
                                            <div className="pl-4">
                                                {item.action}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>
                    </motion.div>
                ))}

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">Support</h3>
                    <Card>
                        <div className="divide-y divide-slate-100">
                            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                                <div className="flex items-center space-x-4">
                                    <div className="bg-slate-50 p-2.5 rounded-xl text-primary">
                                        <HelpCircle size={20} />
                                    </div>
                                    <span className="font-medium text-slate-900">Help & FAQ</span>
                                </div>
                                <ChevronRight size={20} className="text-slate-400" />
                            </button>
                        </div>
                    </Card>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="pt-2">
                    <button className="w-full flex items-center justify-center space-x-2 py-4 bg-white border border-red-100 rounded-2xl text-red-600 font-bold hover:bg-red-50 transition-colors shadow-soft">
                        <LogOut size={20} />
                        <span>Logout from Ayushman</span>
                    </button>

                    <p className="text-center text-xs text-slate-400 font-medium mt-6">App Version 2.4.1 (Build 402)</p>
                </motion.div>
            </div>
        </div>
    );
}
