"use client";

import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AIAnalysisPanel } from "@/components/ai/AIAnalysisPanel";
import { ArrowLeft, Calendar, User, CheckCircle, XCircle, MinusCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
// import { mockProposals } from "@/lib/mockData";
import { getProposalById } from "@/lib/proposalState";
import { useState, useEffect } from "react";
import { Proposal } from "@/lib/mockData";

export default function ProposalDetailPage() {
    const params = useParams();
    const id = params.id as string;

    // State
    const [proposal, setProposal] = useState<Proposal | undefined>(undefined);
    const [loading, setLoading] = useState(true);

    // Load data
    useEffect(() => {
        const p = getProposalById(id);
        setProposal(p);
        setLoading(false);
    }, [id]);

    // Voting State
    const [hasVoted, setHasVoted] = useState(false);
    const [isVoting, setIsVoting] = useState(false);
    const [userVote, setUserVote] = useState<string | null>(null);

    useEffect(() => {
        if (localStorage.getItem(`sentinel_vote_${id}`)) {
            setHasVoted(true);
            setUserVote(localStorage.getItem(`sentinel_vote_${id}`));
        }
    }, [id]);

    const handleVote = (voteType: string) => {
        if (!proposal) return;

        setIsVoting(true);

        // Simulate Network Delay
        setTimeout(() => {
            const newVotesFor = voteType === "Yes" ? proposal.votesFor + 1250 : proposal.votesFor;
            const newVotesAgainst = voteType === "No" ? proposal.votesAgainst + 1250 : proposal.votesAgainst;

            setProposal({
                ...proposal,
                votesFor: newVotesFor,
                votesAgainst: newVotesAgainst
            });

            setHasVoted(true);
            setUserVote(voteType);
            localStorage.setItem(`sentinel_vote_${id}`, voteType);

            setIsVoting(false);
        }, 1500);
    };

    if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;

    if (!proposal) {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
                <h2 className="text-2xl font-bold">Proposal Not Found</h2>
                <p className="text-muted-foreground">The proposal referencing ID {id} does not exist.</p>
                <Button asChild variant="outline">
                    <Link href="/dashboard">Return to Dashboard</Link>
                </Button>
            </div>
        )
    }

    // Calculate percentages
    const totalVotes = proposal.votesFor + proposal.votesAgainst;
    const percentYes = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0;
    const percentNo = totalVotes > 0 ? (proposal.votesAgainst / totalVotes) * 100 : 0;

    return (
        <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500 pb-20 md:pb-0">
            <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
            </Link>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Main Content (Left Side) */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-xl p-6">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <Badge variant="default" className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/20 px-3 py-1">
                                {proposal.status}
                            </Badge>
                            <span className="text-sm text-muted-foreground font-mono bg-secondary/50 px-2 py-0.5 rounded">ID: {proposal.id}</span>
                        </div>

                        <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-6 tracking-tight text-foreground">
                            {proposal.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pb-2">
                            <div className="flex items-center gap-2 bg-secondary/30 px-3 py-1.5 rounded-full border border-border/30">
                                <User className="h-4 w-4 text-primary" />
                                <span className="font-mono text-xs">{proposal.proposer}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-secondary/30 px-3 py-1.5 rounded-full border border-border/30">
                                <Calendar className="h-4 w-4 text-accent" />
                                <span>{proposal.endDate}</span>
                            </div>
                        </div>
                    </div>

                    {/* Voting Progress / Results */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
                        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Current Results</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="font-bold flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> For</span>
                                    <span className="font-mono">{proposal.votesFor.toLocaleString()} ({percentYes.toFixed(1)}%)</span>
                                </div>
                                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 transition-all duration-1000" style={{ width: `${percentYes}%` }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="font-bold flex items-center gap-2"><XCircle className="h-4 w-4 text-red-500" /> Against</span>
                                    <span className="font-mono">{proposal.votesAgainst.toLocaleString()} ({percentNo.toFixed(1)}%)</span>
                                </div>
                                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-red-500 transition-all duration-1000" style={{ width: `${percentNo}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="prose prose-invert prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground/90 prose-strong:text-foreground">
                        <div className="bg-zinc-950 rounded-xl border border-zinc-800 p-6 md:p-8 shadow-inner">
                            <h3 className="text-xl font-bold text-foreground mb-4">Proposal Description</h3>
                            <p className="lead text-lg text-foreground/80 mb-8 font-light">{proposal.description}</p>
                            <div className="whitespace-pre-line text-sm md:text-base font-mono bg-black/30 p-4 md:p-6 rounded-lg border border-white/5 overflow-x-auto">
                                {proposal.content}
                            </div>
                        </div>
                    </div>

                    {/* Voting Section (Desktop) */}
                    <Card className="hidden md:block border-border bg-gradient-to-br from-zinc-900/50 to-zinc-900/20 mt-8 backdrop-blur-md">
                        <div className="p-6 md:p-8">
                            <h3 className="text-xl font-semibold mb-2">Cast Your Vote</h3>
                            <p className="text-sm text-muted-foreground mb-6">
                                {hasVoted
                                    ? `You have already voted ${userVote}.`
                                    : "Connect your wallet to participate in on-chain governance."}
                            </p>

                            {!hasVoted ? (
                                <div className="grid grid-cols-3 gap-4">
                                    <Button
                                        onClick={() => handleVote("Yes")}
                                        disabled={isVoting}
                                        className="h-auto py-6 flex flex-col gap-2 transition-all bg-green-500/5 hover:bg-green-500/10 border-green-500/20 hover:border-green-500/50 text-green-500"
                                        variant="outline"
                                    >
                                        {isVoting ? <Loader2 className="h-6 w-6 animate-spin" /> : <CheckCircle className="h-6 w-6" />}
                                        <div className="text-center">
                                            <div className="font-bold text-lg">YES</div>
                                            <div className="text-xs opacity-70 font-normal">Approve</div>
                                        </div>
                                    </Button>
                                    <Button
                                        onClick={() => handleVote("No")}
                                        disabled={isVoting}
                                        className="h-auto py-6 flex flex-col gap-2 transition-all bg-red-500/5 hover:bg-red-500/10 border-red-500/20 hover:border-red-500/50 text-red-500"
                                        variant="outline"
                                    >
                                        {isVoting ? <Loader2 className="h-6 w-6 animate-spin" /> : <XCircle className="h-6 w-6" />}
                                        <div className="text-center">
                                            <div className="font-bold text-lg">NO</div>
                                            <div className="text-xs opacity-70 font-normal">Reject</div>
                                        </div>
                                    </Button>
                                    <Button
                                        onClick={() => handleVote("Abstain")}
                                        disabled={isVoting}
                                        className="h-auto py-6 flex flex-col gap-2 transition-all bg-zinc-500/5 hover:bg-zinc-500/10 border-zinc-500/20 hover:border-zinc-500/50 text-zinc-400"
                                        variant="outline"
                                    >
                                        {isVoting ? <Loader2 className="h-6 w-6 animate-spin" /> : <MinusCircle className="h-6 w-6" />}
                                        <div className="text-center">
                                            <div className="font-bold text-lg">ABSTAIN</div>
                                            <div className="text-xs opacity-70 font-normal">No Opinion</div>
                                        </div>
                                    </Button>
                                </div>
                            ) : (
                                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg text-center text-primary font-semibold">
                                    <CheckCircle className="inline-block mr-2 h-5 w-5" />
                                    Vote Submitted Successfully
                                </div>
                            )}
                        </div>
                    </Card>
                </div>

                {/* Sidebar / AI Panel (Right Side) */}
                <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 h-fit">
                    <AIAnalysisPanel analysis={proposal.analysis} />

                    <div className="p-4 rounded-lg bg-zinc-900/30 border border-white/5 text-xs text-muted-foreground text-center">
                        <p>Verify this analysis on-chain.</p>
                        <div className="mt-2 font-mono bg-black/40 p-2 rounded truncate select-all cursor-text text-zinc-500">
                            0xAnalysisHash...{proposal.id}
                        </div>
                    </div>
                </div>

                {/* Mobile Sticky Voting Bar */}
                {!hasVoted && (
                    <div className="md:hidden fixed bottom-16 left-0 right-0 p-4 bg-background/80 backdrop-blur-xl border-t border-border z-30 flex gap-2">
                        <Button disabled={isVoting} onClick={() => handleVote("Yes")} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold">
                            {isVoting ? "Voting..." : "Vote Yes"}
                        </Button>
                        <Button disabled={isVoting} onClick={() => handleVote("No")} variant="secondary" className="flex-1 font-bold text-red-400 bg-red-500/10 border border-red-500/20">
                            Vote No
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
