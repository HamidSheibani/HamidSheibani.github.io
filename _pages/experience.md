---
layout: page
title: "Experience"
subtitle: "Chronological overview of industry roles, research engineering, and key technical contributions."
permalink: /experience/
description: "Professional work experience and research timeline of Hamid Sheibani."
---

<div class="timeline" aria-label="Career timeline">
  {% for item in site.data.experience %}
  <section class="timeline-item">
    <div class="timeline-marker" aria-hidden="true"></div>
    <div class="timeline-card">
      <div class="timeline-header">
        <div>
          <h2 class="timeline-role">{{ item.role }}</h2>
          <p class="timeline-org">
            {% if item.url %}
              <a href="{{ item.url }}" target="_blank" rel="noopener noreferrer">{{ item.organization }}</a>
            {% else %}
              {{ item.organization }}
            {% endif %}
            {% if item.location %}
              <span class="meta-sep" aria-hidden="true">&middot;</span>
              <span class="timeline-location">{{ item.location }}</span>
            {% endif %}
          </p>
        </div>
        <div class="timeline-period-group">
          <span class="timeline-period">{{ item.period }}</span>
          {% if item.type %}
          <span class="badge badge-subtle">{{ item.type }}</span>
          {% endif %}
        </div>
      </div>

      {% if item.summary %}
      <p class="timeline-summary">{{ item.summary }}</p>
      {% endif %}

      {% if item.highlights %}
      <ul class="timeline-highlights">
        {% for point in item.highlights %}
        <li>{{ point }}</li>
        {% endfor %}
      </ul>
      {% endif %}

      {% if item.technologies %}
      <ul class="tag-list" aria-label="Key technologies">
        {% for tech in item.technologies %}
        <li class="tag">{{ tech }}</li>
        {% endfor %}
      </ul>
      {% endif %}
    </div>
  </section>
  {% endfor %}
</div>
