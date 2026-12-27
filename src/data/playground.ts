/** Models and sample content of the AI Playground. Sizes are the real q8 downloads. */
export const DEMOS = [
  { id: 'sentiment', task: 'sentiment-analysis', modelId: 'Xenova/distilbert-base-uncased-finetuned-sst-2-english', name: 'DistilBERT', sizeMB: 67, english: true },
  { id: 'summary', task: 'summarization', modelId: 'Xenova/distilbart-cnn-6-6', name: 'DistilBART', sizeMB: 305, english: true },
  { id: 'image', task: 'image-classification', modelId: 'Xenova/vit-base-patch16-224', name: 'ViT', sizeMB: 88, english: false },
  { id: 'rag', task: 'feature-extraction', modelId: 'Xenova/all-MiniLM-L6-v2', name: 'MiniLM', sizeMB: 23, english: true },
  { id: 'whisper', task: 'automatic-speech-recognition', modelId: 'onnx-community/whisper-tiny.en', name: 'Whisper', sizeMB: 40, english: true },
] as const;

export type Demo = (typeof DEMOS)[number];
export type DemoId = Demo['id'];

export const SENTIMENT_EXAMPLES = [
  'The new checkout is so much faster. I love it!',
  'I waited two weeks and nobody answered my emails.',
];

export const SUMMARY_EXAMPLE =
  'Artificial intelligence has changed how software teams work. Tasks that once took days, such as writing tests or tracking down a bug, can now be started in minutes with the help of an agent. The hard part has moved elsewhere. Teams still need to agree on what is worth building, check that the result does what people asked for, and decide which actions an agent can take without asking for approval.';

export const SUMMARY_FALLBACK =
  'Tasks that once took days can now be started in minutes with the help of an agent. Teams still need to agree on what is worth building and check the result.';

export const SPEECH_EXAMPLE = {
  url: 'https://huggingface.co/datasets/Xenova/transformers.js-docs/resolve/main/jfk.wav',
  text: 'And so my fellow Americans, ask not what your country can do for you, ask what you can do for your country.',
};

export const RAG_EXAMPLES = [
  'How do you avoid recording a wrong payment?',
  'What happens when a meeting ends?',
  'Have you built an online catalog?',
];

/** Notes the search demo can find. They follow the approved copy in `home/en.ts`. */
export const RAG_NOTES = [
  'César Moreno is a systems engineer specializing in product engineering and AI engineering. He has been building software for 13 years.',
  'When two tasks are independent, he splits them between agents. One agent writes the code and another reviews the result against the original request.',
  'To test a change, one agent goes through the site as a visitor would. Another checks how the system responds if the visitor gets stuck.',
  'He connected Telegram to a gift shop’s sales system. The agent reads each receipt and suggests a matching order, but it records a payment only after the shop confirms it.',
  'For his 3D printing workshop, an agent took one tested keychain design and a list of names and generated 22 models.',
  'Ubero is a food catalog where buyers can compare products and request quotes.',
  'D’Aless Med is a medical supplies catalog the sales team can update themselves.',
  'Scribe is his meeting assistant. After a meeting, he reviews its summary and checks which tasks he agreed to take on.',
  'Claude Statusline is an open-source status bar that shows Claude Code usage and when the limits reset.',
];
