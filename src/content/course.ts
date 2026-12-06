// The courses. Each is its own path on the Learn screen; units with no
// lessons yet show as "coming soon".

import type { Course, Stage } from '../types';
import { APPLIED_GENAI } from './applied-genai';
import { soon } from './soon';
import { lineThatLearns } from './stage1/line-that-learns';

export const COURSE: Stage[] = [
  {
    id: 'foundations',
    number: 1,
    title: 'Foundations',
    description: 'Python, git, APIs and the machine learning basics everything else builds on.',
    units: [
      lineThatLearns,
      soon('is-it-any-good', 'Is It Any Good?', 'Training and test data, overfitting, and how to measure a model.'),
      soon('python-for-ai', 'Python for AI', 'The Python you need day to day, with NumPy and pandas.'),
      soon('git-and-apis', 'Git and APIs', 'Version control, HTTP, JSON, and calling an API from code.'),
    ],
  },
  {
    id: 'llms',
    number: 2,
    title: 'Working with LLMs',
    description: 'How large language models work and how to build with them.',
    units: [
      soon('how-llms-work', 'How LLMs Work', 'Tokens, embeddings and attention: the formula from the talk.'),
      soon('calling-llm-apis', 'Calling LLM APIs', 'Messages, parameters, streaming and errors.'),
      soon('prompting', 'Prompting and Structured Output', 'Getting reliable, machine-readable answers.'),
      soon('cost-and-speed', 'Cost and Speed', 'Tokens, latency, caching and picking a model.'),
      soon('project-1', 'Project 1: Your First LLM Tool', 'Build a small LLM tool and put it online.', 'project'),
    ],
  },
  {
    id: 'rag',
    number: 3,
    title: 'RAG',
    description: 'Letting a model answer from your own documents.',
    units: [
      soon('embeddings', 'Embeddings and Similarity', 'Turning text into vectors and comparing them.'),
      soon('vector-databases', 'Vector Databases', 'Storing and searching millions of embeddings.'),
      soon('chunking-retrieval', 'Chunking and Retrieval', 'Splitting documents and finding the right pieces.'),
      soon('project-2', 'Project 2: Chat With Your Documents', 'A RAG chatbot over documents you choose.', 'project'),
    ],
  },
  {
    id: 'agents',
    number: 4,
    title: 'Agents',
    description: 'Models that use tools and take multi-step actions.',
    units: [
      soon('tool-calling', 'Tool Calling', 'Letting a model call your functions.'),
      soon('mcp', 'MCP', 'The Model Context Protocol for connecting tools.'),
      soon('workflows', 'Multi-step Workflows', 'Planning, loops and handing work between steps.'),
      soon('guardrails', 'Guardrails', 'Keeping agents safe and on task.'),
      soon('project-3', 'Project 3: An Agent That Does Real Work', 'An agent that completes a real task end to end.', 'project'),
    ],
  },
  {
    id: 'evals',
    number: 5,
    title: 'Evals and Production',
    description: 'Proving your AI works, and keeping it working.',
    units: [
      soon('test-sets', 'Test Sets and Metrics', 'Building an evaluation set and scoring against it.'),
      soon('llm-as-judge', 'LLM-as-Judge', 'Using a model to grade a model, and when not to.'),
      soon('monitoring', 'Monitoring and Cost', 'Logging, dashboards and catching regressions.'),
      soon('hallucinations', 'Hallucinations', 'Spotting and reducing made-up answers.'),
    ],
  },
  {
    id: 'deeper-ml',
    number: 6,
    title: 'Deeper ML',
    description: 'What ML Engineer roles and interviews dig into.',
    units: [
      soon('neural-networks', 'Neural Networks and Backprop', 'Activations, layers and how they learn.'),
      soon('pytorch', 'PyTorch', 'Tensors, autograd and a training loop.'),
      soon('fine-tuning', 'Fine-tuning with LoRA', 'Adapting a model to your own data.'),
      soon('classical-ml', 'The Classical ML Toolkit', 'Classification, trees, ensembles and metrics.'),
      soon('statistics', 'Statistics and A/B Tests', 'Probability, significance and experiments.'),
    ],
  },
  {
    id: 'interview',
    number: 7,
    title: 'Interview Sprint',
    description: 'Turning what you know into job offers.',
    units: [
      soon('system-design', 'AI System Design', 'Designing systems like a support agent or RAG search.'),
      soon('customer-scenarios', 'Customer Scenarios', 'Working through real client problems out loud.'),
      soon('coding-rounds', 'Coding Rounds', 'Python and algorithm practice in interview format.'),
      soon('portfolio', 'Portfolio Review', 'Resume, GitHub and telling your project story.'),
    ],
  },
];

export const CAREER_PATH: Course = {
  id: 'career',
  title: 'ML/AI Engineer path',
  short: 'Career path',
  description: 'Everything you need to get hired as an ML/AI engineer, LLMs first.',
  stages: COURSE,
};

export const COURSES: Course[] = [CAREER_PATH, APPLIED_GENAI];
