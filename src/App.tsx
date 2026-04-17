import { useActionState } from 'react';
import { submitFeedback, initialFeedbackState } from './actions/feedback';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';

function App() {
  const [state, formAction] = useActionState(submitFeedback, initialFeedbackState);

  return (
    <div className="app-container">
      <main className="main-content">
        <header className="hero-header">
           <h1 className="title">Smart<span className="accent">Feedback App</span></h1>
           <p className="subtitle">Your feedback matters the most</p>
        </header>

        <section className="dashboard">
          <div className="dashboard-left">
            <FeedbackForm action={formAction} state={state} />
          </div>
          <div className="dashboard-right">
            <FeedbackList feedbacks={state.feedbacks} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
