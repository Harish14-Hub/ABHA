import { NavLink } from "react-router-dom";
import { Home, FileText, User, Settings } from "lucide-react";
import { cn } from "../../lib/utils";

const tabs = [
    { name: "Home", href: "/", icon: Home },
    { name: "Records", href: "/records", icon: FileText },
    { name: "Profile", href: "/profile", icon: User },
    { name: "Settings", href: "/settings", icon: Settings },
];

export function BottomNav() {
    return (
        <nav className="absolute bottom-0 w-full bg-white border-t border-slate-200 px-6 py-3 safe-area-pb bg-opacity-90 backdrop-blur-md">
            <div className="flex justify-between items-center">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <NavLink
                            key={tab.name}
                            to={tab.href}
                            className={({ isActive }) =>
                                cn(
                                    "flex flex-col items-center justify-center space-y-1 w-16 transition-colors",
                                    isActive ? "text-primary" : "text-slate-400 hover:text-slate-600"
                                )
                            }
                        >
                            <Icon size={24} className={cn("transition-transform duration-200")} />
                            <span className="text-[10px] font-medium">{tab.name}</span>
                        </NavLink>
                    );
                })}
            </div>
        </nav>
    );
}
