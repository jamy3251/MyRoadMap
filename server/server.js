import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Anthropic from '@anthropic-ai/sdk';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.post('/api/roadmap', async (req, res) => {
  const { goal, currentLevel, duration } = req.body;

  if (!goal) {
    return res.status(400).json({ error: '목표를 입력해주세요.' });
  }

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: `당신은 커리어 코치이자 학습 설계 전문가입니다. 사용자의 목표에 맞는 상세한 학습 로드맵을 JSON 형식으로 생성해주세요.

목표: ${goal}
현재 수준: ${currentLevel || '초보자'}
희망 기간: ${duration || '6개월'}

다음 JSON 형식으로만 응답해주세요 (다른 텍스트 없이):
{
  "title": "로드맵 제목",
  "summary": "한줄 요약",
  "totalDuration": "총 소요 기간",
  "phases": [
    {
      "phase": 1,
      "name": "단계 이름",
      "duration": "소요 기간",
      "description": "단계 설명",
      "skills": ["학습할 기술1", "학습할 기술2"],
      "tasks": [
        { "title": "구체적 할일", "description": "상세 설명", "resources": ["추천 리소스"] }
      ],
      "milestone": "이 단계 완료 기준"
    }
  ],
  "tips": ["전반적인 학습 팁들"]
}`
        }
      ]
    });

    const content = message.content[0].text;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: 'AI 응답을 파싱할 수 없습니다.' });
    }

    const roadmap = JSON.parse(jsonMatch[0]);
    res.json(roadmap);
  } catch (error) {
    console.error('API Error:', error.message);
    res.status(500).json({ error: 'AI 로드맵 생성에 실패했습니다. API 키를 확인해주세요.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 서버가 http://localhost:${PORT} 에서 실행중입니다`);
});
