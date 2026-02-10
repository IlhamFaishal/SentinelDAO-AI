"use client";

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { Button } from "@/components/ui/button";
import { Wallet, LogOut, Loader2, Power } from "lucide-react";
import { useState, useEffect } from 'react';

// Simulated Account for Demo
const MOCK_ADDRESS = "0x71C...9A23";

export function WalletConnect({ compact = false }: { compact?: boolean }) {
    const { address, isConnected, isConnecting } = useAccount();
    const { connect, connectors } = useConnect();
    const { disconnect } = useDisconnect();
    const [isClient, setIsClient] = useState(false);

    // Simulation State
    const [isSimulated, setIsSimulated] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Check if we are in simulated mode from localStorage (persistence)
        if (localStorage.getItem("sentinel_sim_wallet") === "true") {
            setIsSimulated(true);
        }
    }, []);

    const handleSimulateLogin = () => {
        setIsSimulated(true);
        localStorage.setItem("sentinel_sim_wallet", "true");
        // Force refresh or just UI update? UI update is enough for this component, 
        // but other components using useAccount won't see it.
        // Ideally we should reload to let other components see "simulated" state if we use a context,
        // but for now let's just make the button look connected.
        // To make other components work, we might need a global context or just accept that 
        // specific "Voting" buttons usually check `isConnected` from wagmi.
        // I will update the ProposalDetail page to check localStorage as fallback.
        window.location.reload();
    };

    const handleSimulateLogout = () => {
        setIsSimulated(false);
        localStorage.removeItem("sentinel_sim_wallet");
        window.location.reload();
    };

    const formatAddress = (addr: string) => {
        return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
    };

    if (!isClient) return null;

    // Combine real and simulated state
    const effectiveIsConnected = isConnected || isSimulated;
    const effectiveAddress = address || MOCK_ADDRESS;

    if (effectiveIsConnected) {
        if (compact) {
            return (
                <div className="w-full flex justify-center">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" title="Connected" />
                </div>
            )
        }

        return (
            <div className="flex items-center justify-between w-full gap-2 px-2 py-1 bg-secondary/50 rounded-lg border border-border/50">
                <div className="flex items-center gap-2 overflow-hidden">
                    <div className="h-2 w-2 shrink-0 rounded-full bg-green-500" />
                    <span className="text-xs font-mono text-muted-foreground truncate">
                        {effectiveAddress} {isSimulated && "(Sim)"}
                    </span>
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => isSimulated ? handleSimulateLogout() : disconnect()}
                    title="Disconnect"
                    className="h-6 w-6 text-muted-foreground hover:text-destructive shrink-0"
                >
                    <Power className="h-3 w-3" />
                </Button>
            </div>
        );
    }

    // Find first available connector
    const connector = connectors[0];

    const handleConnect = () => {
        if (connector) {
            connect({ connector });
        } else {
            // Fallback to simulation if no connector found
            handleSimulateLogin();
        }
    };

    if (compact) {
        return (
            <Button
                variant="ghost"
                size="icon"
                onClick={handleConnect}
                disabled={isConnecting}
                className="w-full"
                title="Connect Wallet"
            >
                {isConnecting ? (
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                ) : (
                    <Wallet className="h-4 w-4 text-primary" />
                )}
            </Button>
        )
    }

    return (
        <Button
            onClick={handleConnect}
            disabled={isConnecting}
            className="w-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:border-primary/40 transition-all font-semibold"
        >
            {isConnecting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Wallet className="mr-2 h-4 w-4" />
            )}
            {isConnecting ? "Connecting..." : "Connect Wallet"}
        </Button>
    );
}
