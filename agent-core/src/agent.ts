import { llm } from "./llm.js";
import { summarize, fixGrammar } from "./action.js";

interface descisionType {
    action: "summarize" | "fix_grammer"
}

export async function agent(input:string) {
    const descisionRaw = await llm(`
        Choose one option:
        Actions:
        - summarize
        - fix_grammer

        Respond ONLY as JSON:
        {"action": "summarize" | "fix_grammer"}

        Input: 
        ${input}

        `)
        
    let descision: descisionType;
    try {
        descision = JSON.parse(descisionRaw);
    } catch {
        throw new Error("wrong JSON from LLM")
    }

    switch(descision.action) {
        case "summarize":
            return summarize(input)
        case "fix_grammer":
            return fixGrammar(input);
        default:
            throw new Error(
                "Unknown action"
            )
    }
}


agent("sumairze and fx the grammer").then((result) => {
  console.log("AGENT OUTPUT:");
  console.log(result);
});
