import type { ChildProfile, Game, PlayRecord, Preferences } from "@/types";

export const mockGames: Game[] = [
  { id: "red-apple", title: "Red Apple", subtitle: "Find the red one", category: "colors", emoji: "🍎", color: "#FF8C80", prompt: "Tap the red apple!", choices: ["🍏", "🍎", "🍋"], answer: "🍎", reward: "Apple sticker" },
  { id: "blue-ball", title: "Blue Ball", subtitle: "Find the blue one", category: "colors", emoji: "🔵", color: "#73C8FF", prompt: "Tap the blue ball!", choices: ["🔴", "🔵", "🟡"], answer: "🔵", reward: "Blue ball sticker" },
  { id: "yellow-sun", title: "Sunny Yellow", subtitle: "Find the yellow one", category: "colors", emoji: "☀️", color: "#FFD768", prompt: "Tap the yellow sun!", choices: ["🌈", "☀️", "🌙"], answer: "☀️", reward: "Sunshine sticker" },
  { id: "lion-sound", title: "Lion Roar", subtitle: "Meet the lion", category: "animals", emoji: "🦁", color: "#F9B66A", prompt: "Tap the lion!", choices: ["🐰", "🦁", "🐸"], answer: "🦁", reward: "Lion sticker" },
  { id: "bunny-hop", title: "Bunny Hop", subtitle: "Find the bunny", category: "animals", emoji: "🐰", color: "#D5A5FF", prompt: "Tap the bunny!", choices: ["🐻", "🐰", "🐶"], answer: "🐰", reward: "Bunny sticker" },
  { id: "happy-fish", title: "Happy Fish", subtitle: "Find the fish", category: "animals", emoji: "🐟", color: "#66D7D2", prompt: "Tap the fish!", choices: ["🦋", "🐟", "🐢"], answer: "🐟", reward: "Fish sticker" },
  { id: "circle-time", title: "Circle Time", subtitle: "Find the circle", category: "shapes", emoji: "🔵", color: "#8FC8FF", prompt: "Tap the circle!", choices: ["🔺", "🔵", "🟨"], answer: "🔵", reward: "Circle sticker" },
  { id: "star-shape", title: "Twinkle Star", subtitle: "Find the star", category: "shapes", emoji: "⭐", color: "#FFE06B", prompt: "Tap the star!", choices: ["❤️", "⭐", "🔷"], answer: "⭐", reward: "Star sticker" },
  { id: "square-fun", title: "Square Fun", subtitle: "Find the square", category: "shapes", emoji: "🟨", color: "#FFA7A2", prompt: "Tap the square!", choices: ["🟨", "⚪", "🔻"], answer: "🟨", reward: "Square sticker" },
  { id: "one-duck", title: "One Duck", subtitle: "Find one duck", category: "numbers", emoji: "🦆", color: "#9BDF83", prompt: "Tap the group with one duck!", choices: ["🦆🦆", "🦆", "🦆🦆🦆"], answer: "🦆", reward: "Duck sticker" },
  { id: "two-stars", title: "Two Stars", subtitle: "Find two stars", category: "numbers", emoji: "✨", color: "#A6B8FF", prompt: "Tap two stars!", choices: ["⭐", "⭐⭐", "⭐⭐⭐"], answer: "⭐⭐", reward: "Two-star sticker" },
  { id: "three-bears", title: "Three Bears", subtitle: "Find three bears", category: "numbers", emoji: "🐻", color: "#D4B28A", prompt: "Tap three bears!", choices: ["🐻🐻🐻", "🐻", "🐻🐻"], answer: "🐻🐻🐻", reward: "Bear sticker", locked: true },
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
