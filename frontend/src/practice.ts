export const topics = ['Binary search', 'SQL', 'Model evaluation'] as const
export type Topic = typeof topics[number]
export type Attempt = { id: string; choice: number; confident: boolean }
type Question = {
  topic: Topic; prompt: string; options: string[]; answer: number; explanation: string
}

export const questions: Record<string, Question> = {
  bounds: {
    topic: 'Binary search',
    prompt: 'Your search includes both endpoints. When low equals high, what remains?',
    options: ['No candidates', 'One candidate', 'Two candidates'], answer: 1,
    explanation: 'The index low is still valid. Use low <= high so a one-element range gets checked.',
  },
  join: {
    topic: 'SQL',
    prompt: 'You need every student, including those with no scores. Which join starts from students?',
    options: ['LEFT JOIN scores', 'INNER JOIN scores', 'CROSS JOIN scores'], answer: 0,
    explanation: 'A left join preserves students without a matching score. Their score columns are NULL.',
  },
  split: {
    topic: 'Model evaluation',
    prompt: 'A dataset contains paraphrases of the same templates. How can you test generalization to new templates?',
    options: ['Shuffle individual rows', 'Duplicate rare rows before splitting', 'Keep each template family in one split'], answer: 2,
    explanation: 'Grouping by template family prevents close variants from leaking across training and test sets.',
  },
  advance: {
    topic: 'Binary search',
    prompt: 'In [3, 8], low = 0, high = 1 and mid = 0. You want 8. Where should low move?',
    options: ['mid + 1', 'mid', 'high + 1'], answer: 0,
    explanation: '3 is too small. Discard its index by advancing to 1. Reusing mid would repeat the same range.',
  },
  count: {
    topic: 'SQL',
    prompt: 'After a left join, a student has no scores. Which expression counts zero matching score IDs?',
    options: ['COUNT(*)', 'COUNT(1)', 'COUNT(scores.id)'], answer: 2,
    explanation: 'COUNT(column) skips NULL values. COUNT(*) counts the preserved student row even without a match.',
  },
  coverage: {
    topic: 'Model evaluation',
    prompt: 'A classifier answers 80 of 100 questions and gets 72 right. What is its accuracy on answered questions?',
    options: ['72%', '90%', '80%'], answer: 1,
    explanation: '72 divided by 80 is 90%. Coverage is 80%, so report both numbers.',
  },
  last: {
    topic: 'Binary search',
    prompt: 'With inclusive bounds, the middle value exceeds your target in an ascending array. What is the new high?',
    options: ['mid + 1', 'mid', 'mid − 1'], answer: 2,
    explanation: 'Discard the midpoint and everything after it. Each iteration must shrink the candidate range.',
  },
  filter: {
    topic: 'SQL',
    prompt: 'Keep every student but join only passing scores. Where should the pass condition go?',
    options: ['WHERE scores.mark >= 40', 'In the LEFT JOIN ON condition', 'ORDER BY scores.mark'], answer: 1,
    explanation: 'Filtering matches in ON preserves unmatched students. A WHERE comparison on a NULL mark drops those rows.',
  },
  recall: {
    topic: 'Model evaluation',
    prompt: 'Of 50 actual positive cases, a model finds 40 and misses 10. What is recall?',
    options: ['80%', '20%', 'Cannot tell without false positives'], answer: 0,
    explanation: 'Recall measures the share of actual positives found. False positives affect precision instead.',
  },
}

export const limit = 6
export const correct = (a: Attempt) => questions[a.id].answer === a.choice

// Preserve the bank order on ties. Wrong, confident answers need the most review.
export function review(history: Attempt[], topic: Topic) {
  return history.filter(a => questions[a.id].topic === topic).reduce((need, a) => {
    if (!correct(a)) return need + (a.confident ? 4 : 3)
    return a.confident ? Math.max(0, need - 2) : need + 1
  }, 0)
}

export function next(history: Attempt[]) {
  if (history.length >= limit) return null
  const unseen = Object.keys(questions).filter(id => !history.some(a => a.id === id))
  const priority = (id: string) => {
    const topic = questions[id].topic
    const count = history.filter(a => questions[a.id].topic === topic).length
    // Start with one diagnostic per topic, then focus on weak areas.
    return count === 0 ? 100 : review(history, topic) - count / 10
  }
  return unseen.sort((a, b) => priority(b) - priority(a))[0] ?? null
}

export function restore(raw: string | null): Attempt[] {
  if (!raw) return []
  try {
    const saved = JSON.parse(raw)
    if (!Array.isArray(saved) || saved.length > limit) return []
    const valid: Attempt[] = []
    for (const a of saved) {
      if (!a || typeof a.id !== 'string' || a.id !== next(valid) ||
          typeof a.confident !== 'boolean' || !Number.isInteger(a.choice) ||
          a.choice < 0 || a.choice >= questions[a.id].options.length) return []
      valid.push({id: a.id, choice: a.choice, confident: a.confident})
    }
    return valid
  } catch { return [] }
}
