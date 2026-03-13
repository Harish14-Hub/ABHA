import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Phone, ShieldCheck, ArrowRight, Shield } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export function Login() {
    const [step, setStep] = useState("phone"); // 'phone' or 'otp'
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");
    const navigate = useNavigate();

    const handleSendOtp = (e) => {
        e.preventDefault();
        if (mobile.length >= 10) setStep("otp");
    };

    const handleVerify = (e) => {
        e.preventDefault();
        if (otp.length === 6) navigate("/");
    };

    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Header Area */}
            <div className="bg-primary pt-16 pb-12 px-6 rounded-b-[40px] shadow-lg relative overflow-hidden">
                {/* Background Decorative Circles */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-6">
                        <Shield className="text-primary" size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Ayushman App</h1>
                    <p className="text-primary-100 font-medium">Create and Manage your Health ID</p>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 px-6 pt-10 pb-6 relative z-10 -mt-6">
                <div className="bg-white rounded-3xl shadow-soft p-6 border border-slate-100/50">
                    <AnimatePresence mode="wait">
                        {step === "phone" ? (
                            <motion.div
                                key="phone"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="mb-6">
                                    <h2 className="text-xl font-bold text-slate-900 mb-2">Login or Register</h2>
                                    <p className="text-sm text-slate-500">Enter your 10-digit mobile number to proceed</p>
                                </div>

                                <form onSubmit={handleSendOtp} className="space-y-6">
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 font-medium border-r border-slate-200 pr-3">
                                            +91
                                        </div>
                                        <Input
                                            type="tel"
                                            placeholder="Mobile Number"
                                            className="pl-20 text-lg font-medium tracking-widest placeholder:tracking-normal w-full"
                                            value={mobile}
                                            onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                                            required
                                            autoFocus
                                        />
                                        <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full text-lg group shadow-md shadow-primary/20"
                                        disabled={mobile.length < 10}
                                    >
                                        Continue
                                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                                    </Button>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="otp"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="mb-6">
                                    <h2 className="text-xl font-bold text-slate-900 mb-2">Enter OTP</h2>
                                    <p className="text-sm text-slate-500">
                                        We sent a 6-digit code to <span className="font-semibold text-slate-900">+91 {mobile}</span>
                                        <button
                                            type="button"
                                            onClick={() => setStep("phone")}
                                            className="text-primary font-medium ml-2 underline text-xs"
                                        >
                                            Change
                                        </button>
                                    </p>
                                </div>

                                <form onSubmit={handleVerify} className="space-y-6">
                                    <div className="relative">
                                        <Input
                                            type="text"
                                            placeholder="• • • • • •"
                                            className="text-center text-2xl font-bold tracking-[1em] placeholder:tracking-normal w-full"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                                            required
                                            autoFocus
                                        />
                                        <ShieldCheck className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full text-lg shadow-md shadow-primary/20"
                                        disabled={otp.length < 6}
                                    >
                                        Verify & Login
                                    </Button>

                                    <div className="text-center">
                                        <button type="button" className="text-sm text-slate-500 font-medium hover:text-primary transition-colors">
                                            Resend OTP in 00:30
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="mt-auto pb-8 text-center px-6 text-xs text-slate-400 font-medium">
                By continuing, you agree to our Terms of Service & Privacy Policy
            </div>
        </div>
    );
}
