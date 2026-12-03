# 🛡️ SRE Chaos Engineering & Automated SLO Gate

![SRE Chaos Engineering & SLO Gate](https://github.com/ianhiraok/sre-chaos-resilience-lab/actions/workflows/chaos-sre-ci.yml/badge.svg)

Laboratório automatizado de **Site Reliability Engineering (SRE)** e **Chaos Engineering** provando a resiliência de cargas de trabalho Kubernetes sob falhas reais injetadas continuamente em esteira CI/CD.

## 🎯 Arquitetura do Experimento

```mermaid
flowchart LR
    A[Git Push / PR] --> B[Kind Multi-Node Cluster]
    B --> C[Deploy App: 3 Réplicas + AntiAffinity + PDB + HPA]
    C --> D[Chaos Mesh: PodChaos pod-kill]
    D --> E[k6 Load Test: Validação de SLO >= 99%]
    E --> F[Relatório SRE & Error Budget]