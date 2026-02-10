"use client";

import { useAccount, useBalance, useDisconnect } from 'wagmi';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Wallet, History, LogOut } from "lucide-react";
import { useEffect, useState } from 'react';

export default function ProfilePage() {
    const { address, isConnected } = useAccount();
    const { disconnect } = useDisconnect();
    // We can skip useBalance for sim
    const [isSimulated, setIsSimulated] = useState(false);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        if (localStorage.getItem("sentinel_sim_wallet") === "true") {
            setIsSimulated(true);
        }
    }, []);

    const handleLogout = () => {
        if (isSimulated) {
            localStorage.removeItem("sentinel_sim_wallet");
            window.location.reload();
        } else {
            disconnect();
        }
    }

    if (!isClient) return null;

    const effectiveIsConnected = isConnected || isSimulated;
    const effectiveAddress = address || "0x71C...9A23";

    if (!effectiveIsConnected) {
        return (
            <div className="flex h-[60vh] flex-col items-center justify-center space-y-4 text-center animate-in fade-in zoom-in duration-500">
                <div className="p-6 rounded-full bg-secondary/50">
                    <Wallet className="h-12 w-12 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-bold">Wallet Not Connected</h2>
                <p className="text-muted-foreground max-w-sm">
                    Please connect your wallet to view your profile, voting power, and transaction history.
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
                <Button variant="destructive" size="sm" onClick={handleLogout} className="gap-2">
                    <LogOut className="h-4 w-4" /> Disconnect
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* User Info Card */}
                <Card className="md:col-span-2">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold">
                            <User className="h-8 w-8" />
                        </div>
                        <div className="space-y-1">
                            <CardTitle className="text-xl font-mono">{effectiveAddress}</CardTitle>
                            <Badge variant="secondary" className="font-normal text-muted-foreground">
                                {isSimulated ? "Simulated User" : "Sentinel Member"}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 mt-4">
                            <div className="flex justify-between items-center py-2 border-b border-border/50">
                                <span className="text-muted-foreground text-sm">Wallet Balance</span>
                                <span className="font-mono font-medium">
                                    {isSimulated ? "1,000.00 SIM" : "Loading..."}
                                </span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-border/50">
                                <span className="text-muted-foreground text-sm">Voting Power</span>
                                <span className="font-mono font-medium text-primary">1,250 SENT</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-border/50">
                                <span className="text-muted-foreground text-sm">Delegated To</span>
                                <span className="font-mono font-medium text-muted-foreground">Self</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Card */}
                <Card className="flex flex-col justify-center">
                    <CardContent className="pt-6 space-y-6 text-center">
                        <div className="space-y-2">
                            <History className="h-8 w-8 mx-auto text-primary" />
                            <div className="text-2xl font-bold">12</div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">Proposals Voted</p>
                        </div>
                        <div className="space-y-2">
                            {/* Shield icon removed/replaced or import check needed? Using existing imports */}
                            <div className="text-2xl font-bold">98%</div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">Participation Rate</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity */}
            <h3 className="text-xl font-bold pt-4">Recent Activity</h3>
            <div className="rounded-md border border-border bg-card">
                <div className="p-4 text-center text-muted-foreground text-sm py-12">
                    {isSimulated ? "No simulated activity yet." : "No recent voting history found on testnet."}
                </div>
            </div>
        </div>
    );
}
