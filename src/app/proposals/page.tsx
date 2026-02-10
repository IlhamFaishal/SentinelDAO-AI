"use client";

import { ProposalCard } from "@/components/dao/ProposalCard";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter } from "lucide-react";
// import { mockProposals } from "@/lib/mockData";
import { getProposals } from "@/lib/proposalState";
import { useEffect, useState } from "react";
import { Proposal } from "@/lib/mockData";
import Link from "next/link";

export default function ProposalsPage() {
    const [proposals, setProposals] = useState<Proposal[]>([]);

    useEffect(() => {
        setProposals(getProposals());
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">All Proposals</h1>
                    <p className="text-muted-foreground">Vote on active proposals and review governance history.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                        <Filter className="h-4 w-4" /> Filter
                    </Button>
                    <Button className="gap-2" size="sm" asChild>
                        <Link href="/proposals/create">
                            <Plus className="h-4 w-4 mr-2" /> New Proposal
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                    type="text"
                    placeholder="Search proposals..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {proposals.map((proposal) => (
                    //@ts-ignore
                    <ProposalCard key={proposal.id} {...proposal} />
                ))}
            </div>
        </div>
    );
}
