import { useState, useCallback } from 'react';

const MOCK_RESPONSES = [
  {
    answer:
      "Based on the uploaded documents, this institution offers a wide range of undergraduate and postgraduate programs across faculties including Arts, Science, Engineering, and Business Management.\n\nKey programs include:\n- **Bachelor of Science** (various disciplines)\n- **Bachelor of Arts**\n- **Master of Business Administration (MBA)**\n- **Master of Engineering**\n\nAdmission is competitive and based on national examination results.",
    sources: [
      { content: "The Faculty of Engineering offers programs in Civil, Electrical, and Mechanical Engineering with a four-year curriculum designed to meet industry standards.", document_name: "Prospectus_2024.pdf", page_number: 12, relevance_score: 0.94 },
      { content: "Undergraduate admissions are based on A/L results with minimum cut-off marks determined annually by the University Grants Commission.", document_name: "Admissions_Guide.pdf", page_number: 3, relevance_score: 0.87 },
    ],
  },
  {
    answer:
      "The admission requirements vary by faculty and program level:\n\n**Undergraduate:**\n- Minimum 3 passes at A/L examination in relevant subjects\n- Qualifying score as set by the University Grants Commission\n- English proficiency may be required for certain programs\n\n**Postgraduate:**\n- Relevant bachelor's degree with minimum GPA of 3.0\n- Work experience (for professional programs)\n- Reference letters and personal statement",
    sources: [
      { content: "Applicants must present their A/L results with a minimum of 3 passes, including subjects relevant to the chosen faculty. English language competency is assessed for all programs.", document_name: "Admissions_Guide.pdf", page_number: 5, relevance_score: 0.96 },
    ],
  },
  {
    answer:
      "The campus provides modern facilities to support student life and academic excellence:\n\n- **Libraries**: Central library with over 200,000 volumes and 24/7 digital access\n- **Laboratories**: State-of-the-art science, engineering, and computing labs\n- **Sports**: Swimming pool, cricket ground, indoor sports complex\n- **Accommodation**: On-campus hostels for approximately 2,000 students\n- **Health**: On-campus medical center with qualified doctors\n- **Dining**: Multiple cafeterias with affordable meal options",
    sources: [
      { content: "The main library houses an extensive collection of academic resources and provides access to major online databases including JSTOR, IEEE Xplore, and ScienceDirect.", document_name: "Campus_Guide.pdf", page_number: 8, relevance_score: 0.91 },
      { content: "Student accommodation is available on a first-come, first-served basis for freshers. Applications should be submitted before the commencement of the academic year.", document_name: "Campus_Guide.pdf", page_number: 14, relevance_score: 0.82 },
    ],
  },
  {
    answer:
      "The institution has an active career services centre that connects students with employment opportunities:\n\n- Annual career fair with 100+ participating companies\n- Internship placement assistance\n- CV writing and interview coaching workshops\n- Alumni mentorship network with over 50,000 graduates\n- Graduate employment rate of approximately 87% within 6 months of graduation",
    sources: [
      { content: "The Career Guidance Unit organises an annual career fair each January, attracting leading employers from the private and public sectors.", document_name: "Student_Handbook.pdf", page_number: 22, relevance_score: 0.89 },
    ],
  },
];

export function useChat(institutionId) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (question) => {
    const userMessage = { role: 'user', content: question };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setError(null);

    await new Promise((r) => setTimeout(r, 1400 + Math.random() * 800));

    const mock = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
    const assistantMessage = {
      role: 'assistant',
      content: mock.answer,
      sources: mock.sources,
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setLoading(false);
    return mock;
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, loading, error, sendMessage, clearChat };
}
