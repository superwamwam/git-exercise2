import { useState } from "react";
import "./Attendance.css";

interface AttendanceRecord {
  date: string;
  status: "出勤" | "缺勤" | "请假";
  course: string;
}

const Attendance: React.FC = () => {
  const [records] = useState<AttendanceRecord[]>([
    { date: "2025-07-24", status: "出勤", course: "计算机导论" },
    { date: "2025-07-23", status: "请假", course: "数据结构" },
    { date: "2025-07-22", status: "出勤", course: "操作系统" },
    { date: "2025-07-24", status: "出勤", course: "计算机网络" },
    { date: "2025-07-25", status: "缺勤", course: "python开发" }
  ]);

  const getStatusColor = (status: AttendanceRecord["status"]) => {
    switch (status) {
      case "出勤":
        return "green";
      case "缺勤":
        return "red";
      case "请假":
        return "orange";
      default:
        return "black";
    }
  };

  return (
    <div className="attendance">
      <h2>考勤记录</h2>
      <div className="records">
        {records.map((record, index) => (
          <div key={index} className="record-item">
            <span className="date">{record.date}</span>
            <span className="course">{record.course}</span>
            <span
              className="status"
              style={{ color: getStatusColor(record.status) }}
            >
              {record.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Attendance;
