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
    content: { fragmentNumber: 1, text: "[Write fragment 1 here.]" },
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
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-08-19.jpg", caption: "[Add a one-line memory caption.]" },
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
    content: { fragmentNumber: 2, text: "[Write fragment 2 here.]" },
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
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-08-24.jpg", caption: "[Add a one-line memory caption.]" },
  },
  {
    date: "2026-08-25",
    type: "letter-fragment",
    title: "letter fragment 3",
    content: { fragmentNumber: 3, text: "[Write fragment 3 here.]" },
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
    content: { fragmentNumber: 4, text: "[Write fragment 4 here — the halfway point.]" },
  },
  {
    date: "2026-08-29",
    type: "memory-photo",
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-08-29.jpg", caption: "[Add a one-line memory caption.]" },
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
    content: { fragmentNumber: 5, text: "[Write fragment 5 here.]" },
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
    content: { fragmentNumber: 6, text: "[Write fragment 6 here.]" },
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
    content: { message: "[Add the second seashore milestone message — more emotional as her birthday nears.]" },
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
    content: { fragmentNumber: 7, text: "[Write fragment 7 here.]" },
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
    title: "one more day",
    content: {
      fragmentText: "[Write the final line before the finale.]",
      countdownTarget: "2026-09-11T00:00:00",
    },
  },
  {
    date: "2026-09-11",
    type: "finale",
    title: "happy birthday, Yeon-in",
    content: {},
  },
];
