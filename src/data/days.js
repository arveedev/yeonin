import { BTS_MEMBERS } from "./btsMembers";

export const DAY_TYPES = [
  "opening-scene",
  "letter-fragment",
  "memory-photo",
  "bts-game",
  "quiz",
  "buckwheat-bloom",
  "photocard-pull",
  "seashore-milestone",
  "final-countdown",
  "finale",
];

const pullDayMembers = () =>
  BTS_MEMBERS.map((member) => ({
    ...member,
    photoUrl: `/photos/bts/${member.id}.jpg`,
    caption: `[Add a caption for ${member.name} here.]`,
  }));

export const DAYS = [
  {
    date: "2026-08-16",
    type: "opening-scene",
    title: "Your Light is My Map of the Soul:",
    content: { message: "Like a melody that anchors the soul through the darkest nights, you are the harmony in my life's soundtrack. In a world full of noise, loving you feels like hearing the softest" },
  },
  {
    date: "2026-08-17",
    type: "letter-fragment",
    title: "letter fragment 1",
    content: { fragmentNumber: 1, text: "If my life before you was like the centuries-long, solitary wandering of the Goblin—waiting through endless gray mists, watching the seasons bleed together in quiet longing—then you were the sudden, breathtaking arrival that changed the weather of my soul." },
  },
  {
    date: "2026-08-18",
    type: "bts-game",
    title: "match the member",
    content: { clue: "[Add a clue or fact about a member here.]", correctMemberId: "jimin" },
  },
  {
    date: "2026-08-19",
    type: "memory-photo",
    title: "cherishing every moment",
    content: { photoUrl: "/photos/memories/day-2026-08-19.jpg", caption: "348" },
  },
  {
    date: "2026-08-20",
    type: "buckwheat-bloom",
    title: "buckwheat field",
    content: { quote: "[Add a quote to reveal after the bloom.]" },
  },
  {
    date: "2026-08-21",
    type: "letter-fragment",
    title: "letter fragment 2",
    content: { fragmentNumber: 2, text: "Like the poetry of Kim Shin and Ji Eun-tak, every moment I spend with you is dazzling. As the saying goes: Because the weather was good, because the weather was bad, and because the weather was good enough. Every day was beautiful. You are my first snow, the magic that summoned a warmth I never knew I was allowed to feel." },
  },
  {
    date: "2026-08-22",
    type: "quiz",
    title: "how well do you know us",
    content: {
      question: "[Add your quiz question here.]",
      options: ["[Option A]", "[Option B]", "[Option C]"],
      correctIndex: 0,
    },
  },
  {
    date: "2026-08-23",
    type: "photocard-pull",
    title: "photocard pull",
    content: { members: pullDayMembers() },
  },
  {
    date: "2026-08-24",
    type: "memory-photo",
    title: "Missing Date Nights",
    content: { photoUrl: "/photos/memories/day-2026-08-24.jpg", caption: "Cuello de Cocina Date Nights" },
  },
  {
    date: "2026-08-25",
    type: "letter-fragment",
    title: "letter fragment 3",
    content: { fragmentNumber: 3, text: "You are my Spring Day after a long, freezing winter—the gentle melody that thaws the frost and brings life back to a dormant world. Whenever the weight of the past tries to linger, I think of how BTS sings in Magic Shop, reminding us to take off our heavy gear and find the galaxy stored inside our hearts." },
  },
  {
    date: "2026-08-26",
    type: "seashore-milestone",
    title: "the seashore",
    content: { message: "[Add the first seashore milestone message.]" },
  },
  {
    date: "2026-08-27",
    type: "bts-game",
    title: "word scramble",
    content: { clue: "[Add a scrambled song title or fact here.]", correctMemberId: "v" },
  },
  {
    date: "2026-08-28",
    type: "letter-fragment",
    title: "letter fragment 4",
    content: { fragmentNumber: 4, text: "My Yeon-in, I want to gently ask you to leave your negativities and overthinking behind on this birthday. Let go of the heavy loops of doubt, the what-ifs, and the quiet anxieties that try to steal your peace." },
  },
  {
    date: "2026-08-29",
    type: "memory-photo",
    title: "Bruno",
    content: { photoUrl: "/photos/memories/day-2026-08-29.jpg", caption: "our First Baby" },
  },
  {
    date: "2026-08-30",
    type: "buckwheat-bloom",
    title: "buckwheat field",
    content: { quote: "[Add a second quote to reveal after the bloom.]" },
  },
  {
    date: "2026-08-31",
    type: "letter-fragment",
    title: "letter fragment 5",
    content: { fragmentNumber: 5, text: "Start living life trusting that God has a better plan always, orchestrating details we cannot yet see for our highest good. Choose positivity, not because life is always easy, but because your spirit is too bright to be dimmed by tomorrow's worries." },
  },
  {
    date: "2026-09-01",
    type: "photocard-pull",
    title: "photocard pull",
    content: { members: pullDayMembers() },
  },
  {
    date: "2026-09-02",
    type: "memory-photo",
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-09-02.jpg", caption: "[Add a one-line memory caption.]" },
  },
  {
    date: "2026-09-03",
    type: "letter-fragment",
    title: "letter fragment 6",
    content: { fragmentNumber: 6, text: "In a universe full of noise, you are the harmony of Mikrokosmos—my anchor, my Boy With Luv who turns the ordinary rhythm of days into something electric, joyful, and sacred. Whenever fear tries to creep in, remember that you are deeply cherished, fiercely protected, and infinitely loved, just as you are." },
  },
  {
    date: "2026-09-04",
    type: "quiz",
    title: "finish the line",
    content: {
      question: "[Add your fill-in-the-blank inside joke here.]",
      options: ["[Option A]", "[Option B]", "[Option C]"],
      correctIndex: 0,
    },
  },
  {
    date: "2026-09-05",
    type: "seashore-milestone",
    title: "the seashore",
    content: {
      message: "[Add the second seashore milestone message — more emotional as her birthday nears.]",
      fullBloomScene: true,
    },
  },
  {
    date: "2026-09-06",
    type: "bts-game",
    title: "decode the message",
    content: { clue: "[Add an emoji/lyric decode clue here.]", correctMemberId: "suga" },
  },
  {
    date: "2026-09-07",
    type: "letter-fragment",
    title: "letter fragment 7",
    content: { fragmentNumber: 7, text: "Thank you for calling me LOVE, and for being the absolute light of my life. May this year bring you a lighter heart, unshakeable faith, and the peace of knowing that whatever comes, we face it together." },
  },
  {
    date: "2026-09-08",
    type: "memory-photo",
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-09-08.jpg", caption: "[Add a one-line memory caption.]" },
  },
  {
    date: "2026-09-09",
    type: "buckwheat-bloom",
    title: "buckwheat field",
    content: { quote: "[Add the final quote — the field fills the whole screen this time.]" },
  },
  {
    date: "2026-09-10",
    type: "final-countdown",
    title: "My Yeon-in,",
    content: {
      fragmentText: "On this day that celebrates your birth, I find myself looking at you and marveling at the simple, miraculous truth of our timeline. You are not my first, but in the quiet, absolute sanctuary of my heart, you are my last and my everything.",
      countdownTarget: "2026-09-11T00:00:00",
    },
  },
  {
    date: "2026-09-11",
    type: "finale",
    title: "happy birthday, Yeon-in",
    content: {
      closingParagraphs: [
        "Happy Birthday, my Yeon-in. Today, and for all the days to come, you are my last, my everything, and my home.",
        "Forever and always yours,",
        "— Love",
      ],
    },
  },
];
