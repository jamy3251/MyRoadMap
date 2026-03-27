import React, { useState } from 'react';

function RoadmapView({ roadmap, onReset }) {
  const [expandedPhase, setExpandedPhase] = useState(0);
  const [completedTasks, setCompletedTasks] = useState({});

  const toggleTask = (phaseIdx, taskIdx) => {
    const key = `${phaseIdx}-${taskIdx}`;
    setCompletedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getPhaseProgress = (phaseIdx, tasks) => {
    const completed = tasks.filter((_, i) => completedTasks[`${phaseIdx}-${i}`]).length;
    return Math.round((completed / tasks.length) * 100);
  };

  const totalTasks = roadmap.phases.reduce((sum, p) => sum + p.tasks.length, 0);
  const totalCompleted = Object.values(completedTasks).filter(Boolean).length;
  const totalProgress = totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0;

  return (
    <div className="roadmap">
      <div className="roadmap-header">
        <div>
          <h2>{roadmap.title}</h2>
          <p className="summary">{roadmap.summary}</p>
          <span className="duration-badge">{roadmap.totalDuration}</span>
        </div>
        <button className="reset-btn" onClick={onReset}>새 로드맵</button>
      </div>

      <div className="total-progress">
        <div className="progress-info">
          <span>전체 진행률</span>
          <span>{totalProgress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${totalProgress}%` }} />
        </div>
      </div>

      <div className="timeline">
        {roadmap.phases.map((phase, phaseIdx) => {
          const isExpanded = expandedPhase === phaseIdx;
          const progress = getPhaseProgress(phaseIdx, phase.tasks);

          return (
            <div key={phaseIdx} className={`phase ${isExpanded ? 'expanded' : ''}`}>
              <div
                className="phase-header"
                onClick={() => setExpandedPhase(isExpanded ? -1 : phaseIdx)}
              >
                <div className="phase-indicator">
                  <div className={`phase-dot ${progress === 100 ? 'completed' : ''}`}>
                    {phase.phase}
                  </div>
                  {phaseIdx < roadmap.phases.length - 1 && <div className="phase-line" />}
                </div>
                <div className="phase-info">
                  <h3>{phase.name}</h3>
                  <span className="phase-duration">{phase.duration}</span>
                  <div className="phase-progress-mini">
                    <div className="progress-bar small">
                      <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <span>{progress}%</span>
                  </div>
                </div>
                <span className="expand-icon">{isExpanded ? '▲' : '▼'}</span>
              </div>

              {isExpanded && (
                <div className="phase-content">
                  <p className="phase-description">{phase.description}</p>

                  <div className="skills">
                    <h4>학습 기술</h4>
                    <div className="skill-tags">
                      {phase.skills.map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="tasks">
                    <h4>할 일 목록</h4>
                    {phase.tasks.map((task, taskIdx) => {
                      const key = `${phaseIdx}-${taskIdx}`;
                      return (
                        <div key={taskIdx} className={`task ${completedTasks[key] ? 'done' : ''}`}>
                          <label className="task-check">
                            <input
                              type="checkbox"
                              checked={!!completedTasks[key]}
                              onChange={() => toggleTask(phaseIdx, taskIdx)}
                            />
                            <span className="checkmark" />
                          </label>
                          <div className="task-info">
                            <strong>{task.title}</strong>
                            <p>{task.description}</p>
                            {task.resources && task.resources.length > 0 && (
                              <div className="resources">
                                {task.resources.map((r, i) => (
                                  <span key={i} className="resource">{r}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="milestone">
                    <strong>완료 기준:</strong> {phase.milestone}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {roadmap.tips && roadmap.tips.length > 0 && (
        <div className="tips">
          <h3>학습 팁</h3>
          <ul>
            {roadmap.tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RoadmapView;
