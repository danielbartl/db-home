// Grouped on the home page by `group`; the About page links to them by position, so keep the order.
export default [
  {
    name: "Wicket Oat",
    group: "wicket",
    kicker: "Apache Wicket × Oat",
    url: "https://wicket-oat.dev",
    description:
      "A modern, themeable component library for Apache Wicket. Built on the Oat CSS library, it wraps its semantic HTML, CSS and JS in idiomatic Wicket components and behaviors.",
  },
  {
    name: "Wicket Spring Boot Starter",
    group: "wicket",
    kicker: "Apache Wicket × Spring Boot",
    url: "https://danielbartl.github.io/wicket-spring-boot-starter/",
    description:
      "Run Apache Wicket 11 on Spring Boot 4 with one dependency. The starter registers the Wicket filter and wires up @SpringBean injection. Its test starter lets you run page tests without a servlet container.",
  },
  {
    name: "fullstack4j start",
    group: "fullstack4j",
    kicker: "start.fullstack4j.dev",
    url: "https://start.fullstack4j.dev",
    description:
      "A fork of Spring Initializr for Wicket and fullstack4j. Choose MongoDB or PostgreSQL with JPA. Add Wicket Oat or Shadwick if you like. The generated project includes a start page, page tests and architecture checks.",
  },
  {
    name: "ditto",
    group: "mongodb",
    kicker: "MongoDB × Spring Boot",
    url: "https://danielbartl.github.io/ditto/",
    description:
      "A generic MongoDB collection comparator. After a batch job replaces your data, it compares the new collection with a backup and gives a GREEN, YELLOW or RED verdict on whether the result looks usable.",
  },
  {
    name: "diffsert",
    group: "mongodb",
    kicker: "MongoDB × Spring Data",
    url: "https://danielbartl.github.io/diffsert/",
    description:
      "Change-aware upserts for MongoDB and Spring Data. It writes every document but records only the fields that changed, so change streams and Debezium see small updates, and unchanged documents produce no event at all.",
  },
  {
    name: "fullstack4j Spring Boot Starter",
    group: "fullstack4j",
    kicker: "fullstack4j 0.8.0",
    url: "https://danielbartl.github.io/fullstack4j-spring-boot-starter/",
    description:
      "Apache Wicket 11 and Spring Modulith on Spring Boot 4.2 and Java 25 or later. The BOM pins compatible versions of the add-ons. The test starter checks that each business component keeps its internals private.",
  },
  {
    name: "wicket-testkit",
    group: "wicket",
    kicker: "Apache Wicket × WicketTester",
    url: "https://danielbartl.github.io/wicket-testkit/",
    description:
      "Readable, refactoring-proof Wicket tests. It finds components by type, wicket:id, model object or the row they sit in instead of string paths like \"orders:1:customer\", and acts and asserts on them through your own WicketTester.",
  },
  {
    name: "Shadwick",
    group: "wicket",
    kicker: "Apache Wicket × shadcn/ui",
    url: "https://shadwick.dev",
    description:
      "Good-looking UI, pure Wicket. Server-rendered components for Apache Wicket 11 inspired by shadcn/ui, with nine skins in light and dark, Lucide icons and nine languages. The CSS ships in the jar, so there is no Node or frontend build.",
  },
  {
    name: "fullstack4j skill",
    group: "fullstack4j",
    kicker: "AI coding agents",
    url: "https://github.com/danielbartl/fullstack4j-skill",
    description:
      "Guides your coding agent from clickable sketches through the spec, tests and code. It can also generate a system document from briefs, specs, test results and screenshots, so you can see what’s still missing.",
  },
];
