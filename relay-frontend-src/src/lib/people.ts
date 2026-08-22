import type { Person, PersonId } from "./types";

export const PEOPLE: Record<PersonId, Person> = {
  maya: {
    id: "maya",
    name: "Maya",
    handle: "maya",
    role: "You",
  },
  arjun: {
    id: "arjun",
    name: "Arjun",
    handle: "arjun",
    role: "Friend",
  },
};

export const INITIAL_BALANCES = {
  maya: 248.5,
  arjun: 86.2,
};

export const SEED_MESSAGES = [
  {
    from: "arjun" as const,
    text: "That biryani place was unreal.",
  },
  {
    from: "maya" as const,
    text: "Worth every rupee. Still thinking about the raita.",
  },
  {
    from: "arjun" as const,
    text: "Dinner was on me last time — you can get this one.",
  },
];
