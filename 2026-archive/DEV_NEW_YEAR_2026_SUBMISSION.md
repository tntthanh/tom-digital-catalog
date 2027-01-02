---
title: "2026 in Review: Replacing Cloud Lock-In with a 3-Node ARM64 Fog Cluster Powered by Google Gemma 4 26B"
published: true
tags: devchallenge, newyearchallenge, ai, opensource
---

*This is a submission for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30)*

## What I Built

2026 was the year I stopped renting every token from cloud APIs and built a self-healing, 100%-local **ARM64 High-Availability Fog Cluster** sitting silently on my desk under 50 watts.

To capture every milestone, benchmark failure, and breakthrough from this journey, I built an interactive **2026 Edge-AI & Google Gemma-4 Engineering Time Capsule**:
- **Interactive 2026 Orbital Topology**: Visualizes the live 3-node ARM64 K3s pool (Raspberry Pi 5 + Raspberry Pi 4 + NVIDIA Jetson Orin Nano) and our local Apple Silicon MLX inference node.
- **Google Gemma 4 26B-A4B Benchmark Explorer**: Shares real measured latency, memory, and 4-gate tool-calling results comparing Google's open-weights `gemma-4-26b-a4b-it-4bit` against dense and MoE alternatives at a 32K `TurboQuant` 4-bit KV cache.
- **Live GitHub Activity & Exportable 2027 Time-Capsule Card**: Pulls live repository progress via the GitHub API and renders a downloadable PNG time-capsule card for 2027.

## Demo

- **Live Deployed Interactive Archive**: https://renatasvc.com/2026-archive/

## Code

- **Archive Source Code & Automated Node Unit Tests**: https://github.com/tntthanh/tom-digital-catalog/tree/main/2026-archive
- **Full 3-Node ARM64 K3s + EdgeX GitOps Cluster Repository**: https://github.com/tntthanh/tom-fog-cluster

## How I Built It

1. **Zero-Framework ES Modules + Unit-Tested Core**: All milestone filtering, benchmark tables, and configuration generators live in pure ES modules (`archive_core.mjs`) verified by `node --test` (`archive_core.test.mjs`).
2. **Local Inference Brain Powered by Google Gemma 4**: On a 24GB unified-memory Mac Mini running `mlx_vlm.server` with 4-bit `TurboQuant` KV quantization (`--max-kv-size 32768`), **Google Gemma 4 26B-A4B** (`mlx-community/gemma-4-26b-a4b-it-4bit`) loaded in **5.69s**, hit **51.3 tok/s** on Go/Python code generation (5.7x faster than dense 27B alternatives), and passed **4/4** coding, vision, and native `gemma4` tool-calling gates.

## Prize Categories

- **Best Use of Google AI**: Google's open-weights **Gemma 4 26B-A4B** serves as the primary local multimodal & tool-calling reasoning engine powering our entire self-hosted K3s + LiteLLM + DeepSeek Harness engineering workflow with zero cloud API cost and 100% local data privacy.
