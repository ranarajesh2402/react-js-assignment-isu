import type { Feedback } from '../actions/feedback';

interface FeedbackListProps {
  feedbacks: Feedback[];
}

export default function FeedbackList({ feedbacks }: FeedbackListProps) {
  if (feedbacks.length === 0) {
    return (
      <div className="empty-state">
        <svg viewBox="0 0 24 24" className="empty-icon"><path fill="currentColor" d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 12H7v-2h10v2zm0-3H7V9h10v2zm0-3H7V6h10v2z"/></svg>
        <p>No feedback yet. Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="feedback-list">
      <h3 className="section-title">Recent Feedbacks <span className="badge">{feedbacks.length}</span></h3>
      <div className="list-container">
        {feedbacks.map((item) => (
          <div 
            key={item.id} 
            className="feedback-item"
          >
            <div className="feedback-header">
              <div>
                <strong className="feedback-author">{item.name}</strong>
                <div className="feedback-rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg 
                    key={i} 
                    className={`star-icon ${i < item.rating ? 'filled' : 'empty'}`}
                    viewBox="0 0 24 24"
                  >
                    <path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
              </div>
              <span className="feedback-date">
                {new Date(item.createdAt).toLocaleDateString(undefined, { 
                  year: 'numeric', month: 'short', day: 'numeric' 
                })}
              </span>
            </div>
            <p className="feedback-message">{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
