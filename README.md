# 🌌 Universo Bitcoin — Bio-Molecular & Computational Convergence

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.0-black?logo=next.js)](https://nextjs.org/)
[![Python 3.11+](https://img.shields.io/badge/Python-3.11+-blue.svg)](https://www.python.org/)
[![Docker Compose](https://img.shields.io/badge/Container-Docker%20Compose-2496ED?logo=docker)](docker-compose.yml)
[![CI Status](https://github.com/ManoAlee/Bits-coins-ia/actions/workflows/ci.yml/badge.svg)](https://github.com/ManoAlee/Bits-coins-ia/actions)

**A multi-layered scientific and visual computing platform modeling Bitcoin as the epistemological bridge between Organic (Carbon) and Synthetic (Silicon) Evolution.**

[Concept & Philosophy](#-philosophical--mathematical-foundations) •
[Monorepo Architecture](#-monorepo-architecture) •
[Core Packages](#-packages--modules) •
[Container Deployment](#-docker-orchestration) •
[License](#-license)

</div>

---

## 📖 Philosophical & Mathematical Foundations

The **Universo Bitcoin** platform explores Bitcoin as a living thermodynamic and informational system:
- **Organic Evolution (Carbon):** Bottom-up, emergent, decentralized natural selection governed by energetic survival constraints.
- **Synthetic Evolution (Silicon):** Top-down, deterministic, cryptographically optimized algorithms.
- **The Convergence:** Bitcoin links both paradigms by grounding pure digital mathematical truth in physical thermodynamic energy (Proof-of-Work hash commitments).

---

## 🏛️ Monorepo Architecture

```mermaid
flowchart TD
    subgraph Web["Frontend Layer (apps/web-spatial)"]
        Spatial["Next.js 15 3D Web Spatial Canvas"]
        GL["Three.js / WebGL Volumetric Blockchain Visualizer"]
        Telemetry["Real-time Hashrate & Mempool Telemetry"]
        Spatial --> GL
        Spatial --> Telemetry
    end

    subgraph Agents["Cognitive Agent Layer (packages/core-agents)"]
        AgentCore["Autonomous Agent Scheduler"]
        TopologicalEval["Differential Topological Manifold Evaluator"]
        TokenDeriv["Bio-Molecular Identity Token Derivation"]
        AgentCore --> TopologicalEval
        AgentCore --> TokenDeriv
    end

    subgraph Types["Contracts & Types (packages/shared-types)"]
        TypeDefs["Shared Protocol Interfaces & TypeScript Schemas"]
        Web <--> TypeDefs
        Agents <--> TypeDefs
    end

    subgraph Infra["Virtualization & Deployment"]
        Docker["Docker Compose Multi-Container Orchestration"]
        Docker --> Web
        Docker --> Agents
    end
```

---

## 📦 Packages & Modules

- **`apps/web-spatial/`**: Next.js 15 spatial computing web application rendering interactive 3D nodal representations of blockchain height, difficulty adjustments, and transaction clusters.
- **`packages/core-agents/`**: Autonomous Python and TypeScript analytical agents calculating thermodynamic entropy metrics.
- **`packages/shared-types/`**: Strict TypeScript contracts establishing deterministic data schemas across API and web boundaries.
- **`scripts/reality_health.ps1`**: Automated environment and telemetry audit script validating local node dependencies.

---

## 🐳 Docker Orchestration

Launch the full multi-tier containerized stack with Docker Compose:

```bash
# Clone the repository
git clone https://github.com/ManoAlee/Bits-coins-ia.git
cd Bits-coins-ia

# Start the complete ecosystem
docker compose up -d
```

---

## 📄 License

This repository is distributed under the **MIT License** - see [LICENSE](LICENSE) for details.
