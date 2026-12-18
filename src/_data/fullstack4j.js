// Text for the fullstack4j offering, shown on the home page (English) and on the
// "Work with me" pages (English and German). Both render src/_includes/fullstack4j.njk.
export default {
  // Sticky notes under the pitch; "method" ones are green, the others blue
  stack: [
    { label: "Java 25+" },
    { label: "Spring Boot 4.2" },
    { label: "Apache Wicket 11" },
    { label: "Spring Modulith" },
    { label: "MongoDB or JPA" },
    { label: "Shape Up", method: true },
  ],

  // Labels on the slice board, English on every page. The home page shows the winter
  // board from 1 December to 6 January (see src/_data/season.js).
  board: {
    screen: "Open orders",
    button: "Ship",
    command: "ShipOrder",
    event: "OrderShipped",
    nextScreen: "Billing",
    view: "OrdersToBill",
  },
  winterBoard: {
    screen: "Wish lists",
    button: "Deliver",
    command: "DeliverGift",
    event: "GiftDelivered",
    nextScreen: "Thank-you notes",
    view: "GiftsToThank",
  },

  en: {
    heading: "fullstack4j",
    kicker: "With the allwerker cooperative",
    title: "Whole features with a team of three.",
    text:
      "fullstack4j is an open-source Java stack for business applications. One person can own a whole business component, from the database to the button. You try the screens with sample data and agree on a spec. A coding agent writes the tests and code, and the build flags any requirement without a test. My colleagues at allwerker and I set up, staff and coach teams working in Shape Up cycles.",
    visit: "Work with allwerker",
    why: "Why full-stack? Read the note",
    sliceCaption: "When an order ships, the OrderShipped event tells Billing it’s ready to invoice.",
    sliceAlt: "On the Open orders screen, Ship sends the ShipOrder command. The ordering component publishes OrderShipped. The billing component uses that event to update OrdersToBill on the Billing screen.",
    winterSliceCaption: "GiftDelivered puts a thank-you note on the to-do list.",
    winterSliceAlt: "On the Wish lists screen, Deliver sends the DeliverGift command. The delivery component publishes GiftDelivered. The thank-you component uses that event to update GiftsToThank on the Thank-you notes screen.",
    stepsLabel: "How an engagement runs",
    steps: [
      {
        meta: "1–2 days",
        title: "Fit check",
        text: "In a workshop we use Event Modeling to map out your business components, shape the first pitch and draft a spec for the first component. Then we give you an honest go or no-go.",
      },
      {
        meta: "Up to 6 weeks",
        title: "First cycle",
        text: "We set up the repository, architecture tests, CI and hosting. Together with your team, we take the first project from spec to production within the agreed time.",
      },
      {
        meta: "Ongoing",
        title: "Run & coach",
        text: "As pairing and mob partners, or as the team itself: shaping, betting, building, cool-down. You decide how far we step back.",
      },
    ],
  },

  de: {
    heading: "fullstack4j",
    kicker: "Mit der Genossenschaft allwerker",
    title: "Ganze Features mit einem Team aus drei Leuten.",
    text:
      "fullstack4j ist ein quelloffener Java-Stack für Geschäftsanwendungen. Eine Person kann eine ganze fachliche Komponente verantworten, von der Datenbank bis zum Button. Sie probieren die Seiten mit Beispieldaten aus und legen die Anforderungen fest. Ein KI-Agent schreibt die Tests und den Code. Fehlt zu einer Anforderung ein Test, schlägt der Build fehl. Bei allwerker stellen wir solche Teams zusammen und begleiten sie in Zyklen nach dem Vorbild von Shape Up.",
    visit: "Mit allwerker arbeiten (engl.)",
    why: "Die Idee dahinter (engl.)",
    sliceCaption: "Sobald die Bestellung verschickt ist, reagiert die Abrechnung auf OrderShipped.",
    sliceAlt: "Auf der Seite Open orders löst der Button Ship das Kommando ShipOrder aus. Die Bestellkomponente veröffentlicht das Ereignis OrderShipped. Daraufhin aktualisiert die Abrechnung die Ansicht OrdersToBill auf der Seite Billing.",
    stepsLabel: "So läuft eine Zusammenarbeit ab",
    steps: [
      {
        meta: "1–2 Tage",
        title: "Fit-Check",
        text: "Im Workshop ermitteln wir mit Event Modeling die fachlichen Komponenten, erarbeiten den ersten Pitch und skizzieren die Anforderungen an die erste Komponente. Dann geben wir Ihnen eine ehrliche Empfehlung.",
      },
      {
        meta: "Bis zu 6 Wochen",
        title: "Erster Zyklus",
        text: "Wir richten Repository, Architekturtests, CI und Hosting ein. Gemeinsam mit Ihrem Team bringen wir das erste Projekt im vereinbarten Zeitrahmen von der Spezifikation bis in die Produktion.",
      },
      {
        meta: "Laufend",
        title: "Begleiten & coachen",
        text: "Als Pairing- und Mob-Partner oder als Team selbst: Shaping, Betting, Bauen, Cool-down. Sie entscheiden, wie weit wir uns zurückziehen.",
      },
    ],
  },
};
