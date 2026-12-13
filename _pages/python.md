---
layout: default
title: Playground
permalink: /python/
description: Small Python learning exercises and side experiments
nav: false
---

<div class="post projects">
  <header class="post-header">
    <h1 class="post-title">Playground</h1>
    <p class="post-description">Small Python learning exercises: Tkinter apps, Turtle games and REST API scripts.</p>
  </header>

  <article>
    {% assign python_projects = site.projects | where: "category", "Python" | sort: "importance" %}
    <div class="row row-cols-1 row-cols-md-2">
      {% for project in python_projects %}
        {% include projects.liquid %}
      {% endfor %}
    </div>
  </article>
</div>
