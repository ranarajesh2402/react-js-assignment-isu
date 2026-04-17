import { useFormStatus } from 'react-dom';
import { useRef, useEffect, Fragment } from 'react';
import type { FeedbackState } from '../actions/feedback';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button 
      type="submit" 
      disabled={pending} 
      className={`btn-primary ${pending ? 'btn-pending' : ''}`}
      id="submit-btn"
    >
      {pending ? (
        <>
          <span className="spinner"></span>
          <span>Submitting...</span>
        </>
      ) : (
        <span>Submit Feedback</span>
      )}
    </button>
  );
}

interface FeedbackFormProps {
  action: (payload: FormData) => void;
  state: FeedbackState;
}

export default function FeedbackForm({ action, state }: FeedbackFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state.success]);

  return (
    <div className="card form-card">
      <div className="card-header">
        <h2>Feedback</h2>
        {/* <p>Let us know how we can improve your experience.</p> */}
      </div>

      <form action={action} ref={formRef} className="form-content" id="feedback-form">
        <div className="form-group">
          <label htmlFor="name" className="form-label">Your Name</label>
          <input 
            type="text" 
            name="name" 
            id="name" 
            placeholder="John Doe"
            required
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label id="rating-label" className="form-label">Rate your experience</label>
          <div className="star-rating" role="radiogroup" aria-labelledby="rating-label">
            {[5, 4, 3, 2, 1].map((num) => (
              <Fragment key={num}>
                <input type="radio" name="rating" id={`star-${num}`} value={num} required />
                <label htmlFor={`star-${num}`} title={`${num} stars`} className="star-label">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                </label>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message" className="form-label">Your Review</label>
          <textarea 
            name="message" 
            id="message" 
            rows={4} 
            placeholder="Tell us what you liked or what could be better..."
            // required
            className="input-field"
          ></textarea>
        </div>

        {state.error && (
          <div className="alert error-alert animate-in">
            <svg viewBox="0 0 24 24" className="alert-icon"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
            <span>{state.error}</span>
          </div>
        )}
        
        {state.success && (
          <div className="alert success-alert animate-in">
            <svg viewBox="0 0 24 24" className="alert-icon"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            <span>Feedback submitted successfully!</span>
          </div>
        )}

        <div className="form-actions">
          <SubmitButton />
        </div>
      </form>
    </div>
  );
}
