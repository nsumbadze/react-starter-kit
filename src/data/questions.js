export default [
  {
    question: "How do I increment a counter twice in one click?",
    answer: "Call setCount(n => n + 1) twice. Each updater gets the result of the previous one. Two calls to setCount(count + 1) would both read the same count.",
  },
  {
    question: "Why does my input lose focus after every keystroke?",
    answer: "Check the key. If it changes with the input value, React replaces the element on every edit. Use a stable ID instead.",
  },
  {
    question: "Where should I store the filtered list?",
    answer: "Keep the original list and the search text in state. Derive the matches with filter() during render so clearing the search always restores the full list.",
  },
];
