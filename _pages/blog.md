---
layout: default
permalink: /blog/
title: Blog
nav: true
nav_order: 1
---

<div class="post">
  {% include blog_header.liquid %}

  {% assign postlist = '' | split: '' %}
  {% for post in site.posts %}
    {% assign post_year = post.date | date: '%Y' | plus: 0 %}
    {% if post_year >= 2023 %}
      {% assign postlist = postlist | push: post %}
    {% endif %}
  {% endfor %}

  {% assign posts_by_year = postlist | group_by_exp: 'post', "post.date | date: '%Y'" %}
  <div class="blog-rows">
    {% for year in posts_by_year %}
      <h2 class="blog-year-heading">{{ year.name }}</h2>
      {% include latest_posts.liquid posts=year.items date_format='%m-%d' %}
    {% endfor %}
  </div>

  <p class="blog-archive-footer">
    Browse all {{ site.posts.size }} posts:
    <a href="{{ '/archive_by_year/' | relative_url }}">By Year</a>
    <span aria-hidden="true">&middot;</span>
    <a href="{{ '/archive_by_category/' | relative_url }}">By Category</a>
  </p>
</div>
