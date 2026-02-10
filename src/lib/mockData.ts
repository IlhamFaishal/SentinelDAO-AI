import { ProposalStatus } from "@/components/dao/ProposalCard";
import { AIAnalysis } from "@/components/ai/AIAnalysisPanel";

export interface Proposal {
    id: string;
    title: string;
    description: string;
    content: string;
    proposer: string;
    startDate: string;
    endDate: string;
    status: ProposalStatus;
    votesFor: number;
    votesAgainst: number;
    analysis: AIAnalysis;
}

export const mockProposals: Proposal[] = [
    {
        id: "1",
        title: "SIP-12: Operational Budget Q3 2026",
        description: "Routine request for allocating Q3 operational budget for core contributors and infrastructure costs.",
        content: `
      ## Abstract
      Allocate 150,000 USDC for Q3 operations.
      
      ## Breakdown
      - Dev Team: 100k
      - Server/Infra: 20k
      - Marketing: 30k
      
      ## Multisig
      Funds to be sent to the Operational Multisig: 0xSafe...123
    `,
        proposer: "0xCoreTeam",
        startDate: "2026-06-01",
        endDate: "Ends in 3 days",
        status: "Active",
        votesFor: 120,
        votesAgainst: 2,
        analysis: {
            summary: "Standard operational budget request consistent with previous quarters.",
            pros: ["Essential for ongoing development", "Clear transparent breakdown", "Trusted multisig destination"],
            cons: ["Marketing budget increased by 10% without specific KPI"],
            riskLevel: "Low",
            recommendation: "Yes",
            reasoning: "Proposal is routine and necessary for DAO continuity. Destination address is the verified OpMultisig."
        }
    },
    {
        id: "2",
        title: "SIP-13: Emergency Liquidity Migration",
        description: "Urgent proposal to migrate 50% of treasury to a new 'Optimized Yield Vault' to combat inflation.",
        content: `
      ## Emergency Action
      Inflation is high. We must move 5M USDC to the new Yield Vault strategy immediately.
      
      ## Strategy
      The new vault uses a proprietary arbitrage strategy to generate 40% APY.
      
      ## Destination
      Contract: 0xNewVault...999
    `,
        proposer: "0xAnonDelegate",
        startDate: "2026-06-05",
        endDate: "Ends in 24 hours",
        status: "Active",
        votesFor: 50,
        votesAgainst: 400,
        analysis: {
            summary: "High-risk proposal requesting massive treasury transfer to an unverified contract with unrealistic yield promises.",
            pros: ["High APY claim (unverified)"],
            cons: ["Contract source code is not verified", "Owner has 'withdrawAll' privilege", "No audit report provided"],
            riskLevel: "High",
            recommendation: "No",
            reasoning: "CRITICAL RISK: The destination contract allows the owner to withdraw all funds. This matches the signature of a 'rug pull'. Do not approve."
        }
    },
    {
        id: "3",
        title: "SIP-14: Founder Token Unlock Acceleration",
        description: "Proposal to unlock founder tokens 6 months ahead of schedule to incentivize leadership retention.",
        content: `
      ## Motivation
      Founders have been working hard. Market conditions are tough.
      
      ## Proposal
      Unlock 10% of vested tokens now instead of December.
    `,
        proposer: "0xFounder",
        startDate: "2026-06-10",
        endDate: "Ends in 5 days",
        status: "Active",
        votesFor: 500,
        votesAgainst: 550,
        analysis: {
            summary: "Modification to vesting schedule to release tokens early to founders.",
            pros: ["May improve founder morale", "Retains top talent"],
            cons: ["Dilutes current holders", "Breaks original promise/contract", "May signal lack of long-term confidence"],
            riskLevel: "Medium",
            recommendation: "Abstain",
            reasoning: "This is an governance/economic decision, not a security risk. Assess if the team's retention is worth the potential price impact."
        }
    },
    {
        id: "4",
        title: "SIP-15: Uniswap V3 Deployment (Real Example)",
        description: "A complex technical proposal to deploy Uniswap V3 protocol on Sentinel Chain L2.",
        content: `
# SIP-15: Uniswap V3 Deployment on Sentinel Chain

## Abstract
This proposal recommends that the community deploys Uniswap V3 on Sentinel Chain, a new EVM-compatible layer 2 rollup. The deployment will be managed by the SentinelDAO multisig initially, with ownership transferred to the main DAO Timelock after a 30-day monitoring period.

## Motivation
Sentinel Chain has shown significant growth in TVL ($500M+) and active users (50k DAU). Deploying Uniswap V3 will:
1. Capture early market share on this chain.
2. Provide deep liquidity for Sentinel-native assets.
3. Generate additional protocol revenue through swap fees.

## Specification

### Smart Contract Deployment
The standard Uniswap V3 Core and Periphery contracts will be deployed.
- **Factory**: 0x1F98431c8aD98523631AE4a59f267346ea31F984 (Canonical)
- **Router**: 0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45
- **NFT Position Manager**: 0xC36442b4a4522E871399CD717aBDD847Ab11FE88

### Governance Bridge
The cross-chain governance bridge will use the specific "Sentinel L2 Messenger" contract.
**L1 CrossDomainMessenger**: 0x25ace71c97B33Cc4729CF772ae268934F7ab5fA1
**L2 CrossDomainMessenger**: 0x4200000000000000000000000000000000000007

### Ownership Structure
Initially, the UniswapV3Factory owner will be 0xSentinelDevMultisig.
After 30 days, ownership will be transferred to:
TimelockController(0xGovTimelock) via the setOwner function.

## Risk Assessment
- **Bridge Risk**: The Sentinel Bridge is an optimistic rollup with a 7-day fraud proof window.
- **Multisig Risk**: Centralized control for the first 30 days by Sentinel Devs.
    `,
        proposer: "0xUniswapDelegate",
        startDate: "2026-06-12",
        endDate: "Ends in 7 days",
        status: "Active",
        votesFor: 10000,
        votesAgainst: 50,
        analysis: {
            summary: "Proposal to deploy Uniswap V3 on Sentinel L2. Standard canonical deployment with a temporary centralized ownership period (30 days).",
            pros: ["Expands protocol reach to new L2", "Uses canonical verified contracts", "Standard governance bridge implementation"],
            cons: ["Temporary centralization risk (30 days)", "Dependent on Bridge security"],
            riskLevel: "Low",
            recommendation: "Yes",
            reasoning: "The technical specification aligns with standard safe deployment procedures. The temporary multisig ownership is a standard safety precaution for new chain deployments."
        }
    }
];
