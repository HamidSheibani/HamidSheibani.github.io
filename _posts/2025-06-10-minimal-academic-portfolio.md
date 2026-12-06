---
title: "Setting Up a Minimal Academic Portfolio on GitHub Pages"
date: 2025-06-10
summary: >-
  Architectural choices behind this Jekyll site: YAML-driven content, WCAG AA light/dark
  themes, KaTeX math support, and zero-dependency SVG icons.
tags:
  - "Jekyll"
  - "GitHub Pages"
  - "Portfolio"
---

This portfolio is built as a lightweight, data-driven Jekyll site inspired by
`academicpages` and `al-folio`. Rather than coupling content to complex templates,
all recurring profile data lives in clean YAML files inside `_data/`.

| Section | Source File | Purpose |
| :--- | :--- | :--- |
| Sidebar & Bio | `_data/profile.yml` | Name, headline, location, avatar, CV link |
| Social Links | `_data/socials.yml` | GitHub, LinkedIn, Google Scholar, ORCID, Email |
| News Feed | `_data/news.yml` | Chronological homepage updates |
| Experience | `_data/experience.yml` | Shared by both `/experience/` and `/cv/` |
| Publications | `_data/publications.yml` | Year-grouped papers with Abstract & BibTeX |

Because every link uses Jekyll's `relative_url` filter and GitHub Actions resolves the
deployment `base_path` automatically, the same codebase works cleanly as either a project
site or a root `username.github.io` domain.
