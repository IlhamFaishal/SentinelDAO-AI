"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { createProposal } from "@/lib/proposalState";


// Simple Textarea component since UI library might not have it exposed yet
function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
        <textarea
            {...props}
            className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
    )
}

export default function CreateProposalPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        content: "",
        proposer: "0xYou... (Connected)", // Mocked for sim
        endDate: "Ends in 7 days" // Mocked
    });

    // Mock wallet check
    const [isConnected, setIsConnected] = useState(false);
    useEffect(() => {
        // Check sim wallet or wagmi
        if (localStorage.getItem("sentinel_sim_wallet") === "true") {
            setIsConnected(true);
        }
        // If using wagmi, we'd check `useAccount` here too
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate network delay and AI processing
        setTimeout(() => {
            createProposal({
                title: formData.title,
                description: formData.description,
                content: formData.content,
                proposer: "0xUser...Sim",
                startDate: new Date().toISOString().split('T')[0],
                endDate: "Ends in 7 days"
            });

            setIsSubmitting(false);
            router.push("/dashboard");
        }, 2000);
    };

    if (!isConnected) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] space-y-4 text-center">
                <h2 className="text-2xl font-bold">Connect Wallet Required</h2>
                <p className="text-muted-foreground">You must connect your wallet to submit a proposal.</p>
                <Button asChild>
                    <Link href="/dashboard">Go Back</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
            <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
            </Link>

            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Create New Proposal</h1>
                <p className="text-muted-foreground">Submit a new governance proposal for the DAO to vote on.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <Card className="border-border bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Proposal Details</CardTitle>
                        <CardDescription>Provide a clear title and description for your request.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Proposal Title</label>
                            <Input
                                placeholder="E.g., Allocate Marketing Budget for Q4"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Short Summary</label>
                            <Input
                                placeholder="Brief overview of what this proposal does..."
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Full Proposal Content (Markdown)</label>
                            <Textarea
                                placeholder="## Motivation&#10;Explain why...&#10;&#10;## Specification&#10;Technical details..."
                                required
                                className="font-mono"
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            />
                            <p className="text-xs text-muted-foreground">Supports Markdown formatting.</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-border bg-gradient-to-br from-purple-900/10 to-transparent border-purple-500/20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-purple-400" />
                            AI Pre-Check
                        </CardTitle>
                        <CardDescription>
                            Sentinel AI will automatically scan your proposal for security risks upon submission.
                        </CardDescription>
                    </CardHeader>
                </Card>

                <div className="flex justify-end gap-4">
                    <Button variant="ghost" asChild>
                        <Link href="/dashboard">Cancel</Link>
                    </Button>
                    <Button type="submit" disabled={isSubmitting} className="min-w-[150px]">
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            "Submit Proposal"
                        )}
                    </Button>
                </div>
            </form>
        </div>
    );
}
