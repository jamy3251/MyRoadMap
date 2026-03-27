import React from 'react';

function Loading() {
  return (
    <div className="loading">
      <div className="spinner" />
      <p>AI가 맞춤 로드맵을 설계하고 있습니다...</p>
      <p className="loading-sub">잠시만 기다려주세요</p>
    </div>
  );
}

export default Loading;
