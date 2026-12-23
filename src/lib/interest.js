// Vercel's custom events need a paid plan, so these go to our own daily counters.
export function countInterest(event, slug = "general") {
  navigator.sendBeacon("/api/interest", JSON.stringify({ event, slug }));
}
