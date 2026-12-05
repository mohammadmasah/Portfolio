---
title: À propos
layout: default
home_design: true
searchable: true
about_design: true
description: Découvrez Mohammad Masah, étudiant en développement full-stack à Epitech Paris, issu du droit, de la défense des droits humains et de la coordination de projets, avec un intérêt pour le backend et l’IA.

fr_url: /about.html
en_url: /en/about.html
lang: fr
locale: fr_FR
permalink: /about.html
---
{% include locale.html %}
<div class="portfolio-home about-page">
  <section class="about-hero hp-shell" aria-labelledby="about-title">
    <div class="about-introduction">
      <p class="hp-eyebrow">À PROPOS</p>
      <h1 id="about-title">Mohammad Masah</h1>
      <p class="about-opportunity"><strong>Alternance recherchée</strong> <span>Développement web / Automatisation IA</span></p>
      <p class="about-lead">Je suis en deuxième année de développement web full-stack à Epitech Paris. Je travaille sur des applications web, des API et des outils d’automatisation. Avec <a class="about-inline-link" href="{{ '/project-11/' | prepend: locale_prefix | relative_url }}">TrackIt</a>, j’ai développé une application pour suivre les candidatures et préparer les entretiens avec un assistant IA.</p>
      <p class="about-summary">Avant de me tourner vers le développement, j’ai étudié le droit et les sciences politiques, puis travaillé dans la coordination de projets humanitaires à Kaboul. <a class="about-inline-link" href="{{ '/parcours.html' | prepend: locale_prefix | relative_url }}">En savoir plus sur mon parcours</a>.</p>
      <div class="hp-actions"><a class="hp-button" href="{{ '/contact.html' | prepend: locale_prefix | relative_url }}">Échanger sur une alternance <span aria-hidden="true">↗</span></a><a class="hp-button hp-button-secondary" href="{{ '/assets/docs/MASAH_Mohammad Haroon_CV.pdf' | relative_url }}">Voir mon CV <span aria-hidden="true">↓</span></a></div>
    </div>
    <aside class="about-profile" aria-label="Mon profil en bref">
      <div class="hp-window-bar"><span class="hp-window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>LA PERSONNE DERRIÈRE LE CODE</span><span aria-hidden="true">&lt;/&gt;</span></div>
      <div class="about-portrait"><img src="{{ '/assets/images/MASAH.jpg' | relative_url }}" alt="Portrait de Mohammad Masah" fetchpriority="high"></div>
      <div class="about-profile-body"><p class="about-profile-name">Mohammad Masah</p><p class="about-profile-role">Apprendre. Créer. Progresser.</p><dl class="about-facts"><div><dt>Localisation</dt><dd>Paris, France</dd></div><div><dt>Formation</dt><dd>Epitech Paris</dd></div><div><dt>Langues</dt><dd>Français, anglais, persan</dd></div></dl></div>
    </aside>
  </section>

  <section class="about-connect hp-shell" aria-labelledby="about-connect-title"><div><p class="hp-eyebrow">LA PROCHAINE ÉTAPE</p><h2 id="about-connect-title">Créons et apprenons ensemble.</h2><p>Je serais ravi d’échanger sur votre projet, votre équipe ou une opportunité d’alternance.</p></div><div class="about-connect-actions"><a class="hp-button" href="{{ '/contact.html' | prepend: locale_prefix | relative_url }}">Discutons ensemble <span aria-hidden="true">↗</span></a><a class="hp-text-link" href="{{ '/categories.html#see-more' | prepend: locale_prefix | relative_url }}">Voir tous les projets <span aria-hidden="true">↗</span></a></div></section>
  <footer class="hp-footer hp-shell"><span>© {{ site.time | date: '%Y' }} Mohammad Masah</span><div><a href="https://github.com/mohammadmasah">GitHub ↗</a><a href="https://www.linkedin.com/in/mohammad-masah">LinkedIn ↗</a><a href="{{ '/assets/docs/MASAH_Mohammad Haroon_CV.pdf' | relative_url }}">CV ↗</a></div></footer>
</div>
