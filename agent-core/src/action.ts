export function summarize(text: string) {
    return `SUMMARY: ${text.slice(0,100)}...`
}

export function fixGrammar(text: string) {
  return text.replace("teh", "the");
}