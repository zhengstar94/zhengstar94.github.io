---
layout: default
title: System Design
permalink: /projects/
description: Design write-ups for common large-scale systems
nav: false
---

<div class="post projects">
  <header class="post-header">
    <h1 class="post-title">System Design Case Studies</h1>
    <p class="post-description">Design write-ups for common large-scale systems: requirements, estimates, architecture and trade-offs. These are case studies, not production systems.</p>
  </header>

  <article>
    {% assign design_projects = site.projects | where: "category", "SystemDesign" | sort: "importance" %}
    <div class="row row-cols-1 row-cols-md-2">
      {% for project in design_projects %}
        {% include projects.liquid %}
      {% endfor %}
    </div>

  </article>
</div>
