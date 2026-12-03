---
layout: post
title: "PiePHP"
image: "/assets/images/piephp-architecture.svg"
description: "A PHP MVC framework built as a team, with a custom router, ORM and template engine. Its My Cinema application supports browsing and managing films, genres, profiles and viewing history."
author: mohammad masah
overview_title: "My role and contributions"
tags: [PHP, MySQL, Backend, MVC, ORM]
categories: [See more]
slug: project-12
date: 2026-12-03
fr_url: /project-12/
en_url: /en/project-12/
lang: en
locale: en_GB
---
<div class="project-overview" lang="en">
  <p class="project-lead"><strong>My role: PHP developer in a two-person project, focusing on the framework infrastructure and My Cinema features.</strong></p>
  <ul>
    <li>Developed the MVC infrastructure, routing and class autoloading.</li>
    <li>Implemented registration, input validation and user data management.</li>
    <li>Developed the <strong>Entity</strong> class and the custom <strong>TemplateEngine</strong>.</li>
    <li>Designed the database structure and relationships for <strong>My Cinema</strong>.</li>
    <li>Developed genre management, the film catalogue and detail pages, and users’ viewing history.</li>
  </ul>

  <h2>The project: a custom PHP framework powering My Cinema</h2>
  <p class="project-lead"><strong>PiePHP</strong> is a team project: building the foundations of a PHP framework and using them in <strong>My Cinema</strong>, a film management application. The focus is backend architecture, data persistence and separation of responsibilities.</p>

  <h2>A custom MVC framework, layer by layer</h2>
  <ul>
    <li><strong>Routing and autoloading:</strong> an entry point and custom router dispatch requests to controllers.</li>
    <li><strong>Controllers:</strong> request handling, validation and access checks before working with data.</li>
    <li><strong>Models, entities and ORM:</strong> a dedicated persistence and relationship layer connected to MySQL through PDO.</li>
    <li><strong>Views and template engine:</strong> rendering pages, forms and navigation from data prepared by controllers.</li>
  </ul>

  <h2>My Cinema: practical application features</h2>
  <ul>
    <li><strong>Public catalogue:</strong> browse films and open their detailed pages.</li>
    <li><strong>User accounts:</strong> register, sign in and manage a personal profile.</li>
    <li><strong>Management after sign-in:</strong> manage films and genres within the application.</li>
    <li><strong>Personal viewing history:</strong> mark a film as watched or remove it from personal history without deleting it from the catalogue.</li>
  </ul>

  <h2>Technical organisation and teamwork</h2>
  <p>The code separates framework classes, controllers, models, views and public assets. A SQL schema and demonstration data are accompanied by architecture and validation documentation. Project tracking and contribution guidelines support the team’s work.</p>
  <p>The local environment uses <strong>PHP 8.5, MySQL and the PDO MySQL and mbstring extensions</strong>, with Argon2id support. The application runs with PHP’s development server, without a Composer or npm installation.</p>
  <p>The illustration presents the framework layers. The repository provides the code and instructions for running My Cinema.</p>
</div>
