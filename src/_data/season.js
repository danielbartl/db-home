// Seasonal looks for the home page, decided at build time.
// Winter runs from 1 December to 6 January (Epiphany, a holiday in Bavaria); the deploy
// workflow rebuilds the site on 1 December and 7 January so it comes and goes by itself.
// SEASON=winter or SEASON=off overrides the date, e.g. `SEASON=winter npm start`.
const now = new Date();
const month = now.getUTCMonth() + 1;
const day = now.getUTCDate();
const override = process.env.SEASON;

export default {
  winter: override ? override === "winter" : month === 12 || (month === 1 && day <= 6),
  // the year the holidays lead into
  newYear: month === 12 ? now.getUTCFullYear() + 1 : now.getUTCFullYear(),
};
