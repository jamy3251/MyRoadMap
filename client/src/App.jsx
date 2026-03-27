import React, { useState } from 'react';
import GoalForm from './components/GoalForm';
import RoadmapView from './components/RoadmapView';
import Loading from './components/Loading';

function App() {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');
    setRoadmap(null);

    try {
      const res = await fetch('/api/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || '요청에 실패했습니다.');
      }

      const data = await res.json();
      setRoadmap(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setRoadmap(null);
    setError('');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>MyRoadMap</h1>
        <p>AI가 설계하는 나만의 학습 로드맵</p>
      </header>

      <main className="main">
        {!roadmap && !loading && (
          <GoalForm onSubmit={handleSubmit} />
        )}

        {loading && <Loading />}

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={handleReset}>다시 시도</button>
          </div>
        )}

        {roadmap && (
          <RoadmapView roadmap={roadmap} onReset={handleReset} />
        )}
      </main>

      <footer className="footer">
        <p>Powered by Claude AI</p>
      </footer>
    </div>
  );
}

export default App;
