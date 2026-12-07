---
layout: page
title: "About"
permalink: /
hide_header: true
description: "Engineering portfolio of Hamid Sheibani — Senior Embedded Systems & Hardware Engineer."
---
{% assign profile = site.data.profile %}

<section class="home-intro" aria-labelledby="about-heading">
  <h1 id="about-heading" class="page-title">About Me</h1>

  <p class="lead-paragraph">
    I am a <strong>Senior Embedded Systems &amp; Hardware Engineer</strong> with
    <strong>7+ years of experience</strong> owning connected IoT and industrial products
    end-to-end—from <strong>up to 6-layer high-density PCB design</strong> in Altium Designer
    and KiCad through real-time firmware in <strong>Embedded C/C++</strong>,
    <strong>FreeRTOS</strong>, and <strong>Zephyr RTOS</strong>.
  </p>

  <p>
    At <strong>Radar (RadarGPS)</strong>, I founded and led a <strong>4-engineer R&amp;D
    department</strong>, scaled <strong>500+ deployed automotive CAN GPS trackers</strong>
    with custom STM32F1 FOTA bootloaders, and engineered a slim IoT pet tracker whose battery
    runtime doubled from <strong>15 days to 30 days</strong> through coordinated power-rail
    and deep-sleep firmware optimization.
  </p>

  <p>
    Alongside my full-time leadership role, I have delivered hardware and embedded systems
    remotely for international engineering teams—including a robotic smart BMS, LTC4020
    buck-boost charger, power distribution board, and LAN9500AI Ethernet-to-USB PCB for
    <strong>Mare Custos (France)</strong>, and five compact edge-IoT, BLE 5.0, security,
    and flight-controller PCBs for <strong>Seeed Studio (China)</strong>. I am open to
    <strong>international relocation (Europe)</strong> and <strong>remote</strong> senior
    embedded or hardware roles.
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
    <a class="btn btn-primary" href="{{ profile.cv_pdf | default: '/assets/docs/resume.pdf' | relative_url }}" download="Hamid_Sheibani_Resume.pdf">
      {% include social-icon.html name="download" %}
      <span>Download Resume (PDF)</span>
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
  {% endif %}
</section>

{% assign featured_projects = site.projects | where: "featured", true | sort: "date" | reverse %}
{% if featured_projects.size == 0 %}
  {% assign featured_projects = site.projects | sort: "date" | reverse %}
{% endif %}

{% if featured_projects.size > 0 %}
<section class="home-section" aria-labelledby="selected-projects-heading">
  <div class="section-header-row">
    <h2 id="selected-projects-heading" class="section-title">Featured Hardware &amp; Firmware Projects</h2>
    <a class="section-more-link" href="{{ '/projects/' | relative_url }}">View all {{ site.projects.size }} projects &rarr;</a>
  </div>

  <div class="projects-grid">
    {% for project in featured_projects limit:4 %}
      {% include project-card.html project=project %}
    {% endfor %}
  </div>
</section>
{% endif %}
