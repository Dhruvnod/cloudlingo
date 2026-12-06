import type { SkillId } from '../types';

export interface SkillInfo {
  id: SkillId;
  label: string;
  /** Percent of sampled ML/AI Engineer postings that ask for this skill. */
  share: number;
  /** Where in the course it is taught. */
  where: string;
}

/**
 * From 27 live ML/AI Engineer postings across 20 companies (Anthropic, OpenAI,
 * Databricks, Stripe, Spotify, Palantir, Twilio, 100ms, Sarvam and others),
 * pulled 2026-10-26. Shares are keyword counts over the requirements sections,
 * so treat them as rough.
 */
export const POSTINGS_SAMPLE = { postings: 27, companies: 20, pulled: '2026-10-26' };

export const SKILLS: SkillInfo[] = [
  { id: 'production', label: 'Shipping to production', share: 96, where: 'Every project' },
  { id: 'llms', label: 'Working with LLMs', share: 85, where: 'Stage 2' },
  { id: 'python', label: 'Python', share: 74, where: 'Stage 1' },
  { id: 'agents', label: 'Agents & tool use', share: 70, where: 'Stage 4' },
  { id: 'system-design', label: 'System design & scale', share: 70, where: 'Stage 7' },
  { id: 'communication', label: 'Communication', share: 70, where: 'Throughout' },
  { id: 'customers', label: 'Working with customers', share: 70, where: 'Stage 7' },
  { id: 'evals', label: 'LLM evaluation', share: 59, where: 'Stage 5' },
  { id: 'apis', label: 'APIs & backend', share: 51, where: 'Stage 1' },
  { id: 'statistics', label: 'Statistics & experiments', share: 40, where: 'Stage 6' },
  { id: 'cloud', label: 'Cloud (AWS / GCP / Azure)', share: 40, where: 'Projects' },
  { id: 'pytorch', label: 'PyTorch', share: 37, where: 'Stage 6' },
  { id: 'rag', label: 'RAG & retrieval', share: 37, where: 'Stage 3' },
  { id: 'fine-tuning', label: 'Fine-tuning', share: 37, where: 'Stage 6' },
  { id: 'monitoring', label: 'Monitoring & MLOps', share: 37, where: 'Stage 5' },
  { id: 'prompting', label: 'Prompt engineering', share: 33, where: 'Stage 2' },
  { id: 'typescript', label: 'TypeScript / JavaScript', share: 29, where: 'Projects' },
  { id: 'embeddings', label: 'Embeddings & vector DBs', share: 25, where: 'Stage 3' },
  { id: 'data-pipelines', label: 'Data pipelines', share: 25, where: 'Projects' },
  { id: 'testing', label: 'Testing, CI & git', share: 25, where: 'Stage 1' },
  { id: 'classical-ml', label: 'Classical ML', share: 22, where: 'Stages 1 and 6' },
  { id: 'guardrails', label: 'Guardrails & safety', share: 22, where: 'Stage 4' },
  { id: 'deep-learning', label: 'Deep learning', share: 18, where: 'Stage 6' },
  { id: 'llm-frameworks', label: 'LLM frameworks', share: 18, where: 'Stage 4' },
  { id: 'docker', label: 'Docker & Kubernetes', share: 18, where: 'Projects' },
  { id: 'dsa', label: 'Data structures & algorithms', share: 14, where: 'Stage 7' },
  { id: 'transformers', label: 'Transformers', share: 14, where: 'Stage 2' },
  { id: 'sql', label: 'SQL', share: 11, where: 'Stage 1' },
];

export const SKILL_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s])) as Record<SkillId, SkillInfo>;
