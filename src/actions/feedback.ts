export interface Feedback {
  id: string;
  name: string;
  rating: number;
  message: string;
  createdAt: string;
}

export interface FeedbackState {
  error: string | null;
  success: boolean;
  feedbacks: Feedback[];
}

const defaultFeedbacks: Feedback[] = [
  {
    id: 'f1',
    name: 'Santosh Kumar',
    rating: 5,
    message: 'The new design language is fine !',
    createdAt: new Date('2025-04-15').toISOString()
  },
  {
    id: 'f2',
    name: 'Rakesh Kumar',
    rating: 4,
    message: 'Great work, would love to see more features though.',
    createdAt: new Date('2025-04-10').toISOString()
  }
];

export const initialFeedbackState: FeedbackState = {
  error: null,
  success: false,
  feedbacks: defaultFeedbacks
};

export async function submitFeedback(prevState: FeedbackState, formData: FormData): Promise<FeedbackState> {
  // Simulate network latency for a realistic server action feel
  await new Promise(resolve => setTimeout(resolve, 1500));

  const rating = Number(formData.get('rating')) || 5;
  const name = formData.get('name') as string;
  const message = formData.get('message') as string;

  const newFeedback: Feedback = {
    id: crypto.randomUUID(),
    name: name.trim(),
    rating,
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  return {
    error: null,
    success: true,
    feedbacks: [newFeedback, ...prevState.feedbacks]
  };
}
