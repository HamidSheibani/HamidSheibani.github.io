---
layout: page
title: "About"
permalink: /
hide_header: true
description: "Academic and engineering portfolio of Hamid Sheibani — Embedded Systems Engineer & Researcher."
---
{% assign profile = site.data.profile %}

<section class="home-intro" aria-labelledby="about-heading">
  <h1 id="about-heading" class="page-title">About Me</h1>

  <p class="lead-paragraph">
    I am an <strong>Embedded Systems Engineer &amp; Researcher</strong> specializing in
    real-time firmware, low-power microcontroller architectures, GNSS/IMU sensor fusion,
    and custom multi-layer PCB hardware design.
  </p>

  <p>
    Currently, I work on end-to-end embedded product engineering—spanning schematic capture
    and 4-layer mixed-signal PCB layout in <strong>Altium Designer</strong>, bare-metal and
    <strong>FreeRTOS</strong> firmware in <strong>C/C++</strong> on <strong>STM32</strong>
    platforms, and hardware-in-the-loop verification tooling in Python. My work sits at the
    intersection of deterministic embedded software and reliable real-world hardware.
  </p>

  <p>
    My current focus includes resource-constrained state estimation (Error-State Extended
    Kalman Filtering on ARM Cortex-M), ultra-low-power telemetry architectures, and robust
    field-updatable embedded communication stacks (CAN-FD, RS-485, cellular IoT).
  </p>

  {% if profile.interests %}
  <div class="focus-block">
    <h2 class="section-eyebrow">Core Focus Areas</h2>
    <ul class="interest-list">
      {% for interest in profile.interests %}
      <li>{{ interest }}</li>
      {% endfor %}
    </ul>
  </div>
  {% endif %}

  <div class="cta-row">
    <a class="btn btn-primary" href="{{ profile.cv_pdf | default: '/assets/docs/resume.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">
      {% include social-icon.html name="download" %}
      <span>Download CV (PDF)</span>
    </a>
    <a class="btn btn-secondary" href="mailto:{{ profile.email | default: site.author.email }}">
      {% include social-icon.html name="email" %}
      <span>Contact via Email</span>
    </a>
  </div>
</section>

<section class="home-section" aria-labelledby="news-heading">
  <div class="section-header-row">
    <h2 id="news-heading" class="section-title">News &amp; Recent Updates</h2>
    <a class="section-more-link" href="{{ '/updates/' | relative_url }}">All notes &rarr;</a>
  </div>

  {% if site.data.news and site.data.news.size > 0 %}
  <ol class="news-list">
    {% for item in site.data.news limit:6 %}
    <li class="news-item">
      <time class="news-date">{{ item.date }}</time>
      <div class="news-body">{{ item.content | markdownify }}</div>
    </li>
    {% endfor %}
  </ol>
  {% elsif site.posts.size > 0 %}
  <ol class="news-list">
    {% for post in site.posts limit:5 %}
    <li class="news-item">
      <time class="news-date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y-%m" }}</time>
      <div class="news-body">
        <a href="{{ post.url | relative_url }}"><strong>{{ post.title }}</strong></a>
        {% if post.summary %} &mdash; {{ post.summary }}{% endif %}
      </div>
    </li>
    {% endfor %}
  </ol>
  {% endif %}
</section>

{% assign featured_projects = site.projects | where: "featured", true | sort: "date" | reverse %}
{% if featured_projects.size == 0 %}
  {% assign featured_projects = site.projects | sort: "date" | reverse %}
{% endif %}

{% if featured_projects.size > 0 %}
<section class="home-section" aria-labelledby="selected-projects-heading">
  <div class="section-header-row">
    <h2 id="selected-projects-heading" class="section-title">Selected Projects</h2>
    <a class="section-more-link" href="{{ '/projects/' | relative_url }}">View all projects &rarr;</a>
  </div>

  <div class="projects-grid">
    {% for project in featured_projects limit:2 %}
      {% include project-card.html project=project %}
    {% endfor %}
  </div>
</section>
{% endif %}
