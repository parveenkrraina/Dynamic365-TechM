---
---
{% capture course %}{% include_relative README.md %}{% endcapture %}
{{ course | replace: '.md)', '.html)' | replace: '.md#', '.html#' }}
