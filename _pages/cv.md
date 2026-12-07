---
layout: page
title: "Curriculum Vitae"
subtitle: "Education, engineering experience, technical expertise, and downloadable ATS-optimized resumes."
permalink: /cv/
description: "Curriculum Vitae and ATS-ready Resumes of Hamid Sheibani."
---
{% assign profile = site.data.profile %}
{% assign cv = site.data.cv %}

<div class="cv-banner">
  <div class="cv-banner-text">
    <p class="cv-banner-title">Downloadable ATS-Ready Resumes (PDF)</p>
    <p class="cv-banner-sub">Choose the full-stack Master resume or a role-tailored Firmware / Hardware variant.</p>
  </div>
  <div class="cv-banner-actions">
    <a class="btn btn-primary" href="{{ profile.cv_pdf | default: '/assets/docs/resume.pdf' | relative_url }}" download="Hamid_Sheibani_Master_Embedded_Systems_Engineer.pdf">
      {% include social-icon.html name="download" %}
      <span>Master Resume (PDF)</span>
    </a>
    <a class="btn btn-secondary" href="{{ profile.cv_firmware_pdf | default: '/assets/docs/resume-firmware.pdf' | relative_url }}" download="Hamid_Sheibani_Embedded_Firmware_Engineer.pdf">
      <span>Firmware Variant</span>
    </a>
    <a class="btn btn-secondary" href="{{ profile.cv_hardware_pdf | default: '/assets/docs/resume-hardware.pdf' | relative_url }}" download="Hamid_Sheibani_Hardware_PCB_Design_Engineer.pdf">
      <span>Hardware Variant</span>
    </a>
    <button class="btn btn-secondary no-print" type="button" onclick="window.print()">
      Print View
    </button>
  </div>
</div>

<!-- Career History -->
<section class="cv-section" aria-labelledby="cv-experience">
  <h2 id="cv-experience" class="cv-section-title">Experience</h2>
  <div class="cv-entries">
    {% for job in site.data.experience %}
    <div class="cv-entry">
      <div class="cv-entry-head">
        <div>
          <h3 class="cv-entry-title">{{ job.role }}</h3>
          <p class="cv-entry-sub">{{ job.organization }}{% if job.type %} &middot; {{ job.type }}{% endif %}{% if job.location %} &middot; {{ job.location }}{% endif %}</p>
        </div>
        <span class="cv-entry-period">{{ job.period }}</span>
      </div>
      {% if job.highlights %}
      <ul class="cv-entry-list">
        {% for point in job.highlights %}
        <li>{{ point }}</li>
        {% endfor %}
      </ul>
      {% endif %}
    </div>
    {% endfor %}
  </div>
</section>

<!-- Technical Skills -->
<section class="cv-section" aria-labelledby="cv-skills">
  <h2 id="cv-skills" class="cv-section-title">Technical Skills</h2>
  <div class="skills-grid">
    {% for group in cv.skills %}
    <div class="skill-group">
      <h3 class="skill-group-title">{{ group.category }}</h3>
      <ul class="tag-list">
        {% for skill in group.items %}
        <li class="tag">{{ skill }}</li>
        {% endfor %}
      </ul>
    </div>
    {% endfor %}
  </div>
</section>

<!-- Education -->
<section class="cv-section" aria-labelledby="cv-education">
  <h2 id="cv-education" class="cv-section-title">Education</h2>
  <div class="cv-entries">
    {% for edu in cv.education %}
    <div class="cv-entry">
      <div class="cv-entry-head">
        <div>
          <h3 class="cv-entry-title">{{ edu.degree }}</h3>
          <p class="cv-entry-sub">{{ edu.institution }}{% if edu.location %} &middot; {{ edu.location }}{% endif %}</p>
        </div>
        <span class="cv-entry-period">{{ edu.period }}</span>
      </div>
      {% if edu.details %}
      <ul class="cv-entry-list">
        {% for detail in edu.details %}
        <li>{{ detail }}</li>
        {% endfor %}
      </ul>
      {% endif %}
    </div>
    {% endfor %}
  </div>
</section>

<!-- Selected Publications -->
{% assign selected_pubs = site.data.publications | where: "selected", true %}
{% if selected_pubs.size > 0 %}
<section class="cv-section" aria-labelledby="cv-publications">
  <div class="section-header-row">
    <h2 id="cv-publications" class="cv-section-title">Publications</h2>
    <a class="section-more-link no-print" href="{{ '/publications/' | relative_url }}">Full details &rarr;</a>
  </div>
  <ul class="cv-pub-list">
    {% for pub in selected_pubs %}
    <li>
      <strong>{{ pub.title }}</strong><br>
      <span class="cv-pub-meta">{{ pub.authors }} &mdash; <em>{{ pub.venue }}</em> ({{ pub.year }})</span>
    </li>
    {% endfor %}
  </ul>
</section>
{% endif %}

<!-- Certifications & Languages -->
<div class="cv-two-col">
  {% if cv.certifications %}
  <section class="cv-section" aria-labelledby="cv-certs">
    <h2 id="cv-certs" class="cv-section-title">Certifications</h2>
    <ul class="cv-compact-list">
      {% for cert in cv.certifications %}
      <li>
        <strong>{{ cert.title }}</strong>
        <span class="cv-compact-meta">{{ cert.issuer }}{% if cert.year %} &middot; {{ cert.year }}{% endif %}</span>
      </li>
      {% endfor %}
    </ul>
  </section>
  {% endif %}

  {% if cv.languages %}
  <section class="cv-section" aria-labelledby="cv-langs">
    <h2 id="cv-langs" class="cv-section-title">Languages</h2>
    <ul class="cv-compact-list">
      {% for lang in cv.languages %}
      <li>
        <strong>{{ lang.name }}</strong>
        <span class="cv-compact-meta">{{ lang.proficiency }}</span>
      </li>
      {% endfor %}
    </ul>
  </section>
  {% endif %}
</div>
