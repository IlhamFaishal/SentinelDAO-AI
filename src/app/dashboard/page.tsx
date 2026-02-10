"use client";

import { ProposalCard } from "@/components/dao/ProposalCard";
import { Button } from "@/components/ui/button";
import { Plus, Activity, Users, TrendingUp, ArrowRight } from "lucide-react";
// import { mockProposals } from "@/lib/mockData"; // REPLACED
import { getProposals } from "@/lib/proposalState"; // NEW
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Proposal } from "@/lib/mockData";

export default function DashboardPage() {
    const [proposals, setProposals] = useState<Proposal[]>([]);

    useEffect(() => {
        // Load from utility which merges mock + local
        setProposals(getProposals());
    }, []);

    // Filter only ACTIVE proposals
    const activeProposals = proposals.filter(p => p.status === 'Active');

    // Calculate some mock stats
    const totalTreasury = "$12,450,000";
    const activeVoters = "1,240";

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto">
            {/* Welcome / Stats Section */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-gradient-to-br from-primary/10 to-background border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Treasury Balance</CardTitle>
                        <TrendingUp className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalTreasury}</div>
                        <p className="text-xs text-green-500">+2.5% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Active Voters</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{activeVoters}</div>
                        <p className="text-xs text-muted-foreground">+12 new members this week</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Your Voting Power</CardTitle>
                        <Activity className="h-4 w-4 text-accent" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-accent">1,250 SENT</div>
                        <p className="text-xs text-muted-foreground">Delegated to Self</p>
                    </CardContent>
                </Card>
            </div>

            {/* Action Items Section */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Action Required</h2>
                        <p className="text-muted-foreground">Active proposals waiting for your vote.</p>
                    </div>
                    <Button variant="ghost" className="gap-2 text-primary hover:text-primary/80" asChild>
                        <Link href="/proposals">
                            View All Archives <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>

                {activeProposals.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {activeProposals.map((proposal) => (
                            // @ts-ignore
                            <ProposalCard key={proposal.id} {...proposal} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 border border-dashed border-border rounded-lg bg-card/50">
                        <p className="text-muted-foreground">No active proposals at the moment.</p>
                        <Button variant="link" asChild>
                            <Link href="/proposals">Check archives</Link>
                        </Button>
                    </div>
                )}
            </div>

            {/* Quick Actions / Create */}
            <div className="rounded-xl bg-zinc-900/50 border border-zinc-800 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Have an idea for SentinelDAO?</h3>
                    <p className="text-muted-foreground text-sm max-w-md">
                        Create a new proposal to request funding, change protocol parameters, or suggest new integrations.
                    </p>
                </div>
                <Button className="gap-2 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 border-0" asChild>
                    <Link href="/proposals/create">
                        <Plus className="h-4 w-4 mr-2" /> Create Proposal
                    </Link>
                </Button>
            </div>
        </div>
    );
}
