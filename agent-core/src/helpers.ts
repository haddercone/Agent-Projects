import { fixGrammar, summarize } from "./action.js";
import type { action, decisionType } from "./agent.js";


export function execute(action: action, input: string) {
    switch (action) {
        case "fix_grammer":
            return fixGrammar(input);
        case "summarize":
            return summarize(input);
        case "unknown":
            return "I don't know how to handle this input.";
        default:
            throw new Error("Unknown action")
    }
}

export function parseDecision(raw: string): decisionType | null {
    try {
        const parsed: decisionType = JSON.parse(raw)
        if (parsed && typeof parsed.action === "string") {
            return parsed
        }
        return null
    } catch {
        return null;
    }
}
