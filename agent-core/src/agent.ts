import getprompt from "./getprompt.js";
import { execute, parseDecision } from "./helpers.js";
import { llm } from "./llm.js";

const MAX_RETRIES = 3;

export type action = "summarize" | "fix_grammer" | "save_to_file" | "initiate_web_server" | "stop_server"| "no_action" | "unknown"

export interface decisionType {
    action: action
}


export enum AgentActionType {
    PROPOSAL,
    RESULT
}

interface AgentResult {
    type: AgentActionType;
    output?: string | undefined;
    action?: action;
    message?: string;
}

export const DANGEROUS_ACTIONS = new Set([
    "initiate_web_server",
    "stop_web_server",
]);

export async function agent(input: string): Promise<AgentResult> {
    const prompt = getprompt(input)

    for (let retry = 0; retry < MAX_RETRIES; retry++) {
        const raw = await llm(prompt)
        const decision = parseDecision(raw)

        if (!decision) {
            throw new Error("Invalid agent output");
        }

        if (DANGEROUS_ACTIONS.has(decision.action)) {
            return {
                type: AgentActionType.PROPOSAL,
                action: decision.action,
                message: `agent wants to perform ${decision.action}`
            }
        }

        return {
            type: AgentActionType.RESULT,
            output: await execute(decision.action, input)
        }
    }

    throw new Error("Agent failed after reties")


}

const userInput = "just thinking out loud"
const result = await agent(userInput)

if (result.type === AgentActionType.PROPOSAL) {
    console.log(result.message);
    console.log("Type YES to confirm");

    process.stdin.once("data", async (data) => {
        if(data.toString().trim() === "YES") {
            const output = await execute(result.action as action, userInput)
            return output
        } else {
            console.log("Action cancelled");
        }
        process.exit(0);
    })
} else {
    console.log(result.output);
}
