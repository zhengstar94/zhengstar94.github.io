---
layout: default
title: About
permalink: /about/
description: About Xingxing Zheng, a backend software engineer in Guangzhou
nav: true
nav_order: 9
core_skills:
  "Infosys Ltd.":
    - Java
    - Spring Framework
    - Kafka
    - Redis
    - MySQL
    - AWS
  "WeiNing Health Co., Ltd.":
    - Spring
    - Elasticsearch
    - RabbitMQ
  "YaMei Information Technology Co., Ltd.":
    - Spring
    - MyBatis
    - MySQL
  "GuangDianYinTong Technology Co., Ltd.":
    - Spring
    - Hibernate
    - jBPM
---

{% assign resume = site.data.resume %}
<div class="post about-page">
  <header class="post-header">
    <h1 class="post-title">About</h1>
  </header>

  <article class="prose">
    <p>
      I'm a backend software engineer based in Guangzhou. Since 2022 I've been a Senior Software Engineer at Infosys,
      building Java backend services and RESTful APIs for HSBC's PayMe.
    </p>
    <p>I write here about system design, databases and distributed systems.</p>

    <h2>Work</h2>
    <ol class="timeline">
      {% for job in resume.work %}
        {% assign start = job.startDate | replace: '-', '.' %}
        {% assign finish = job.endDate | default: 'Present' | replace: '-', '.' %}
        {% if job.endDate == 'Present' %}
          {% assign year_label = 'Present' %}
        {% else %}
          {% assign year_label = job.startDate | slice: 0, 4 %}
        {% endif %}
        {% assign skill_line = '' %}
        {% for item in job.highlights %}
          {% assign skill_prefix = item | slice: 0, 7 %}
          {% if skill_prefix == 'Skill: ' %}{% assign skill_line = item | remove_first: 'Skill: ' | strip %}{% endif %}
        {% endfor %}
        {% assign skill_last = skill_line | slice: -1, 1 %}
        {% if skill_last == '.' %}
          {% assign skill_size = skill_line.size | minus: 1 %}
          {% assign skill_line = skill_line | slice: 0, skill_size %}
        {% endif %}
        <li class="timeline-item{% if job.endDate == 'Present' %} is-current{% endif %}">
          <div class="timeline-date">
            <span class="timeline-year">{{ year_label }}</span>
            <span class="timeline-period">{{ start }} – {{ finish }}</span>
          </div>
          <span class="timeline-rail" aria-hidden="true"><span class="timeline-dot"></span></span>
          <div class="timeline-body">
            <h3 class="timeline-title">{{ job.name }} <span class="timeline-sep">·</span> {{ job.position }}</h3>
            <p class="timeline-summary">{{ job.summary }}</p>
            {% if skill_line != '' %}
              {% assign skills = skill_line | split: ', ' %}
              {% assign allowed = page.core_skills[job.name] %}
              {% if allowed %}
                {% assign visible_skills = '' | split: '' %}
                {% for s in allowed %}
                  {% if skills contains s %}{% assign visible_skills = visible_skills | push: s %}{% endif %}
                {% endfor %}
              {% else %}
                {% assign visible_skills = skills %}
              {% endif %}
              {% if visible_skills.size > 0 %}
                <ul class="skill-tags" aria-label="Skills">
                  {% for skill in visible_skills %}<li>{{ skill }}</li>{% endfor %}
                </ul>
              {% endif %}
            {% endif %}
          </div>
        </li>
      {% endfor %}
    </ol>

    <h2>Education</h2>
    {% for school in resume.education %}
      <p class="about-education">
        <strong>{{ school.institution }}</strong><br>
        {{ school.studyType }}, {{ school.area }}
        <span class="about-date">{{ school.startDate | replace: '-', '.' }} – {{ school.endDate | replace: '-', '.' }}</span>
      </p>
    {% endfor %}

    {% if resume.certificates.size > 0 %}
      <h2>Certifications</h2>
      <ul class="about-contact">
        {% for cert in resume.certificates %}
          <li>
            <span class="about-date">{{ cert.date | replace: '-', '.' }}</span>
            <a href="{{ cert.url }}" rel="external nofollow noopener" target="_blank">{{ cert.name }}</a>
          </li>
        {% endfor %}
      </ul>
    {% endif %}

    <h2>Contact</h2>
    <ul class="about-contact">
      <li><span class="about-meta">Email</span> <a href="mailto:{{ site.email }}">{{ site.email }}</a></li>
      {% if site.github_username %}
        <li><span class="about-meta">GitHub</span> <a href="https://github.com/{{ site.github_username }}" rel="external nofollow noopener" target="_blank">github.com/{{ site.github_username }}</a></li>
      {% endif %}
      {% if site.linkedin_username %}
        <li><span class="about-meta">LinkedIn</span> <a href="https://www.linkedin.com/in/{{ site.linkedin_username }}" rel="external nofollow noopener" target="_blank">linkedin.com/in/{{ site.linkedin_username }}</a></li>
      {% endif %}
      <li><span class="about-meta">RSS</span> <a href="{{ '/feed.xml' | relative_url }}">{{ site.url | remove: 'https://' }}/feed.xml</a></li>
    </ul>
  </article>
</div>
