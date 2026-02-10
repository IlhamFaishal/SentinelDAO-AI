"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, ShieldCheck, Zap, Bot } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Hero() {
    return (
        <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden pt-20 text-center md:pt-32 pb-20">

            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-accent/10 blur-[100px] rounded-full pointer-events-none -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center px-4 md:px-6"
            >
                <Badge variant="secondary" className="mb-6 px-3 py-1 text-sm border-primary/20 bg-primary/5 text-primary">
                    <Zap className="mr-1 h-3 w-3 fill-current" />
                    AI-Powered Governance
                </Badge>

                <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl max-w-4xl mx-auto mb-6">
                    Smarter Decisions for <br className="hidden md:block" />
                    <span className="bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">
                        Decentralized Future
                    </span>
                </h1>

                <p className="max-w-[700px] text-muted-foreground md:text-xl mb-8 leading-relaxed">
                    SentinelDAO analyzes governance proposals deeply, highlights risks,
                    and provides data-backed recommendations so you can vote with confidence.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <Button size="lg" className="gap-2 text-base h-12 px-8 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow" asChild>
                        <Link href="/dashboard">
                            Launch App <ChevronRight className="h-4 w-4" />
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="gap-2 text-base h-12 px-8 rounded-full border-zinc-800 bg-zinc-900/50 backdrop-blur-sm hover:bg-zinc-800/80" asChild>
                        <Link href="#how-it-works">
                            How it Works
                        </Link>
                    </Button>
                </div>

                {/* Stats / Trust indicators */}
                <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12 text-center opacity-80">
                    <div className="flex flex-col items-center gap-2">
                        <ShieldCheck className="h-6 w-6 text-primary mb-1" />
                        <span className="text-2xl font-bold">100%</span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">Audit Coverage</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <Bot className="h-6 w-6 text-accent mb-1" />
                        <span className="text-2xl font-bold">24/7</span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">AI Analysis</span>
                    </div>
                    {/* Mock stats */}
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl font-bold">50+</span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">DAOs Supported</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl font-bold">10k+</span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">Proposals Scanned</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
