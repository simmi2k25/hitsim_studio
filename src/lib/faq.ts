export interface FaqItem {
  q: string;
  a: string;
}

export const faqGroups: { title: string; items: FaqItem[] }[] = [
  {
    title: "Getting started",
    items: [
      {
        q: "Do I need an account to look at designs?",
        a: "No. You can browse every design and preview it as an invitation, a mobile website and a desktop website without signing up. You only need a free account when you want to start personalising and saving your own invitation.",
      },
      {
        q: "How long does it take to create an invitation?",
        a: "Most couples finish a first version in under 30 minutes: choose a design, add your names, families and events, and preview it. You can keep refining it until the wedding.",
      },
      {
        q: "Can I add all our functions — haldi, mehendi, sangeet, wedding and reception?",
        a: "Yes. Add as many events as you need, each with its own date, time, venue, map link and dress code. Guests can RSVP separately for each function.",
      },
    ],
  },
  {
    title: "Guests & RSVP",
    items: [
      {
        q: "Do guests need to download an app or sign up?",
        a: "No. Guests simply open your link on any phone or computer and can reply without creating an account.",
      },
      {
        q: "Can I invite some guests only to certain functions?",
        a: "Yes. With guest management you choose which events each guest is invited to, and send them a personal link that shows only those events.",
      },
      {
        q: "Is my guest list private?",
        a: "Yes. Guest names, phone numbers and emails are only visible to you. They are never shown on your public invitation.",
      },
    ],
  },
  {
    title: "Payments & publishing",
    items: [
      {
        q: "When do I pay?",
        a: "Designing and previewing is free. You choose a one-time package only when you're ready to publish and share your invitation. There are no subscriptions.",
      },
      {
        q: "Which payment methods do you accept?",
        a: "Payments are processed securely by Razorpay, which supports UPI, cards, net banking and popular wallets in India.",
      },
      {
        q: "Can I edit my invitation after publishing?",
        a: "Yes. Changes you publish appear on the same link, so guests always see the latest details. You can also unpublish at any time.",
      },
    ],
  },
];
