import { llm } from "./llm.js";
import { summarize, fixGrammar } from "./action.js";
import { execute, parseDecision } from "./helpers.js";

const MAX_RETRIES = 3;

export type action = "summarize" | "fix_grammer" | "unknown"

export interface decisionType {
    action: action
}

export async function agent(input: string) {

    for (let retry = 0; retry < MAX_RETRIES; retry++) {
        const raw = await llm(`
        Choose one option:
        Actions:
        - summarize
        - fix_grammer

        Respond ONLY as JSON:
        {"action": "summarize" | "fix_grammer"}

        If you are unsure, respond with:
        { "action": "unknown" }

        Input: 
        ${input}

        `)
        const decision = parseDecision(raw)

        if (decision) {
            return execute(decision.action, input)
        }
        console.warn(`Retry ${retry}: invalid LLM output`);
    }

    throw new Error("Agent failed after reties")


}

agent("fix the grammer").then((result) => {
    console.log("AGENT OUTPUT:");
    console.log(result);
});
