import { defaultPreferences, defaultProfile } from "@/lib/mock-data";
import type { ChildProfile, Preferences } from "@/types";

export const USE_MOCK = true;

function readValue<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const savedValue = localStorage.getItem(key);
  if (savedValue) return JSON.parse(savedValue) as T;
  localStorage.setItem(key, JSON.stringify(fallback));
  return fallback;
}

function localGetProfile(): ChildProfile {
  return readValue("happy-trails-profile", defaultProfile);
}

function localUpdateProfile(input: Pick<ChildProfile, "name" | "avatar">): ChildProfile {
  const updatedProfile = { ...localGetProfile(), ...input };
  localStorage.setItem("happy-trails-profile", JSON.stringify(updatedProfile));
  return updatedProfile;
}

function localGetPreferences(): Preferences {
  return readValue("happy-trails-preferences", defaultPreferences);
}

function localUpdatePreferences(input: Preferences): Preferences {
  localStorage.setItem("happy-trails-preferences", JSON.stringify(input));
  return input;
}

export async function getProfile(): Promise<ChildProfile> {
  if (USE_MOCK) return localGetProfile();
  return fetch("/api/v1/profile").then((response) => response.json());
}

export async function updateProfile(input: Pick<ChildProfile, "name" | "avatar">): Promise<ChildProfile> {
  if (USE_MOCK) return localUpdateProfile(input);
  return fetch("/api/v1/profile", { method: "PUT", body: JSON.stringify(input) }).then((response) => response.json());
}

export async function getPreferences(): Promise<Preferences> {
  if (USE_MOCK) return localGetPreferences();
  return fetch("/api/v1/preferences").then((response) => response.json());
}

export async function updatePreferences(input: Preferences): Promise<Preferences> {
  if (USE_MOCK) return localUpdatePreferences(input);
  return fetch("/api/v1/preferences", { method: "PUT", body: JSON.stringify(input) }).then((response) => response.json());
}
