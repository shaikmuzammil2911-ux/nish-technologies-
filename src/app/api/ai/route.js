import { NextResponse } from 'next/server';

const KNOWLEDGE_BASE = [
  {
    keywords: ['stipend', 'salary', 'pay', 'money', '30000', '30,000'],
    reply:
      'Selected candidates who clear the NTI Qualifier Test receive a stipend-based internship of up to ₹30,000/month along with live industry mentorship and a verified completion certificate.',
  },
  {
    keywords: ['exam', 'test', 'qualifier', 'pattern', 'question', 'marks', 'time'],
    reply:
      'The NTI Qualifier Test consists of 45 multiple-choice questions (domain-specific + aptitude) with a 60-minute timer. You can take it directly from the Student Portal after registration.',
  },
  {
    keywords: ['domain', 'vlsi', 'ai', 'python', 'java', 'full stack', 'iot', 'data'],
    reply:
      'NTI offers 25+ domains including VLSI, AI & ML, Full Stack Web Development, Python, Java, Data Science, Cloud/IoT, Embedded Systems, UI/UX, and more. Visit /domains to explore all syllabi!',
  },
  {
    keywords: ['fee', 'price', 'cost', '153', '150', 'payment'],
    reply:
      'The examination fee is ₹150 + ₹3 platform fee (₹153 total), revealed after completing your application form, with instant UPI/Card/NetBanking checkout.',
  },
];

export async function POST(request) {
  try {
    const { message } = await request.json();
    const query = String(message || '').toLowerCase();

    const match = KNOWLEDGE_BASE.find((item) =>
      item.keywords.some((kw) => query.includes(kw))
    );

    const reply = match
      ? match.reply
      : 'Hi! I am Gattu Master AI 🤖. Ask me about NTI stipend internships (up to ₹30,000/mo), our 25+ tech domains, the 45-question Qualifier Test, or how to apply!';

    return NextResponse.json({
      reply,
      model: 'gattu-master-ai-node',
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: 'Invalid AI request' }, { status: 400 });
  }
}
