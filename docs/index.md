---
title: UA / UUDE Build Log
layout: default
---

This is the development log for the Unified Architecture and its Learn–Play–Do development environment. Each entry records what we tried, what the evidence showed, where a human stepped in, and what we’ll test next.

## Entries

{% for entry in site.posts %}
- [{{ entry.title }}]({{ entry.url | relative_url }}) · {{ entry.date | date: "%-d %B %Y" }}
{% else %}
No entries published yet.
{% endfor %}
