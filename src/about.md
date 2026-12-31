---
layout: layouts/base.njk
title: About me
ogKicker: About me
ogTitle: "Hi, I’m Daniel. Software engineer and agile practitioner in Munich."
description: Born in Sarajevo, based in Munich. Software engineer, agile practitioner and member of the allwerker cooperative.
permalink: /about/
---
<div class="wrap about">
<header class="about-header">
  <picture>
    <source srcset="/assets/img/daniel.webp" type="image/webp">
    <img src="/assets/img/daniel.jpg" alt="Portrait of Daniel Bartl" width="720" height="900">
  </picture>
  <div>
    <p class="eyebrow"><span class="dot" aria-hidden="true"></span> About me</p>
    <h1>Hi, I’m Daniel.</h1>
    <p class="lede">Software engineer and agile practitioner. Born in Sarajevo, at home in Munich.</p>
    <div class="actions">
      <a class="button primary" href="mailto:{{ site.email }}">Email me</a>
      <a class="button" href="{{ site.linkedin }}" rel="me">LinkedIn</a>
      <a class="button" href="{{ site.github }}" rel="me">GitHub</a>
    </div>
  </div>
</header>

<div class="prose">

I was born in Sarajevo in 1975 in a kingdom far, far away. Actually, in a country that does not exist anymore. Growing up during the last decade of socialist Yugoslavia was what I would call a happy childhood today. Considering what followed in the Balkans in the last decade of the previous century, it was a rather pleasant and liberal environment filled with sports, rock music, and friendship without nationalism and ethnic and religious hatred. I am describing here my own perspective and personal experience of the time, not trying to give any objective historical qualifications of that era.

Today, Sarajevo is the capital of Bosnia and Herzegovina, a small heart-shaped country in the middle of Europe's continent that is still trying to heal its wounds caused by a genocidal, bloodthirsty aggression on its territory, multi-ethnic and multi-religious society, and genuinely friendly and funny people.

Seeking refuge during the war years, I was fortunate enough to spend two years on the Croatian coast and finish high school, thanks to the support of my family there. Later, I was even more fortunate to continue my studies at the Ludwig-Maximilian-University in Munich, where I graduated in business and computer science in the early 2000s. I have stayed in Munich and enjoyed living in this fantastic city and cozy Bavarian culture ever since.

In 2004, I started a technology consulting company, mainly focusing on building digital products with the Java ecosystem, especially the Spring framework, and many other great open-source libraries and frameworks we used over the years. Over time, the company grew to more than 100 employees. We organized it in self-organizing teams, which we called cells, without any middle management. In our labs, people worked together on topics they were curious about beyond daily business, and we invested heavily in training so everyone could grow a T-shaped skill profile. I left it at the end of 2021 after its acquisition had been finalized. After relaxing and taking a longer break from being managing director of my own company for almost two decades, I dedicated my time to exploring software product development and agility again, the topics that I am still most passionate about.

Since the beginning of 2024, I have been working as an independent agile practitioner and software engineer again and as a proud member of the [allwerker cooperative]({{ site.allwerker }}), which is quite an interesting joint effort of a few of my friends and former colleagues.

At allwerker, I lead [fullstack4j]({{ site.fullstack4j }}), an open-source Java stack for business applications. The idea goes back to my note on [going full-stack](/fullstack/). If the same two or three people can take a feature all the way from the button to the database, they can try it out with users sooner. My colleagues and I [help companies set up, staff and coach these teams]({{ site.fullstack4j }}/work-with-us.html). We work in cycles inspired by Shape Up.

I am also building two products of my own. The first is [Tacheles]({{ tacheles.en.url }}). It shows product teams which features their customers actually use, so they can decide what to keep, fix or cut. I am responsible for all of it, from what it should do to the design, the code, running it and the price. You can [try the demo]({{ tacheles.demoUrl }}).

The second is [stechak]({{ stechak.url }}). It keeps the files of a business application, such as invoices, contracts and photos, on the company’s own servers. Its library for Java and Spring Boot is [open source]({{ stechak.libraryUrl }}).

I am currently looking for the first pilot customers for both.

Since 2010, I have also been organizing the [Lightweight Java User Group]({{ site.ljug }}) in Munich.

With [fullstack4j start]({{ projects[2].url }}), my fork of [Spring Initializr](https://start.spring.io), you can generate a project with the [fullstack4j Spring Boot Starter]({{ projects[5].url }}). It brings Apache Wicket 11 and Spring Modulith together on Spring Boot 4.2 and Java 25 or later. You choose MongoDB or PostgreSQL with JPA. For the UI, you can add [Wicket Oat]({{ projects[0].url }}), based on the [Oat](https://oat.ink/) CSS library, or [Shadwick]({{ projects[7].url }}), inspired by [shadcn/ui](https://ui.shadcn.com).

Each business capability, such as ordering or billing, has its own Spring Modulith module with its pages, rules, data and events. The [fullstack4j skill]({{ projects[8].url }}) helps a coding agent sketch the screens with sample data, write the spec with you and turn each requirement into a test. You can also use it to move an existing Spring MVC application over one component at a time.

You can also use the Wicket tools on their own. The [Wicket Spring Boot Starter]({{ projects[1].url }}) gets Wicket 11 running on Spring Boot 4 with one dependency. For page tests, [wicket-testkit]({{ projects[6].url }}) finds components by type, label or table row, so you can rearrange a page without rewriting paths in your tests.

For batch jobs that write to MongoDB, [diffsert]({{ projects[4].url }}) writes documents so that only the fields that really changed reach the oplog and change streams, and [ditto]({{ projects[3].url }}) compares two collections afterwards and tells you whether the run produced data you can use.

I also write lyrics for [071 Band]({{ site.band }}), named after Sarajevo's telephone area code. The songs are in Bosnian and remember the people, the city and the world I grew up with. The lyrics are all mine; the music is AI-generated. You can find more about the band on its page.

You can reach me at [{{ site.email }}](mailto:{{ site.email }}), on [LinkedIn]({{ site.linkedin }}) and on [X]({{ site.x }}). My open-source work is on [GitHub]({{ site.github }}).

Have a good one!

</div>
</div>
