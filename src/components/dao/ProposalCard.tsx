"use client";

import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ChevronRight, ThumbsUp, ThumbsDown } from "lucide-react";

export type ProposalStatus = "Active" | "Passed" | "Rejected" | "Pending";

interface ProposalCardProps {
    id: string;
    title: string;
    description: string;
    status: ProposalStatus;
    votesFor: number;
    votesAgainst: number;
    endDate: string;
}

export function ProposalCard({
    id,
    title,
    description,
    status,
    votesFor,
    votesAgainst,
    endDate,
}: ProposalCardProps) {
    const totalVotes = votesFor + votesAgainst;
    const percentageFor = totalVotes > 0 ? (votesFor / totalVotes) * 100 : 0;

    const getStatusVariant = (status: ProposalStatus) => {
        switch (status) {
            case "Active": return "default"; // purple usually
            case "Passed": return "success";
            case "Rejected": return "destructive";
            case "Pending": return "warning";
            default: return "secondary";
        }
    };

    return (
        <Card className="hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <Badge variant={getStatusVariant(status)}>{status}</Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {endDate}
                        </span>
                    </div>
                    <CardTitle className="text-xl line-clamp-1">{title}</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                    {description}
                </p>

                {/* Voting Progress */}
                <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1 text-green-500"><ThumbsUp className="h-3 w-3" /> {votesFor}</span>
                        <span className="flex items-center gap-1 text-red-500"><ThumbsDown className="h-3 w-3" /> {votesAgainst}</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                        <div
                            className="h-full bg-green-500 transition-all"
                            style={{ width: `${percentageFor}%` }}
                        />
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full gap-2" variant="outline" asChild>
                    <Link href={`/proposals/${id}`}>
                        View Details <ChevronRight className="h-4 w-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
