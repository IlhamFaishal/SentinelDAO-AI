import { mockProposals, Proposal } from "./mockData";

// Key for localStorage
const STORAGE_KEY = "sentinel_proposals_v1";

export const getProposals = (): Proposal[] => {
    if (typeof window === "undefined") return mockProposals;

    const stored = localStorage.getItem(STORAGE_KEY);
    const userProposals: Proposal[] = stored ? JSON.parse(stored) : [];

    // Combine user created proposals with the static mock ones
    // We place user proposals FIRST so they appear at the top
    return [...userProposals, ...mockProposals];
};

export const getProposalById = (id: string): Proposal | undefined => {
    const allProposals = getProposals();
    return allProposals.find((p) => p.id === id);
};

export const createProposal = (newProposal: Omit<Proposal, "id" | "status" | "votesFor" | "votesAgainst" | "analysis">) => {
    const proposals = getProposals();

    // Generate a simple simulation analysis immediately
    // In a real app, this would be done by the backend AI agent
    const simulatedAnalysis = {
        summary: "New proposal submitted by community member. Pending deeper analysis.",
        pros: ["Community driven", "Expands governance participation"],
        cons: ["Requires thorough review of technical parameters"],
        riskLevel: "Low" as const, // Default for sim
        recommendation: "Abstain" as const, // Default
        reasoning: "Automated preliminary scan. Please wait for full audit."
    };

    const fullProposal: Proposal = {
        ...newProposal,
        id: `user-${Date.now()}`, // Unique ID
        status: "Active",
        votesFor: 0,
        votesAgainst: 0,
        analysis: simulatedAnalysis,
    };

    // Get only the user stored ones to append to
    const stored = localStorage.getItem(STORAGE_KEY);
    const userProposals: Proposal[] = stored ? JSON.parse(stored) : [];

    const updatedUserProposals = [fullProposal, ...userProposals];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUserProposals));

    return fullProposal;
};
