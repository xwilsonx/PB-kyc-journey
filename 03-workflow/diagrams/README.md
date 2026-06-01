# Workflow Diagrams

This directory contains all workflow diagrams in Mermaid format. They render in GitHub, GitLab, VS Code (with Mermaid extension), and most modern markdown viewers.

## Files

| Diagram | Purpose | File |
|---------|---------|------|
| Main Approval Flow | End-to-end happy path + key exceptions | [`../approval-flow.md`](../approval-flow.md) |
| State Machine | All states and legal transitions | [`state-machine.md`](./state-machine.md) |
| Periodic Review Flow | Annual/event-driven review | [`periodic-review.md`](./periodic-review.md) |
| Return / Reject Paths | Exception flows | [`exception-flows.md`](./exception-flows.md) |
| Screening Flow | Detailed screening sub-process | [`screening-flow.md`](./screening-flow.md) |

## Mermaid Theme

All diagrams use the default Mermaid theme with custom colors applied via `classDef` for stage-based highlighting:

- **Stage 1 (RM):** Blue (`#cce5ff` / `#0066cc`)
- **Stage 2 (CLM):** Yellow (`#fff4cc` / `#cc9900`)
- **Stage 3 (CS):** Green (`#d4edda` / `#28a745`)
- **Terminal / Rejected:** Red (`#f8d7da` / `#dc3545`)
- **System / Async:** Gray (`#e2e3e5` / `#6c757d`)

## How to Render

### In GitHub/GitLab
Mermaid blocks in `.md` files render automatically.

### In VS Code
Install the "Markdown Preview Mermaid Support" extension.

### Standalone
Use [Mermaid Live Editor](https://mermaid.live/) or `mmdc` (Mermaid CLI):
```bash
mmdc -i state-machine.md -o state-machine.svg
```

### In Confluence / Jira
Use the "Mermaid Diagrams for Confluence" plugin or convert to PNG/SVG first.

## Diagram Conventions

- **Rectangles** = states or actions
- **Diamonds** = decision points
- **Cylinders** = data stores (databases, external systems)
- **Parallelograms** = manual/data input
- **Rounded rectangles** = start/end (terminal) states
- **Solid arrows** = primary flow
- **Dashed arrows** = exception / alternate flow
- **Colored backgrounds** = role ownership (see theme above)
