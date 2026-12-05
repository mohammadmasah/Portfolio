---
title: About
layout: default
home_design: true
searchable: true
about_design: true
description: Meet Mohammad Masah, a full-stack development student at Epitech Paris with a background in law, human rights and project coordination, focused on backend development and AI.

fr_url: /about.html
en_url: /en/about.html
lang: en
locale: en_GB
permalink: /en/about.html
---
{% include locale.html %}
<div class="portfolio-home about-page">
  <section class="about-hero hp-shell" aria-labelledby="about-title">
    <div class="about-introduction">
      <p class="hp-eyebrow">ABOUT ME</p>
      <h1 id="about-title">Mohammad Masah</h1>
      <p class="about-opportunity"><strong>Seeking work-study</strong> <span>Web development / AI automation</span></p>
      <p class="about-lead">I’m a second-year full-stack web development student at Epitech Paris. I work on web applications, APIs and automation tools. I built <a class="about-inline-link" href="{{ '/project-11/' | prepend: locale_prefix | relative_url }}">TrackIt</a> to help people track job applications and prepare for interviews with an AI assistant.</p>
      <p class="about-summary">Before moving into software development, I studied law and political science and worked in humanitarian project coordination in Kabul. <a class="about-inline-link" href="{{ '/parcours.html' | prepend: locale_prefix | relative_url }}">Learn more about my journey</a>.</p>
      <div class="hp-actions"><a class="hp-button" href="{{ '/contact.html' | prepend: locale_prefix | relative_url }}">Discuss a work-study opportunity <span aria-hidden="true">↗</span></a><a class="hp-button hp-button-secondary" href="{{ '/assets/docs/MASAH_Mohammad Haroon_CV.pdf' | relative_url }}">View résumé <span aria-hidden="true">↓</span></a></div>
    </div>
    <aside class="about-profile" aria-label="Profile at a glance">
      <div class="hp-window-bar"><span class="hp-window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>THE PERSON BEHIND THE CODE</span><span aria-hidden="true">&lt;/&gt;</span></div>
      <div class="about-portrait"><img src="{{ '/assets/images/MASAH.jpg' | relative_url }}" alt="Portrait of Mohammad Masah" fetchpriority="high"></div>
      <div class="about-profile-body"><p class="about-profile-name">Mohammad Masah</p><p class="about-profile-role">Learning. Building. Improving.</p><dl class="about-facts"><div><dt>Based in</dt><dd>Paris, France</dd></div><div><dt>Studying at</dt><dd>Epitech Paris</dd></div><div><dt>Languages</dt><dd>French, English, Persian</dd></div></dl></div>
    </aside>
  </section>

  <section class="about-connect hp-shell" aria-labelledby="about-connect-title"><div><p class="hp-eyebrow">THE NEXT CHAPTER</p><h2 id="about-connect-title">Let’s build and learn together.</h2><p>I’d love to discuss your project, your team or a work-study opportunity.</p></div><div class="about-connect-actions"><a class="hp-button" href="{{ '/contact.html' | prepend: locale_prefix | relative_url }}">Start a conversation <span aria-hidden="true">↗</span></a><a class="hp-text-link" href="{{ '/categories.html#see-more' | prepend: locale_prefix | relative_url }}">Browse all projects <span aria-hidden="true">↗</span></a></div></section>
  <footer class="hp-footer hp-shell"><span>© {{ site.time | date: '%Y' }} Mohammad Masah</span><div><a href="https://github.com/mohammadmasah">GitHub ↗</a><a href="https://www.linkedin.com/in/mohammad-masah">LinkedIn ↗</a><a href="{{ '/assets/docs/MASAH_Mohammad Haroon_CV.pdf' | relative_url }}">Résumé ↗</a></div></footer>
</div>
