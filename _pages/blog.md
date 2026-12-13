---
layout: default
permalink: /blog/
title: Blog
nav: true
nav_order: 1
pagination:
  enabled: true
  collection: posts
  permalink: /page/:num/
  per_page: 15
  sort_field: date
  sort_reverse: true
  trail:
    before: 1 # The number of links before the current page
    after: 3 # The number of links after the current page
---

<div class="post">
  {% if paginator.page == 1 %}
    {% include blog_header.liquid %}
  {% endif %}

  {% if page.pagination.enabled %}
    {% assign postlist = paginator.posts %}
  {% else %}
    {% assign postlist = site.posts %}
  {% endif %}

  {% assign posts_by_year = postlist | group_by_exp: 'post', "post.date | date: '%Y'" %}
  <div class="blog-rows">
    {% for year in posts_by_year %}
      <h2 class="blog-year-heading">{{ year.name }}</h2>
      {% include latest_posts.liquid posts=year.items date_format='%m-%d' %}
    {% endfor %}
  </div>

  {% if page.pagination.enabled %}
    {% include pagination.liquid %}
  {% endif %}
</div>
