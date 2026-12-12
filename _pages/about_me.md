---
layout: default
title: About
permalink: /about/
description: About Xingxing Zheng, a backend software engineer in Guangzhou
nav: true
nav_order: 9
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
          <span class="timeline-date">{{ start }} – {{ finish }}</span>
          <span class="timeline-rail" aria-hidden="true"><span class="timeline-dot"></span></span>
          <div class="timeline-body">
            <h3 class="timeline-title">{{ job.name }} <span class="timeline-sep">·</span> {{ job.position }}</h3>
            <p class="timeline-summary">{{ job.summary }}</p>
            {% if skill_line != '' %}
              <ul class="skill-tags" aria-label="Skills">
                {% assign skills = skill_line | split: ', ' %}
                {% for skill in skills %}<li>{{ skill }}</li>{% endfor %}
              </ul>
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
        <span class="about-meta">{{ school.startDate | replace: '-', '.' }} – {{ school.endDate | replace: '-', '.' }}</span>
      </p>
    {% endfor %}
    {% if resume.certificates.size > 0 %}
      <p class="about-certs">
        Certifications:
        {% for cert in resume.certificates %}
          <a href="{{ cert.url }}" rel="external nofollow noopener" target="_blank">{{ cert.name }}</a>
          <span class="about-meta">({{ cert.issuer }}, {{ cert.date | replace: '-', '.' }})</span>{% unless forloop.last %} ·{% endunless %}
        {% endfor %}
      </p>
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
