# Oracle Database Security Research Presentation

An eight-slide MSc Data Science presentation based on Baljeet Singh’s November 2022 paper, *Key Oracle Security Challenges and Effective Solutions for Ensuring Robust Database Protection*.

## Files

- `output/oracle-database-security.pptx` — PowerPoint deck with concise speaker notes.
- `src/generate.js` — editable PptxGenJS source. Diagrams are drawn from vector shapes in code; no external assets are required.
- `speaker-script.md` — conversational script designed for a 7–8 minute presentation.
- `oracle-security-paper-extracted.txt` — extracted source paper text.

## Build

Requires Node.js and `pptxgenjs`.

```sh
node src/generate.js
```

The builder writes `output/oracle-database-security.pptx`.

## Content and design notes

The deck distinguishes Oracle mechanisms (authentication, RBAC, TDE, fine-grained controls, Database Vault, auditing, and related tools) from recommended practices (MFA, least privilege, hardening, patching, encrypted backups, and continuous monitoring). The five case studies are presented as unnamed scenarios from the paper, not independently verified claims about named organisations. No experimental findings or statistics are attributed to the author.

Design uses a midnight-navy, graphite, cyan and amber editorial palette, with a contrasting light architecture slide. All diagrams are original editable vector shapes. The source is cited in the slide notes and on-slide source lines.

