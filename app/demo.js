// Sample content for presentations. It never shows on the public (production) site.
export const demo = process.env.VERCEL_ENV !== "production";
export const sampleNews = [
  { date: "Sample", title: "Holiday opening hours", text: "Example announcement about holiday hours." },
  { date: "Sample", title: "Network notice", text: "Example notice about a bank network being down." },
];
export const sampleReviews = [
  { name: "Sample customer A", text: "Example: quick service and friendly staff." },
  { name: "Sample customer B", text: "Example: booking ahead saved me a second trip." },
];
