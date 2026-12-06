---
layout: page
title: "Publications & Research"
subtitle: "Peer-reviewed articles, preprints, and engineering technical reports. Click Abstract or BibTeX on any entry to expand details."
permalink: /publications/
description: "Academic publications, preprints, and technical reports by Hamid Sheibani."
---

{% assign pubs = site.data.publications | sort: "year" | reverse %}

{% if pubs.size > 0 %}
<div class="pub-list">
  {% assign current_year = "" %}
  {% for pub in pubs %}
    {% if pub.year != current_year %}
      {% assign current_year = pub.year %}
      <h2 class="pub-year-heading">{{ pub.year }}</h2>
    {% endif %}

    <article class="pub-item" id="pub-{{ pub.id }}">
      <div class="pub-header">
        <span class="badge badge-accent">{{ pub.type }}</span>
        {% if pub.selected %}
        <span class="badge badge-subtle">Selected</span>
        {% endif %}
      </div>

      <h3 class="pub-title">{{ pub.title }}</h3>
      <p class="pub-authors">{{ pub.authors }}</p>
      <p class="pub-venue"><em>{{ pub.venue }}</em>, {{ pub.year }}</p>

      <div class="pub-actions">
        {% if pub.abstract %}
        <button class="pub-btn" type="button" data-toggle-target="abs-{{ pub.id }}" aria-expanded="false" aria-controls="abs-{{ pub.id }}">
          Abstract
        </button>
        {% endif %}

        {% if pub.bibtex %}
        <button class="pub-btn" type="button" data-toggle-target="bib-{{ pub.id }}" aria-expanded="false" aria-controls="bib-{{ pub.id }}">
          BibTeX
        </button>
        {% endif %}

        {% if pub.links.pdf and pub.links.pdf != "" and pub.links.pdf != "#" %}
        <a class="pub-btn pub-btn-link" href="{{ pub.links.pdf }}" target="_blank" rel="noopener noreferrer">PDF</a>
        {% endif %}

        {% if pub.links.code and pub.links.code != "" %}
        <a class="pub-btn pub-btn-link" href="{{ pub.links.code }}" target="_blank" rel="noopener noreferrer">Code</a>
        {% endif %}

        {% if pub.links.doi and pub.links.doi != "" %}
        <a class="pub-btn pub-btn-link" href="{{ pub.links.doi }}" target="_blank" rel="noopener noreferrer">DOI</a>
        {% endif %}
      </div>

      {% if pub.abstract %}
      <div id="abs-{{ pub.id }}" class="pub-drawer" hidden>
        <p>{{ pub.abstract }}</p>
      </div>
      {% endif %}

      {% if pub.bibtex %}
      <div id="bib-{{ pub.id }}" class="pub-drawer pub-bibtex" hidden>
        <div class="pub-bibtex-bar">
          <span>BibTeX Citation</span>
          <button class="copy-bib-btn" type="button" data-copy-target="bib-code-{{ pub.id }}">Copy</button>
        </div>
        <pre><code id="bib-code-{{ pub.id }}">{{ pub.bibtex | strip | escape }}</code></pre>
      </div>
      {% endif %}
    </article>
  {% endfor %}
</div>
{% else %}
<p>No publications listed yet. Edit <code>_data/publications.yml</code> to add your research work.</p>
{% endif %}
