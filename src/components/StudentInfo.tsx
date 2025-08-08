import { useState } from "react";
import "./StudentInfo.css";

interface Student {
  id: string;
  name: string;
  grade: string;
  major: string;
}

const StudentInfo: React.FC = () => {
  const [student] = useState<Student>({
    id: "2023001",
    name: "张三",
    grade: "大三",
    major: "计算机科学",
  }
);

  return (
    <div className="student-info">
      <h2>学生信息</h2>
      <div className="info-card">
        <p>
          <strong>学号：</strong>
          {student.id}
          {student.id}
        </p>
        <p>
          <strong>姓名：</strong>
          {student.name}
          {student.name}
        </p>
        <p>
          <strong>年级：</strong>
          {student.grade}
        </p>
        <p>
          <strong>专业：</strong>
          {student.major}
        </p>
      </div>
    </div>
  );
};

export default StudentInfo;
