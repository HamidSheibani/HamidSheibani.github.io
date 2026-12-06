---
layout: page
title: "Updates & Notes"
subtitle: "Short technical notes, firmware architecture write-ups, and portfolio announcements."
permalink: /updates/
description: "Engineering notes and portfolio updates by Hamid Sheibani."
---

{% if site.posts.size > 0 %}
<div class="post-list">
  {% for post in site.posts %}
  <article class="post-list-item">
    <div class="post-list-meta">
      <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time>
      {% if post.tags %}
        <span class="meta-sep" aria-hidden="true">&middot;</span>
        <span>{{ post.tags | join: ", " }}</span>
      {% endif %}
    </div>
    <h2 class="post-list-title">
      <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    </h2>
    {% if post.summary %}
    <p class="post-list-summary">{{ post.summary }}</p>
    {% endif %}
  </article>
  {% endfor %}
</div>
{% else %}
<p>No updates published yet. Add dated Markdown files to <code>_posts/</code> to publish notes here.</p>
{% endif %}
