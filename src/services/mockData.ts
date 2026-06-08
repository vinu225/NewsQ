// Mock data for Quiz Muse prototype

export type SourceType = "pdf" | "video" | "text";
export type Difficulty = "easy" | "medium" | "hard";

export type QuizSummary = {
  id: string;
  title: string;
  source: SourceType;
  sourceName: string;
  questionCount: number;
  difficulty: Difficulty;
  score?: number;
  createdAt: string; // ISO
};

export const recentQuizzes: QuizSummary[] = [
  { id: "q1", title: "Transformers & Attention Mechanisms", source: "pdf", sourceName: "Vaswani et al. (2017).pdf", questionCount: 12, difficulty: "hard", score: 0.83, createdAt: "2026-06-06T14:20:00Z" },
  { id: "q2", title: "Photosynthesis Light Reactions", source: "video", sourceName: "Khan Academy Lecture", questionCount: 8, difficulty: "medium", score: 0.92, createdAt: "2026-06-05T09:10:00Z" },
  { id: "q3", title: "Roman Republic Politics", source: "pdf", sourceName: "Chapter 4 Notes.pdf", questionCount: 15, difficulty: "medium", score: 0.71, createdAt: "2026-06-04T18:45:00Z" },
  { id: "q4", title: "React Server Components", source: "video", sourceName: "RSC Deep Dive", questionCount: 10, difficulty: "hard", score: 0.66, createdAt: "2026-06-03T11:30:00Z" },
  { id: "q5", title: "Stoic Ethics Primer", source: "text", sourceName: "pasted notes", questionCount: 6, difficulty: "easy", score: 1.0, createdAt: "2026-06-02T20:05:00Z" },
  { id: "q6", title: "Linear Algebra: Eigenvectors", source: "pdf", sourceName: "MIT 18.06 Notes.pdf", questionCount: 14, difficulty: "hard", createdAt: "2026-06-01T08:00:00Z" },
  { id: "q7", title: "Cellular Respiration", source: "video", sourceName: "Bozeman Science", questionCount: 9, difficulty: "medium", score: 0.78, createdAt: "2026-05-31T16:22:00Z" },
  { id: "q8", title: "Behavioral Economics Basics", source: "pdf", sourceName: "Thaler — Misbehaving.pdf", questionCount: 11, difficulty: "easy", score: 0.95, createdAt: "2026-05-30T12:00:00Z" },
];

export const dueForReview = 15;

// Streak: 365 days, weighted random with weekday boost
export type StreakDay = { date: string; count: number };

export function generateStreakData(seed = 42): StreakDay[] {
  const days: StreakDay[] = [];
  const today = new Date("2026-06-07T00:00:00Z");
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const weekday = d.getUTCDay();
    const boost = weekday >= 1 && weekday <= 5 ? 0.35 : 0.15;
    const r = rand();
    let count = 0;
    if (r < boost) count = 1;
    if (r < boost - 0.1) count = 2;
    if (r < boost - 0.2) count = 4;
    if (r < boost - 0.25) count = 7;
    if (i < 60 && rand() < 0.7) count = Math.max(count, 1 + Math.floor(rand() * 5));
    days.push({ date: d.toISOString().slice(0, 10), count });
  }
  return days;
}

// Questions
export type QuestionType = "mcq" | "scenario" | "fill_blank" | "true_false";

export type SourceRef =
  | { type: "pdf"; name: string; url: string; page: number; excerpt: string }
  | { type: "video"; videoId: string; title: string; startSeconds: number; transcript: string };

export type BaseQuestion = {
  id: string;
  type: QuestionType;
  prompt: string;
  explanation: string;
  source: SourceRef;
};

export type MCQQuestion = BaseQuestion & {
  type: "mcq";
  options: string[];
  correctIndex: number;
};

export type ScenarioQuestionData = BaseQuestion & {
  type: "scenario";
  scenarioMarkdown: string;
  options: string[];
  correctIndex: number;
};

export type FillBlankQuestion = BaseQuestion & {
  type: "fill_blank";
  // Use ___ in prompt to mark blank
  acceptableAnswers: string[];
};

export type TrueFalseQuestion = BaseQuestion & {
  type: "true_false";
  correct: boolean;
};

export type Question = MCQQuestion | ScenarioQuestionData | FillBlankQuestion | TrueFalseQuestion;

const samplePdfUrl =
  "https://arxiv.org/pdf/1706.03762"; // attention is all you need
const sampleVideoId = "aircAruvnKk"; // 3Blue1Brown "But what is a neural network?"

export const sampleQuestions: Question[] = [
  {
    id: "qx1",
    type: "mcq",
    prompt: "Which mechanism allows a Transformer to weigh the relevance of different input tokens when producing an output token?",
    options: [
      "Convolutional pooling",
      "Self-attention",
      "Recurrent gating",
      "Batch normalization",
    ],
    correctIndex: 1,
    explanation:
      "Self-attention computes a weighted sum of all token representations, where weights are derived from query/key similarity. This lets each output token attend to every input token.",
    source: {
      type: "pdf",
      name: "Attention Is All You Need",
      url: samplePdfUrl,
      page: 3,
      excerpt:
        "An attention function can be described as mapping a query and a set of key-value pairs to an output, where the query, keys, values, and output are all vectors.",
    },
  },
  {
    id: "qx2",
    type: "true_false",
    prompt: "A neural network with a single hidden layer of sufficient width can approximate any continuous function.",
    correct: true,
    explanation:
      "The Universal Approximation Theorem states that a feedforward network with a single hidden layer containing a finite number of neurons can approximate continuous functions on compact subsets of R^n.",
    source: {
      type: "video",
      videoId: sampleVideoId,
      title: "But what is a neural network? — 3Blue1Brown",
      startSeconds: 312,
      transcript:
        "…in principle, with enough neurons in a single hidden layer, you can approximate any reasonable function. That's the universal approximation theorem speaking…",
    },
  },
  {
    id: "qx3",
    type: "fill_blank",
    prompt: "In backpropagation, gradients of the loss with respect to weights are computed using the ___ rule.",
    acceptableAnswers: ["chain", "chain rule"],
    explanation:
      "Backpropagation is an efficient application of the chain rule from calculus to compute gradients through a computational graph.",
    source: {
      type: "pdf",
      name: "Deep Learning — Goodfellow",
      url: samplePdfUrl,
      page: 12,
      excerpt:
        "The back-propagation algorithm uses a recursive application of the chain rule to compute the gradient.",
    },
  },
  {
    id: "qx4",
    type: "scenario",
    scenarioMarkdown:
      "You are training a 12-layer Transformer on a small dataset of **50,000 sentence pairs**. After 3 epochs, training loss is _still decreasing_, but validation loss has started to climb sharply.\n\nThe model has ~85M parameters.",
    prompt: "Which intervention is most likely to improve validation performance?",
    options: [
      "Increase model depth to 24 layers",
      "Apply stronger regularization (dropout, weight decay) and reduce model capacity",
      "Switch from Adam to SGD without momentum",
      "Train for 30 more epochs at the same learning rate",
    ],
    correctIndex: 1,
    explanation:
      "Diverging train and validation loss is the textbook symptom of overfitting. With 85M parameters on 50k examples, the model has far too much capacity — reducing it and adding regularization is the standard remedy.",
    source: {
      type: "video",
      videoId: sampleVideoId,
      title: "But what is a neural network? — 3Blue1Brown",
      startSeconds: 520,
      transcript:
        "…when your training loss keeps going down but the validation loss climbs, the network has started memorizing rather than learning the underlying pattern…",
    },
  },
  {
    id: "qx5",
    type: "mcq",
    prompt: "What is the primary purpose of positional encodings in a Transformer?",
    options: [
      "To normalize gradients across layers",
      "To inject information about token order, since self-attention is permutation-invariant",
      "To compress vocabulary embeddings",
      "To enable autoregressive sampling",
    ],
    correctIndex: 1,
    explanation:
      "Self-attention is order-agnostic. Positional encodings (sinusoidal or learned) add information about each token's position so the model can reason about sequence order.",
    source: {
      type: "pdf",
      name: "Attention Is All You Need",
      url: samplePdfUrl,
      page: 5,
      excerpt:
        "Since our model contains no recurrence and no convolution, in order for the model to make use of the order of the sequence, we must inject some information about the relative or absolute position of the tokens.",
    },
  },
  {
    id: "qx6",
    type: "true_false",
    prompt: "ReLU activations help mitigate the vanishing gradient problem compared to sigmoid activations.",
    correct: true,
    explanation:
      "ReLU has a constant gradient of 1 for positive inputs, so gradients don't shrink exponentially with depth the way they do with saturating activations like sigmoid or tanh.",
    source: {
      type: "video",
      videoId: sampleVideoId,
      title: "But what is a neural network? — 3Blue1Brown",
      startSeconds: 760,
      transcript:
        "…ReLU keeps gradients alive through deep stacks; saturating functions like sigmoid squash them toward zero…",
    },
  },
];

export const mockYoutubeMeta = (url: string): { videoId: string; title: string; thumbnail: string } | null => {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
  if (!match) return null;
  const videoId = match[1];
  return {
    videoId,
    title: "But what is a neural network? — 3Blue1Brown",
    thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
  };
};
