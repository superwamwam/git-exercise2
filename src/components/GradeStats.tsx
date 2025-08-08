import { useState } from "react";
import "./GradeStats.css";

interface GradeData {
  subject: string;
  score: number;
}

const GradeStats: React.FC = () => {
  const [grades] = useState<GradeData[]>([
    { subject: "数学", score: 85 },
    { subject: "英语", score: 90 },
    { subject: "计算机", score: 95 },
  ]);

  const average =
    grades.reduce((acc, curr) => acc + curr.score, 0) / grades.length;

  return (
    <div className="grade-stats">
      <h2>成绩统计</h2>
      <div className="grades-list">
        {grades.map((grade, index) => (
          <div key={index} className="grade-item">
            <span>{grade.subject}：</span>
            <span>{grade.score}分</span>
          </div>
        ))}
      </div>
      <div className="average">
        <strong>平均分：</strong> {average.toFixed(2)}
      </div>
    </div>
  );
};

export default GradeStats;
