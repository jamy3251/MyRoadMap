import React, { useState } from 'react';

const PRESETS = [
  '프론트엔드 개발자 취업',
  '백엔드 개발자 취업',
  '데이터 사이언티스트 취업',
  'AI/ML 엔지니어 취업',
  '풀스택 개발자 취업',
  '모바일 앱 개발자 취업',
  '클라우드 엔지니어 취업',
  'DevOps 엔지니어 취업',
];

const LEVELS = ['완전 초보', '초보자', '중급자', '고급자'];
const DURATIONS = ['3개월', '6개월', '9개월', '1년', '1년 6개월', '2년'];

function GoalForm({ onSubmit }) {
  const [goal, setGoal] = useState('');
  const [currentLevel, setCurrentLevel] = useState('초보자');
  const [duration, setDuration] = useState('6개월');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!goal.trim()) return;
    onSubmit({ goal: goal.trim(), currentLevel, duration });
  };

  return (
    <form className="goal-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <label>목표를 알려주세요</label>
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="예: 프론트엔드 개발자로 취업하고 싶어요"
          autoFocus
        />
        <div className="presets">
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`preset-chip ${goal === preset ? 'active' : ''}`}
              onClick={() => setGoal(preset)}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="form-row">
        <div className="form-section">
          <label>현재 수준</label>
          <select value={currentLevel} onChange={(e) => setCurrentLevel(e.target.value)}>
            {LEVELS.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>

        <div className="form-section">
          <label>목표 기간</label>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            {DURATIONS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="submit-btn" disabled={!goal.trim()}>
        로드맵 생성하기
      </button>
    </form>
  );
}

export default GoalForm;
