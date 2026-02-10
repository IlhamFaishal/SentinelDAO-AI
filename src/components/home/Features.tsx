"use client";

import { motion } from "framer-motion";
import { FileText, BrainCircuit, Vote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
    {
        icon: FileText,
        title: "1. Connect & Select",
        description: "Connect your wallet and browse active proposals from your DAOs. Currently supporting testnet simulations.",
        color: "text-blue-400",
        bg: "bg-blue-400/10",
    },
    {
        icon: BrainCircuit,
        title: "2. AI Analysis",
        description: "Our AI agent parses the proposal, identifying risks, pros, and cons to provide a non-biased summary.",
        color: "text-purple-400",
        bg: "bg-purple-400/10",
    },
    {
        icon: Vote,
        title: "3. Vote Confidently",
        description: "Make an informed decision based on data, not hype. Cast your vote securely on-chain.",
        color: "text-green-400",
        bg: "bg-green-400/10",
    },
];

export default function Features() {
    return (
        <section id="how-it-works" className="py-24 bg-zinc-950/50">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground sm:text-4xl">
                        Streamlined Governance Workflow
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        From proposal to vote in three simple steps, enhanced by artificial intelligence.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors">
                                <CardHeader>
                                    <div className={`w-12 h-12 rounded-lg ${step.bg} flex items-center justify-center mb-4`}>
                                        <step.icon className={`h-6 w-6 ${step.color}`} />
                                    </div>
                                    <CardTitle className="text-xl mb-2">{step.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {step.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
