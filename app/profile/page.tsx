"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BackButton from "@/components/BackButton";
import { getProfile, updateProfile } from "@/lib/stores/profile-store";

const avatars = ["🧒", "🧑", "🐻", "🦊"];
export default function ProfilePage() {
  const router = useRouter(); const [name, setName] = useState(""); const [avatar, setAvatar] = useState("🧒"); const [touched, setTouched] = useState(false); const [message, setMessage] = useState("");
  useEffect(() => { getProfile().then((profile) => { setName(profile.name); setAvatar(profile.avatar); }); }, []);
  const valid = name.trim().length > 0;
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setTouched(true); if (!valid) return; await updateProfile({ name: name.trim(), avatar }); setMessage("All saved! Yay!"); setTimeout(() => router.push("/home"), 700); }
  return <main className="min-h-screen bg-canvas p-5"><div className="mx-auto max-w-md"><BackButton /><form onSubmit={submit} className="mt-8 rounded-[32px] bg-surface p-7 shadow-lg"><h1 className="text-3xl font-black">Your profile</h1><p className="mt-2 font-bold text-muted">Pick a face and a name.</p><div className="mt-7 flex justify-between">{avatars.map((item) => <button key={item} type="button" onClick={() => setAvatar(item)} className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl ${avatar === item ? "bg-secondary ring-4 ring-secondary/40" : "bg-canvas"}`}>{item}</button>)}</div><label className="mt-7 block font-black">Your name<input value={name} onChange={(event) => setName(event.target.value)} onBlur={() => setTouched(true)} className="mt-2 w-full rounded-2xl border-2 border-disabled px-4 py-3 outline-none focus:border-primary" /></label>{touched && !valid && <p className="mt-2 text-sm font-bold text-coral">Please tell us your name.</p>}{message && <p className="mt-4 rounded-xl bg-grass/20 p-3 font-bold text-success">{message}</p>}<button type="submit" disabled={!valid} className="mt-7 min-h-14 w-full rounded-full bg-primary font-black text-white disabled:bg-disabled">Save changes</button></form></div></main>;
}
