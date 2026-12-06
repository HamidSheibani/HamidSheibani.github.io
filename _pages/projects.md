---
layout: page
title: "Projects"
subtitle: "Selected embedded firmware architectures, hardware designs, and engineering case studies."
permalink: /projects/
description: "Hardware, embedded firmware, and research engineering projects by Hamid Sheibani."
---

{% assign sorted_projects = site.projects | sort: "date" | reverse %}

{% if sorted_projects.size > 0 %}
<div class="projects-grid">
  {% for project in sorted_projects %}
    {% include project-card.html project=project %}
  {% endfor %}
</div>
{% else %}
<p>No projects published yet. Add Markdown files inside <code>_projects/</code> to populate this page.</p>
{% endif %}
