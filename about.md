---
layout: page
titles:
  # @start locale config
  en      : &EN       About
  en-GB   : *EN
  en-US   : *EN
  en-CA   : *EN
  en-AU   : *EN
  # @end locale config
key: page-about
lang: en
---
<div class="about-intro">
  <span class="intro-mobile-name" aria-hidden="true">Michał Mazur</span>
  <div>
    <p class="about-lead">I’m Michał Mazur, a technology generalist with over a decade of software engineering experience.</p>
    <p>I’ve held engineering roles at Cisco and IQVIA and led technical delivery for Procter &amp; Gamble through Lingaro. My focus is Java backends and cloud platforms.</p>
    <p>I combine engineering experience with a business perspective and cognitive coaching skills. I look at the purpose behind a technical request and question whether the proposed solution addresses it.</p>
  </div>
  <img class="about-portrait" src="{{ '/assets/images/michal-mazur-profile.jpg' | relative_url }}" alt="Michał Mazur" width="480" height="640" fetchpriority="high">
</div>

<h2 id="engineering-work"><span id="what-i-do-well">Engineering work</span></h2>

For a customer data platform, I built a shared Spring Boot and Helm template so teams could start new services with logging and deployment settings in place. On a reporting platform, I replaced manual file handling with an export that runs in the background, resumes interrupted uploads and notifies users when their files are ready.

At Cisco, I worked on backend integrations and built tools to automate parts of release security review while keeping approval with people. I helped other engineers adopt the workflows and understand the decisions behind them.

### Technologies I use

- **Backend and APIs:** Java and the JVM, Spring Boot, Dropwizard, REST and gRPC.
- **Other languages:** Kotlin, Python and TypeScript.
- **Infrastructure:** Kubernetes and Helm, with experience on AWS, Google Cloud and Azure.

## How I approach problems

I start by understanding what needs to change and how the problem relates to the wider system. I examine assumptions and compare options against business needs and technical constraints.

On one project, I drafted a design for handling a shared API rate limit across services. After a higher limit was secured from the provider, the team no longer needed to build it.

<h2 id="working-with-me"><span id="cognitive-coaching">Working with me</span></h2>

I offer one-to-one developer mentoring and technical consulting. In mentoring, I use practice and feedback to help develop skills, adapting the pace to the person’s experience. In consulting, I help clarify a specific problem and compare possible approaches, including what a team can implement and maintain.

I’m also a certified cognitive coach. I use questions to examine goals and assumptions before choosing a next step. In technical work, this helps me explore the reasoning behind a request before recommending an approach.

I organize Junto, speak at software conferences and facilitate Architecture Kata workshops. On CyberShu, I write about software design and what I learn from building systems with others.

See the [consultations page]({{ '/consultations.html' | relative_url }}) for example learning paths and a free 30-minute introductory conversation.

<h2 id="elsewhere"><span id="you-can-find-me-on">Elsewhere</span></h2>

- [Geekowojażer](https://www.geekowojazer.pl/), my personal blog in Polish
- [LinkedIn](https://www.linkedin.com/in/michmzr/)
- [X / Twitter](https://twitter.com/MichalMzr)
- [GitHub](https://github.com/michmzr/)

The opinions expressed herein are my own personal opinions and do not represent my employer’s view in any way.
