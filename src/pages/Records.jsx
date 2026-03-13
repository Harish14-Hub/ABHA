import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, ChevronDown, ChevronUp, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";
import { cn } from "../lib/utils";

const TABS = ["All", "Prescriptions", "Lab Reports", "Discharge"];

const MOCK_RECORDS = [
    {
        id: 1,
        title: "Complete Blood Count",
        type: "Lab Reports",
        date: "12 Oct 2024",
        time: "10:30 AM",
        doctor: "Dr. A. Sharma",
        facility: "City Hospital Diagnostic Lab",
        status: "Final",
        details: "Your CBC test results are within normal parameters. Hemoglobin is slightly on the lower side. Suggest continuing iron supplements."
    },
    {
        id: 2,
        title: "Fever & Cold Prescription",
        type: "Prescriptions",
        date: "05 Oct 2024",
        time: "04:15 PM",
        doctor: "Dr. M. Patel",
        facility: "Wellness Clinic",
        status: "Active",
        details: "Paracetamol 500mg - 1 tablet twice a day for 3 days.\nCetirizine 10mg - 1 tablet at night for 3 days.\nAdvised plenty of fluids and rest."
    },
    {
        id: 3,
        title: "Discharge Summary",
        type: "Discharge",
        date: "10 Sep 2024",
        time: "11:00 AM",
        doctor: "Dr. S. Reddy",
        facility: "Apollo Hospitals",
        status: "Completed",
        details: "Patient admitted for minor surgery (appendectomy) on 08 Sep 2024. Surgery successful without complications. Discharged with post-op care instructions."
    }
];

export function Records() {
    const [activeTab, setActiveTab] = useState("All");
    const [expandedId, setExpandedId] = useState(null);

    const filteredRecords = activeTab === "All"
        ? MOCK_RECORDS
        : MOCK_RECORDS.filter(r => r.type === activeTab);

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            <header className="bg-white border-b border-slate-200 px-6 py-4 pt-12 sticky top-0 z-10">
                <h1 className="text-2xl font-bold text-slate-900">Health Records</h1>
            </header>

            {/* Tabs */}
            <div className="px-6 py-4 overflow-x-auto scrollbar-hide">
                <div className="flex space-x-2">
                    {TABS.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={cn(
                                "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                                activeTab === tab
                                    ? "bg-primary text-white shadow-md shadow-primary/20"
                                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Records List */}
            <div className="flex-1 px-6 pb-24 space-y-4">
                <AnimatePresence mode="popLayout">
                    {filteredRecords.map((record) => {
                        const isExpanded = expandedId === record.id;

                        return (
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                key={record.id}
                            >
                                <Card className="overflow-hidden border-slate-200">
                                    <div
                                        className="p-4 cursor-pointer"
                                        onClick={() => setExpandedId(isExpanded ? null : record.id)}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start space-x-3">
                                                <div className="bg-primary-50 p-2.5 rounded-xl">
                                                    <FileText className="text-primary" size={20} />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-slate-900">{record.title}</h3>
                                                    <p className="text-sm text-slate-500 mt-0.5">{record.type} • {record.date}</p>
                                                </div>
                                            </div>
                                            <div className="text-slate-400">
                                                {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                            </div>
                                        </div>
                                    </div>

                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden border-t border-slate-100"
                                            >
                                                <div className="p-4 bg-slate-50 space-y-4">
                                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                                        <div>
                                                            <p className="text-slate-500 mb-1 flex items-center"><Clock size={14} className="mr-1.5" /> Time</p>
                                                            <p className="font-medium text-slate-900">{record.time}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-slate-500 mb-1 flex items-center"><MapPin size={14} className="mr-1.5" /> Facility</p>
                                                            <p className="font-medium text-slate-900 truncate">{record.facility}</p>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <p className="text-slate-500 text-sm mb-1">Doctor</p>
                                                        <p className="font-medium text-slate-900 text-sm">{record.doctor}</p>
                                                    </div>

                                                    <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm text-slate-600 whitespace-pre-line">
                                                        {record.details}
                                                    </div>

                                                    <button className="w-full flex items-center justify-center space-x-2 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                                                        <Download size={16} />
                                                        <span>Download Full Report</span>
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </Card>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {filteredRecords.length === 0 && (
                    <div className="text-center py-12">
                        <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileText className="text-slate-400" size={24} />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900 mb-1">No records found</h3>
                        <p className="text-slate-500 text-sm">You dont have any records in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
