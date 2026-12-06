# Hamid Sheibani — Academic & Engineering Portfolio

A clean, responsive, Jekyll-based academic and professional portfolio structured after `academicpages` and `al-folio`, ready for GitHub Pages deployment.

## Features

- **Persistent Author Sidebar:** Profile photo, headline, affiliation, location, and lightweight inline SVG links (Email, GitHub, LinkedIn, Google Scholar, ORCID).
- **Data-Driven Architecture:** Edit YAML files under `_data/` to update profile info, navigation, social links, news, experience, publications, and CV without touching HTML templates.
- **Academic & Technical Rich Text:** Syntax-highlighted code blocks (Rouge), responsive tables, expandable publication abstracts & copyable BibTeX citations, and LaTeX math rendering via KaTeX.
- **Accessible Light & Dark Mode:** Persistent theme toggle respecting `prefers-color-scheme` with WCAG AA contrast and zero flash of unstyled content (FOUC).
- **GitHub Pages Ready:** Automated `.github/workflows/deploy.yml` workflow that dynamically sets `--baseurl` for either project sites (`https://hamidsheibani.github.io/Personalwebsite`) or root user domains (`https://hamidsheibani.github.io`).

## Quick Personalization Guide

Edit these files first to insert your own information:

1. **`_data/profile.yml`** — Name, headline, affiliation, location, email, short bio, focus areas, and CV PDF path.
2. **`_data/socials.yml`** — Your Email, GitHub, LinkedIn, Google Scholar ID, and ORCID URLs.
3. **`_config.yml`** — Site title, SEO description, `url`, and `baseurl` (set `baseurl: ""` if you rename the repo to `HamidSheibani.github.io` or attach a custom domain).
4. **`_pages/about.md`** — Your homepage biography paragraphs.
5. **`_data/news.yml`** — Recent milestones shown on the homepage.
6. **`_data/experience.yml`** — Chronological work/research timeline (reused on both `/experience/` and `/cv/`).
7. **`_data/publications.yml`** — Papers, preprints, abstracts, and BibTeX entries.
8. **`_data/cv.yml`** — Education, technical skills, certifications, and languages.
9. **`_projects/*.md`** — Replace or add Markdown project case studies.
10. **Assets:** Replace `assets/images/avatar.jpg` with your headshot and `assets/docs/resume.pdf` with your full PDF resume.

## Deploying to GitHub Pages

1. Push your commits to the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will build and publish the site automatically.

## Local Development

```bash
bundle install
bundle exec jekyll serve --livereload
```