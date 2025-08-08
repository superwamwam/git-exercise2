import React, { useState } from "react";
import "./CourseList.css";

interface Course {
  id: string;
  name: string;
  teacher: string;
  credits: number;
}

const CourseList: React.FC = () => {
  const [courses] = useState<Course[]>([
    { id: "CS101", name: "计算机导论", teacher: "李教授", credits: 3 },
    { id: "CS102", name: "数据结构", teacher: "王教授", credits: 4 },
    { id: "CS103", name: "操作系统", teacher: "张教授", credits: 4 },
  ]);

  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="course-list">
      <h2>课程列表</h2>
      <div>
        <input
          type="text"
          placeholder="搜索课程..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-box"
        />
      </div>
      <div className="courses">
        {filteredCourses.map((course) => (
          <div key={course.id} className="course-card">
            <h3>{course.name}</h3>
            <p>
              <strong>课程编号：</strong>
              {course.id}
            </p>
            <p>
              <strong>任课教师：</strong>
              {course.teacher}
            </p>
            <p>
              <strong>学分：</strong>
              {course.credits}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseList;