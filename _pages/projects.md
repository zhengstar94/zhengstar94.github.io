---
layout: default
title: Projects
permalink: /projects/
description: System design case studies and Python learning exercises
nav: true
nav_order: 3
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

    {% assign python_projects = site.projects | where: "category", "Python" | sort: "importance" %}
    {% if python_projects.size > 0 %}
      <details class="project-exercises">
        <summary>Python learning exercises ({{ python_projects.size }})</summary>
        <ul>
          {% for project in python_projects %}
            <li>
              <a href="{{ project.url | relative_url }}">{{ project.title }}</a>
              {%- if project.description and project.description != project.title %}
                <span class="project-exercise-desc"> · {{ project.description }}</span>
              {%- endif %}
            </li>
          {% endfor %}
        </ul>
      </details>
    {% endif %}
  </article>
</div>
