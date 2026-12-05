import type { Playbook, PlaybookId, PlaybookPatternLayer } from "./playbooks";

export interface CustomPlaybookSituationData {
  title: string;
  layer: PlaybookPatternLayer;
  mainTense: string;
  mainFormula: string;
  purpose: string;
  example: string;
  translation: string;
  wrong: string;
  right: string;
  mistakeNote: string;
}

export interface CustomPlaybookData {
  id: string;
  prompt: string;
  title: string;
  subtitle: string;
  openingQuestion: string;
  situations: CustomPlaybookSituationData[];
  tips: Array<{ title: string; detail: string }>;
  createdAt: number;
}

export type CustomPlaybook = Playbook & {
  customId: string;
  isCustom: true;
};

const STORAGE_KEY = "grammar-drill:custom-playbooks";
const MAX_SAVED = 5;

const text = (value: string) => ({ en: value, id: value });

export function toPlaybook(item: CustomPlaybookData): CustomPlaybook {
  return {
    id: item.id as PlaybookId,
    customId: item.id,
    isCustom: true,
    category: "daily",
    icon: "✨",
    badge: { en: "Custom AI Scenario", id: "Skenario Custom AI" },
    title: text(item.title),
    subtitle: text(item.subtitle),
    situations: item.situations.map((sit, index) => ({
      id: `${item.id}-sit-${index + 1}`,
      mainLayer: sit.layer,
      title: text(sit.title),
      mainTense: sit.mainTense,
      mainFormula: sit.mainFormula,
      purpose: text(sit.purpose),
      supporting: [],
      exampleSegments: [{ text: sit.example }],
      exampleTranslation: sit.translation,
      cheatLabel: text(sit.title),
      cheatSupport: text(sit.purpose),
      commonMistake: {
        wrong: sit.wrong,
        right: sit.right,
        note: text(sit.mistakeNote),
      },
    })),
    mentalModel: item.situations.map(sit => ({
      cue: text(sit.title),
      pattern: `${sit.mainTense} · ${sit.mainFormula}`,
    })),
    tips: item.tips.map(tip => ({
      title: text(tip.title),
      detail: text(tip.detail),
    })),
    quiz: [
      {
        id: `${item.id}-open`,
        kind: "response",
        prompt: item.openingQuestion,
        promptTranslation: "",
        situationCue: text(item.title),
        options: [],
        answer: "",
        explanation: text(""),
      },
    ],
  };
}

export function loadCustomPlaybooks(): CustomPlaybookData[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CustomPlaybookData =>
        item && typeof item.id === "string" && typeof item.title === "string"
        && typeof item.subtitle === "string" && typeof item.openingQuestion === "string"
        && Array.isArray(item.situations) && item.situations.length > 0
        && Array.isArray(item.tips),
    ).slice(0, MAX_SAVED);
  } catch {
    return [];
  }
}

export function saveCustomPlaybook(data: Omit<CustomPlaybookData, "id" | "createdAt">): CustomPlaybookData[] {
  const entry: CustomPlaybookData = {
    ...data,
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: Date.now(),
  };
  const next = [entry, ...loadCustomPlaybooks()].slice(0, MAX_SAVED);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Session fallback only. */ }
  return next;
}

export function deleteCustomPlaybook(id: string): CustomPlaybookData[] {
  const next = loadCustomPlaybooks().filter(item => item.id !== id);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Ignore. */ }
  return next;
}
