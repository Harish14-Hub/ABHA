import { motion } from "framer-motion";
import { User, Phone, MapPin, Building2, Plus, Edit2, ShieldAlert } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";

const linkedHospitals = [
    { id: 1, name: "Apollo Hospitals", since: "2021", type: "Multi-Specialty" },
    { id: 2, name: "City Diagnostic Lab", since: "2023", type: "Laboratory" },
];

export function Profile() {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 pb-24">
            {/* Profile Header */}
            <div className="bg-primary px-6 pt-12 pb-24 relative rounded-b-[40px] shadow-lg">
                <div className="flex justify-between items-center text-white mb-6">
                    <h1 className="text-2xl font-bold">Profile</h1>
                    <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                        <Edit2 size={20} />
                    </button>
                </div>
            </div>

            {/* Main Content Info Card */}
            <div className="px-6 relative -mt-20 z-10 space-y-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <Card className="shadow-lg">
                        <CardContent className="p-6">
                            <div className="flex flex-col items-center -mt-14 mb-4">
                                <Avatar fallback="RK" className="w-24 h-24 border-4 border-white shadow-md text-2xl" />
                                <h2 className="text-xl font-bold text-slate-900 mt-3">Rahul Kumar</h2>
                                <p className="text-primary font-medium tracking-wide">12-3456-7890-1234</p>
                            </div>

                            <div className="divide-y divide-slate-100">
                                <div className="py-3 flex items-center">
                                    <User className="text-slate-400 mr-4" size={20} />
                                    <div>
                                        <p className="text-xs text-slate-500">Gender & Age</p>
                                        <p className="font-medium text-slate-900">Male, 32 Years</p>
                                    </div>
                                </div>
                                <div className="py-3 flex items-center">
                                    <Phone className="text-slate-400 mr-4" size={20} />
                                    <div>
                                        <p className="text-xs text-slate-500">Mobile Number</p>
                                        <p className="font-medium text-slate-900">+91 98765 43210</p>
                                    </div>
                                </div>
                                <div className="py-3 flex items-center">
                                    <MapPin className="text-slate-400 mr-4" size={20} />
                                    <div>
                                        <p className="text-xs text-slate-500">Address</p>
                                        <p className="font-medium text-slate-900">42, Block C, Vasant Kunj, New Delhi</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Linked Facilities */}
                <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <div className="flex justify-between items-center mb-4 text-slate-900">
                        <h3 className="text-lg font-bold">Linked Facilities</h3>
                        <button className="text-primary hover:text-primary-600 font-medium text-sm flex items-center">
                            <Plus size={16} className="mr-1" /> Add
                        </button>
                    </div>

                    <div className="space-y-3">
                        {linkedHospitals.map(hospital => (
                            <Card key={hospital.id}>
                                <CardContent className="p-4 flex items-center">
                                    <div className="bg-primary-50 p-2.5 rounded-xl mr-4">
                                        <Building2 className="text-primary" size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-slate-900">{hospital.name}</h4>
                                        <p className="text-xs text-slate-500">{hospital.type} • Since {hospital.since}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </motion.section>

                {/* Emergency Contacts */}
                <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <div className="flex justify-between items-center mb-4 text-slate-900">
                        <h3 className="text-lg font-bold">Emergency Contact</h3>
                    </div>
                    <Card className="border-l-4 border-l-red-500">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="bg-red-50 p-2.5 rounded-xl mr-4 text-red-500">
                                    <ShieldAlert size={20} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900">Priya Kumar</h4>
                                    <p className="text-xs text-slate-500">Spouse</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm" className="h-8 shadow-none border-slate-200">
                                Call
                            </Button>
                        </CardContent>
                    </Card>
                </motion.section>

            </div>
        </div>
    );
}
