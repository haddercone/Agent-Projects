import { fixGrammar, save_to_file, summarize } from "./action.js";
import type { action, decisionType } from "./agent.js";
import { initiate_web_server, stop_server } from "./tools/server_handling.js";


export async function execute(action: action, input: string) {
    console.log("Executing action:", action);
    switch (action) {
        case "fix_grammer":
            return fixGrammar(input);
        case "summarize":
            return summarize(input);
        case "save_to_file":
            return await save_to_file(input);
        case "initiate_web_server":
            return await initiate_web_server()
        case "stop_server":
            return await stop_server();
        case "no_action":
            return "no action needed"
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
