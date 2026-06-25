export type Member = { name: string; role: string; seed: string; bio: string };

export const founder: Member = {
  name: "[PLACEHOLDER] Founder Name",
  role: "Founder & Lead Cinematographer",
  seed: "founder",
  bio: "[PLACEHOLDER] A short founder story — what drew you to weddings, your philosophy, and why couples trust you with the most important day of their lives.",
};

export const team: Member[] = [
  { name: "[PLACEHOLDER] Name", role: "Lead Photographer", seed: "team1", bio: "[PLACEHOLDER] short bio." },
  { name: "[PLACEHOLDER] Name", role: "Film Editor", seed: "team2", bio: "[PLACEHOLDER] short bio." },
  { name: "[PLACEHOLDER] Name", role: "Producer", seed: "team3", bio: "[PLACEHOLDER] short bio." },
];
