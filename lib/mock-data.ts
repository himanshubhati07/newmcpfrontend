import type { ChildProfile, Game, PlayRecord, Preferences } from "@/types";

export const mockGames: Game[] = [
  { id: "red-apple", title: "Red Apple", subtitle: "Find the red one", category: "colors", emoji: "🍎", color: "#D9958C", prompt: "Tap the red apple!", choices: ["🍏", "🍎", "🍋"], answer: "🍎", reward: "Apple sticker" },
  { id: "blue-ball", title: "Blue Ball", subtitle: "Find the blue one", category: "colors", emoji: "🔵", color: "#82B7D9", prompt: "Tap the blue ball!", choices: ["🔴", "🔵", "🟡"], answer: "🔵", reward: "Blue ball sticker" },
  { id: "yellow-sun", title: "Sunny Yellow", subtitle: "Find the yellow one", category: "colors", emoji: "☀️", color: "#D8C47B", prompt: "Tap the yellow sun!", choices: ["🌈", "☀️", "🌙"], answer: "☀️", reward: "Sunshine sticker" },
  { id: "green-leaf", title: "Green Leaf", subtitle: "Find the green leaf", category: "colors", emoji: "🍃", color: "#9CBF94", prompt: "Tap the green leaf!", choices: ["🍂", "🍃", "🌸"], answer: "🍃", reward: "Leaf sticker" },
  { id: "lion-sound", title: "Lion Roar", subtitle: "Meet the lion", category: "animals", emoji: "🦁", color: "#D7A66F", prompt: "Tap the lion!", choices: ["🐰", "🦁", "🐸"], answer: "🦁", reward: "Lion sticker" },
  { id: "bunny-hop", title: "Bunny Hop", subtitle: "Find the bunny", category: "animals", emoji: "🐰", color: "#C7A8D7", prompt: "Tap the bunny!", choices: ["🐻", "🐰", "🐶"], answer: "🐰", reward: "Bunny sticker" },
  { id: "happy-fish", title: "Happy Fish", subtitle: "Find the fish", category: "animals", emoji: "🐟", color: "#79BBB7", prompt: "Tap the fish!", choices: ["🦋", "🐟", "🐢"], answer: "🐟", reward: "Fish sticker" },
  { id: "circle-time", title: "Circle Time", subtitle: "Find the circle", category: "shapes", emoji: "🔵", color: "#8AAFD1", prompt: "Tap the circle!", choices: ["🔺", "🔵", "🟨"], answer: "🔵", reward: "Circle sticker" },
  { id: "star-shape", title: "Twinkle Star", subtitle: "Find the star", category: "shapes", emoji: "⭐", color: "#D7C67F", prompt: "Tap the star!", choices: ["❤️", "⭐", "🔷"], answer: "⭐", reward: "Star sticker" },
  { id: "square-fun", title: "Square Fun", subtitle: "Find the square", category: "shapes", emoji: "🟨", color: "#D6A09C", prompt: "Tap the square!", choices: ["🟨", "⚪", "🔻"], answer: "🟨", reward: "Square sticker" },
  { id: "one-duck", title: "One Duck", subtitle: "Find one duck", category: "numbers", emoji: "🦆", color: "#9EBD8D", prompt: "Tap the group with one duck!", choices: ["🦆🦆", "🦆", "🦆🦆🦆"], answer: "🦆", reward: "Duck sticker" },
  { id: "two-stars", title: "Two Stars", subtitle: "Find two stars", category: "numbers", emoji: "✨", color: "#9EAED0", prompt: "Tap two stars!", choices: ["⭐", "⭐⭐", "⭐⭐⭐"], answer: "⭐⭐", reward: "Two-star sticker" },
  { id: "three-bears", title: "Three Bears", subtitle: "Find three bears", category: "numbers", emoji: "🐻", color: "#BEA683", prompt: "Tap three bears!", choices: ["🐻🐻🐻", "🐻", "🐻🐻"], answer: "🐻🐻🐻", reward: "Bear sticker" },
  { id: "letter-a", title: "Letter A", subtitle: "Find the letter A", category: "letters", emoji: "🔤", color: "#B7A0CB", prompt: "Tap the letter A!", choices: ["B", "A", "C"], answer: "A", reward: "A sticker" },
  { id: "letter-b", title: "Letter B", subtitle: "Find the letter B", category: "letters", emoji: "🅱️", color: "#9AB6C8", prompt: "Tap the letter B!", choices: ["D", "B", "P"], answer: "B", reward: "B sticker" },
  { id: "letter-sound", title: "Sound Match", subtitle: "B is for ball", category: "letters", emoji: "⚾", color: "#C6AD84", prompt: "Tap the picture that starts with B!", choices: ["🐱", "⚾", "🐟"], answer: "⚾", reward: "Ball sticker" },
  { id: "big-small", title: "Big & Small", subtitle: "Find the big one", category: "matching", emoji: "🐘", color: "#91B9AD", prompt: "Tap the big animal!", choices: ["🐭", "🐘", "🐤"], answer: "🐘", reward: "Big elephant sticker" },
  { id: "same-pair", title: "Same Pair", subtitle: "Find the matching pair", category: "matching", emoji: "🧩", color: "#C5A5B9", prompt: "Tap the matching pair!", choices: ["🍎🍌", "🐶🐶", "🌞🌙"], answer: "🐶🐶", reward: "Matching sticker" },
  { id: "day-night", title: "Day or Night", subtitle: "Find the night sky", category: "matching", emoji: "🌙", color: "#8E9BBF", prompt: "Tap the night sky!", choices: ["☀️", "🌙", "🌈"], answer: "🌙", reward: "Moon sticker" },
];

export const defaultProfile: ChildProfile = {
  id: "sam",
  name: "Sam",
  avatar: "🧒",
  stars: 12,
};

export const defaultPreferences: Preferences = {
  sound: true,
  music: true,
  guidance: true,
  language: "English",
};

export const mockPlayRecords: PlayRecord[] = [
  { gameId: "red-apple", completedAt: "2026-08-20T10:10:00.000Z", score: 3 },
  { gameId: "lion-sound", completedAt: "2026-08-20T09:30:00.000Z", score: 3 },
  { gameId: "circle-time", completedAt: "2026-08-19T16:00:00.000Z", score: 3 },
];
