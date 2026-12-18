---
title: "Interface first with fullstack4j 0.8.0"
date: 2026-12-18
permalink: /whats-new-in-fullstack4j-0-8-0/
description: "What 39 green tests can't tell me about booking a meeting room, and how I’d use Basecamp’s Interface First approach with fullstack4j 0.8.0."
---

In [my last note on fullstack4j](/whats-new-in-fullstack4j/) I wrote about asking a coding agent to build a small application for booking meeting rooms. It came back with 26 requirements and 39 green tests.

I left out a question. How long would it take me to find a room for six people, today at two, for half an hour?

I could have 39 green tests and still have to open the calendar of every single meeting room to find out.

That's why the change I find most interesting in [fullstack4j 0.8.0](https://github.com/danielbartl/fullstack4j-spring-boot-starter/releases/tag/v0.8.0) is what you can do *before* you ask the agent to write the spec.

**Interface first.** In [Interface First](https://basecamp.com/gettingreal/09.1-interface-first), the first chapter on interface design in Basecamp's *Getting Real*, the authors suggest designing the screens before you start programming. A pencil and a piece of paper will do for a start.

I'd draw two versions of the booking page. On one I'd pick a room and see when it's free. On the other I'd enter the time and the number of people and see which rooms are free. I can imagine agreeing to a requirement along the lines of "The user shall be able to check the availability of meeting rooms" and happily building either of the two.

Imagine you've just spent ten minutes finding a slot in six colleagues' calendars. Which of the two pages would you like to see now?

That's what I like about starting with the interface. In the time it took me to draw two rectangles and a few lines, we've discovered that the one thing I can be flexible about is the room.

**What would I sketch first?** The chapter on [Epicenter Design](https://basecamp.com/gettingreal/09.2-epicenter-design) suggests starting with the part of the page you couldn't do without. For the second version I'd start with a single search result.

> Isar · 2nd floor · 8 seats · Free until 3 pm
>
> **Book Isar from 2 to 2:30 pm**

Do I need to know that the room is free until three? Well, how often does a half-hour meeting last half an hour?

Even the wording of that button is worth discussing. Does clicking it reserve the room straight away, or do I still get to review the booking? If there's another step, I'd call it "Review booking". I like the title of the chapter on this subject, [Copywriting is Interface Design](https://basecamp.com/gettingreal/09.7-copywriting-is-interface-design).

**And if there isn't a room?** In a demo, Isar is usually free. The [Three State Solution](https://basecamp.com/gettingreal/09.3-three-state-solution) is a useful reminder to try the same page with data, without it and when something goes wrong.

Imagine opening the application for the first time and reading "No rooms found". Has anybody entered the rooms yet? Or have my colleagues booked all of them?

[The Blank Slate](https://basecamp.com/gettingreal/09.4-the-blank-slate) deserves a little more thought. If I'm setting up the office, give me a way to add the first room right there. If I'm looking for a room in an office that's fully booked, show me the next available time. If the time is fixed, let me try the building next door.

And if somebody gets to Isar a second before I do? Keep my time and number of people, tell me what happened and show me the rooms that are still free. That's the bit of [Get Defensive](https://basecamp.com/gettingreal/09.5-get-defensive) I'd want to try out with a user.

I'd keep the calendar, by the way. Standing outside Isar with a colleague, I'd quite like to know when we can go in. Now the room is fixed and we're flexible about the time. That's a nice example of [Context Over Consistency](https://basecamp.com/gettingreal/09.6-context-over-consistency).

And if I'm responsible for the office, why shouldn't I be able to correct the number of seats on the very page where I spotted the mistake? That's the idea behind [One Interface](https://basecamp.com/gettingreal/09.8-one-interface).

**How does that work with fullstack4j?** You can now [install the fullstack4j skill]({{ projects[8].url }}#install) as a Claude Code plugin. Two more skills in the same marketplace, `/system-brief` and `/capability-brief`, interview you about the application and one of its capabilities. With a brief for booking, I'd start here.

```text
/fullstack4j sketch booking
```

Here's where fullstack4j takes a small liberty with the advice in *Getting Real*. We do write some Java. The sketch consists of real Apache Wicket pages in [Shadwick's hand-drawn skin]({{ projects[7].url }}), with the data kept in memory. The skill asks about the main screen, its empty state and possible errors.

We use [Datafaker](https://www.datafaker.net/) to generate sample data for the sketches, such as the names of the colleagues who've booked a room. In the browser you can switch between a colleague and the office manager using the toolbar. Start the application with `fullstack4j.sample-data=empty` to see what the first user sees.

I'd stop here for a while and let a few colleagues try it. If we decide to drop the calendar from the booking form, we can still use it on the page for Isar. We haven't had to agree on a database schema or write a single query.

Once we've agreed on how it should work, I'd go on with the two commands from my October note.

```text
/fullstack4j new booking
/fullstack4j apply booking
```

Now we have something quite specific to put in the spec. If the room becomes unavailable while I'm booking it, keep my search criteria and refresh the results. The agent writes a test for that requirement and then the code. We keep the Wicket pages we tried out together.

**What else has changed since October?**

Each business capability now has its own Spring Modulith module following Adam Bien's [Boundary-Control-Entity pattern](https://airails.dev). Each component mounts its own pages. Its spec lives in `package-info.java` as Markdown Javadoc. The build checks the component boundaries and fails if a requirement has no corresponding test.

`/fullstack4j doc` or `./mvnw verify -Dfullstack4j.docs` turns the briefs, specs, test results and Spring Modulith's view of the application into a little website. An optional Playwright tour adds screenshots for each role. Open `target/fullstack4j-docs/gaps.html` to see which questions are still open, which screens are only sketches and which requirements have no passing test.

The [fullstack4j Spring Boot Starter]({{ projects[5].url }}) brings Wicket 11.1 and Spring Modulith 2.2 together on Spring Boot 4.2 and Java 25 or later. A Maven BOM keeps the versions in sync. On [fullstack4j start]({{ projects[2].url }}), choose MongoDB or JPA with PostgreSQL. The generated project includes architecture tests, checks for the links between specs and tests, and a database for your tests via Testcontainers.

Both UI libraries are optional. [Wicket Oat]({{ projects[0].url }}) 0.8.0 lets you choose the skin, colour theme and light or dark mode independently. [Shadwick]({{ projects[7].url }}) 0.4.0 brings the look of shadcn/ui to Wicket in nine skins. If you're [upgrading from 0.7](https://github.com/danielbartl/fullstack4j-spring-boot-starter#moving-from-07), add MongoDB and Wicket Oat explicitly to keep them.

The [Wicket Spring Boot Starter]({{ projects[1].url }}) 0.4.0 now runs Wicket 11 and integrates with Spring Security. [wicket-testkit]({{ projects[6].url }}) 0.5.0 can check the text a user sees, assert the response status and attach files to forms. The fullstack4j test starter includes it.

For an existing Spring MVC application, the skill can help you move one capability at a time, running the new tests against the old code first.

I've put the [workflow and code examples]({{ site.fullstack4j }}/#workflow) on fullstack4j.dev.

As for those 39 green tests, I'd still like to have them. I'd also like to hand somebody a laptop, ask them to book a room for six at two and see how long I can keep quiet.

If you'd like to try this with your team, [let's talk](mailto:{{ site.email }}?subject=fullstack4j).
