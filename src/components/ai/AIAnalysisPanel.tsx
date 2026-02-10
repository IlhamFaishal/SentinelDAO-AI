"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, BrainCircuit, XCircle, Info, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface AIAnalysis {
    summary: string;
    pros: string[];
    cons: string[];
    riskLevel: "Low" | "Medium" | "High";
    recommendation: "Yes" | "No" | "Abstain";
    reasoning: string;
}

export function AIAnalysisPanel({ analysis }: { analysis: AIAnalysis }) {
    const getRiskColor = (level: string) => {
        switch (level) {
            case "Low": return "text-green-500 bg-green-500/10 border-green-500/20";
            case "Medium": return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
            case "High": return "text-red-500 bg-red-500/10 border-red-500/20";
            default: return "text-primary bg-primary/10";
        }
    };

    const getRecommendationColor = (rec: string) => {
        switch (rec) {
            case "Yes": return "text-green-500";
            case "No": return "text-red-500";
            default: return "text-yellow-500";
        }
    };

    const getRecommendationIcon = (rec: string) => {
        switch (rec) {
            case "Yes": return <CheckCircle className="h-5 w-5 text-green-500" />;
            case "No": return <XCircle className="h-5 w-5 text-red-500" />;
            default: return <Info className="h-5 w-5 text-yellow-500" />;
        }
    };

    return (
        <Card className="border-primary/20 bg-primary/5 relative overflow-hidden backdrop-blur-sm">
            {/* Background glow effect */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full pointer-events-none -z-10" />

            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5 text-primary animate-pulse" />
                        <CardTitle className="text-lg text-primary font-mono">Sentinel AI Analysis</CardTitle>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 ${getRiskColor(analysis.riskLevel)}`}>
                        {analysis.riskLevel === 'High' && <ShieldAlert className="h-3 w-3" />}
                        Risk Level: {analysis.riskLevel}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6 pt-4">
                <div>
                    <h4 className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">Summary</h4>
                    <p className="text-sm leading-relaxed text-foreground/90">{analysis.summary}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-green-500/5 p-4 rounded-lg border border-green-500/10">
                        <h4 className="text-sm font-bold text-green-400 mb-3 flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" /> Pros
                        </h4>
                        <ul className="space-y-2">
                            {analysis.pros.map((pro, i) => (
                                <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                                    <span className="mt-1 h-1 w-1 rounded-full bg-green-500/50 block shrink-0" />
                                    {pro}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-red-500/5 p-4 rounded-lg border border-red-500/10">
                        <h4 className="text-sm font-bold text-red-400 mb-3 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4" /> Cons
                        </h4>
                        <ul className="space-y-2">
                            {analysis.cons.map((con, i) => (
                                <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                                    <span className="mt-1 h-1 w-1 rounded-full bg-red-500/50 block shrink-0" />
                                    {con}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="bg-zinc-900/50 p-4 rounded-lg border border-zinc-800">
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">AI Recommendation</h4>
                        <div className="flex items-center gap-2 font-bold bg-background/50 px-3 py-1 rounded-full border border-border">
                            {getRecommendationIcon(analysis.recommendation)}
                            <span className={getRecommendationColor(analysis.recommendation)}>
                                Vote {analysis.recommendation}
                            </span>
                        </div>
                    </div>
                    <p className="text-sm italic text-muted-foreground border-l-2 border-primary/50 pl-3 py-1">
                        "{analysis.reasoning}"
                    </p>
                    <div className="mt-3 pt-3 border-t border-dashed border-border/50 text-[10px] text-muted-foreground/60 text-center">
                        * SentinelDAO AI is advisory only. Decisions involve risk.
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
