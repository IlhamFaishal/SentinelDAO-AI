"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Menu,
    X,
    Home,
    LayoutDashboard,
    Vote,
    User
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WalletConnect } from "@/components/layout/WalletConnect";

const sidebarItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Proposals", href: "/proposals", icon: Vote },
    { name: "Profile", href: "/profile", icon: User },
];

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            {/* Sidebar - Desktop */}
            <aside
                className={cn(
                    "hidden border-r border-border bg-card/30 backdrop-blur-xl md:flex md:flex-col fixed h-full transition-all duration-300 z-50",
                    isSidebarOpen ? "w-64" : "w-20"
                )}
            >
                <div className="flex h-16 items-center border-b border-border px-4 justify-between">
                    <Link href="/" className={cn("flex items-center gap-2 font-bold text-xl text-primary transition-opacity overflow-hidden whitespace-nowrap", !isSidebarOpen && "opacity-0 w-0")}>
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">SentinelDAO</span>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                        {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>

                <nav className="flex-1 space-y-2 p-2 mt-4">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-accent hover:text-accent-foreground",
                                    isActive ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground",
                                    !isSidebarOpen && "justify-center"
                                )}
                            >
                                <Icon className="h-5 w-5 shrink-0" />
                                {isSidebarOpen && <span>{item.name}</span>}
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-border">
                    <WalletConnect compact={!isSidebarOpen} />
                </div>
            </aside>

            {/* Main Content */}
            <main className={cn(
                "flex-1 transition-all duration-300 pt-16 md:pt-0 min-h-screen",
                isSidebarOpen ? "md:ml-64" : "md:ml-20"
            )}>
                {/* Mobile Header */}
                <div className="md:hidden fixed top-0 w-full z-40 flex h-16 items-center justify-between border-b border-border bg-background/80 backdrop-blur-md px-4">
                    <span className="font-bold text-lg text-primary">SentinelDAO</span>
                    <WalletConnect compact={true} />
                    {/* Or better, just show user icon or wallet connect button inside a menu? Simplified for now */}
                </div>

                <div className="p-4 md:p-8 pb-24 md:pb-8">
                    {children}
                </div>

                {/* Mobile Bottom Nav */}
                <div className="md:hidden fixed bottom-0 left-0 w-full z-40 flex h-16 items-center justify-around border-t border-border bg-background/80 backdrop-blur-md px-2 safe-area-bottom">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex flex-col items-center justify-center p-2 rounded-lg transition-colors flex-1",
                                    isActive ? "text-primary" : "text-muted-foreground"
                                )}
                            >
                                <Icon className="h-5 w-5" />
                                <span className="text-[10px] mt-1">{item.name}</span>
                            </Link>
                        )
                    })}
                </div>
            </main>
        </div>
    );
}
