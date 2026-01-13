import fs from "fs/promises"

export function summarize(text: string) {
  return `SUMMARY: ${text.slice(0, 100)}...`
}

export function fixGrammar(text: string) {
  return text.replace("teh", "the");
}

export async function save_to_file(text: string) {
  await fs.writeFile("file.txt", text, "utf-8");
  return "Saved to file"
}