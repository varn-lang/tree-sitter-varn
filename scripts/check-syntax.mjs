import { readFileSync } from "node:fs";

const source = process.argv[2];
if (!source) {
  console.error("usage: node scripts/check-syntax.mjs <path-or-url-to-syntax/tokens.json>");
  process.exit(2);
}

const load = async (location) =>
  /^https?:/.test(location)
    ? (await fetch(location)).json()
    : JSON.parse(readFileSync(location, "utf8"));

const table = await load(source);
const grammar = JSON.parse(readFileSync(new URL("../src/grammar.json", import.meta.url), "utf8"));

const strings = new Set();
const walk = (node) => {
  if (Array.isArray(node)) return node.forEach(walk);
  if (node && typeof node === "object") {
    if (node.type === "STRING") strings.add(node.value);
    Object.values(node).forEach(walk);
  }
};
walk(grammar.rules);

const LEXICAL_DELIMITERS = new Set(['"', "'", "`", '"""', "${", "//", "/*", "0x", "0X", "0b", "0B", "0o", "0O"]);
const NOT_GRAMMAR_OPERATORS = new Set(["->", "#"]);

const isWord = (text) => /^[A-Za-z_]+$/.test(text);
const grammarWords = new Set([...strings].filter(isWord));
const grammarOperators = new Set([...strings].filter((text) => !isWord(text) && !LEXICAL_DELIMITERS.has(text)));

const varnKeywords = new Set(table.keywords);
const varnContextual = new Set(table.contextual_keywords);
const varnOperators = new Set(table.operators);
const known = new Set([...varnKeywords, ...varnContextual]);

const problems = [];
const report = (label, items) => {
  if (items.length) problems.push(`${label}: ${items.sort().join(" ")}`);
};

report("keywords Varn has that the grammar never matches", [...varnKeywords].filter((w) => !grammarWords.has(w)));
report("contextual keywords the grammar never matches", [...varnContextual].filter((w) => !grammarWords.has(w)));
report("words the grammar matches that are not Varn keywords", [...grammarWords].filter((w) => !known.has(w)));
report("operators Varn has that the grammar never matches", [...varnOperators].filter((o) => !grammarOperators.has(o) && !NOT_GRAMMAR_OPERATORS.has(o)));
report("operators the grammar matches that Varn does not have", [...grammarOperators].filter((o) => !varnOperators.has(o)));

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("grammar and syntax/tokens.json agree");
