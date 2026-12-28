export type Topic = 'payment' | 'delivery';
export type Message = { text: string; topic: Topic };

const ignored = new Set(
  'para por la el de en al del con un una los las mi me he ya se que es esta este hay my the an to and of is it in on for do you can have has was where when how'.split(
    ' ',
  ),
);
export function words(text: string) {
  return [
    ...new Set(
      text
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .match(/[a-z]{2,}/g) ?? [],
    ),
  ].filter((word) => !ignored.has(word));
}

// Binary bag of words. Use equal priors so a larger inbox does not win by default.
export function sortMessage(examples: Message[], input: string) {
  const counts = new Map<string, Record<Topic, number>>();
  const total = { payment: 0, delivery: 0 };
  for (const { text, topic } of examples) {
    for (const word of words(text)) {
      const freq = counts.get(word) ?? { payment: 0, delivery: 0 };
      freq[topic]++;
      counts.set(word, freq);
      total[topic]++;
    }
  }
  const clues = words(input).filter((word) => counts.has(word));
  // Multinomial naive Bayes, Laplace smoothing. Scores are not calibrated probabilities.
  let margin = 0;
  for (const word of clues) {
    const freq = counts.get(word)!;
    margin +=
      Math.log((freq.payment + 1) / (total.payment + counts.size)) -
      Math.log((freq.delivery + 1) / (total.delivery + counts.size));
  }
  const topic: Topic | null = Math.abs(margin) < 0.25 ? null : margin > 0 ? 'payment' : 'delivery';
  const displayWords = input.toLowerCase().match(/[a-záéíóúüñ]+/g) ?? [];
  return { topic, clues: clues.map((word) => displayWords.find((w) => words(w)[0] === word) ?? word) };
}

export function teach(examples: Message[], message: Message) {
  const key = words(message.text).sort().join(' ');
  if (!key) return examples;
  return [...examples.filter((item) => words(item.text).sort().join(' ') !== key), message];
}
