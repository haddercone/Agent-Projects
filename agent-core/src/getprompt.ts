export default (input: string) => {
    return `
        Choose one option:
        Actions:
        - summarize
        - fix_grammer
        - save_to_file
        - initiate_web_server
        - stop_server
        - no_action

        Choose no_action if no tool is needed.

        Respond ONLY as JSON:
        {"action": "summarize" | "fix_grammer" | "save_to_file" | "initiate_web_server" | "stop_server" | "no_action"}

        You may start a web server ONLY if the user explicitly asks for it.
        If unclear, respond with:
        { "action": "unknown" }

        If you are unsure, respond with:
        { "action": "unknown" }

        Input: 
        ${input}

        `
} 