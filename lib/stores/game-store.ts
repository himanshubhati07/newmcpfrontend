import { mockGames, mockPlayRecords } from "@/lib/mock-data";
import type { Game, PlayRecord } from "@/types";

export const USE_MOCK = true;

function loadRecords(): PlayRecord[] {
  if (typeof window === "undefined") return mockPlayRecords;
  const savedRecords = localStorage.getItem("happy-trails-records");
  if (savedRecords) return JSON.parse(savedRecords) as PlayRecord[];
  localStorage.setItem("happy-trails-records", JSON.stringify(mockPlayRecords));
  return mockPlayRecords;
}

function localGetAll(): Game[] {
  return mockGames;
}

function localGetById(id: string): Game | undefined {
  return mockGames.find((game) => game.id === id);
}

function localGetRecords(): PlayRecord[] {
  return loadRecords();
}

function localComplete(gameId: string): PlayRecord {
  const record = { gameId, completedAt: new Date().toISOString(), score: 3 };
  const records = [record, ...loadRecords()];
  localStorage.setItem("happy-trails-records", JSON.stringify(records));
  return record;
}

export async function getAll(): Promise<Game[]> {
  if (USE_MOCK) return localGetAll();
  return fetch("/api/v1/games").then((response) => response.json());
}

export async function getById(id: string): Promise<Game | undefined> {
  if (USE_MOCK) return localGetById(id);
  return fetch(`/api/v1/games/${id}`).then((response) => response.json());
}

export async function getRecords(): Promise<PlayRecord[]> {
  if (USE_MOCK) return localGetRecords();
  return fetch("/api/v1/game-records").then((response) => response.json());
}

export async function complete(gameId: string): Promise<PlayRecord> {
  if (USE_MOCK) return localComplete(gameId);
  return fetch("/api/v1/game-records", { method: "POST", body: JSON.stringify({ gameId }) }).then((response) => response.json());
}
