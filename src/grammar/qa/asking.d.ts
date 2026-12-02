type Text = Record<"en" | "id", string>;
export interface AskingScenario { id: string; title: Text; context: Text; speaker: string; opening: string; example: string; }
export interface AskingStep { id: string; title: Text; goal: Text; pattern: string; hint: Text; }
export const ASKING_SCENARIOS: AskingScenario[];
export const ASKING_STEPS: AskingStep[];
