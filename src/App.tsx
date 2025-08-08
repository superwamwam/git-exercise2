import StudentInfo from "./components/StudentInfo";
import GradeStats from "./components/GradeStats";
import CourseList from "./components/CourseList";
import Attendance from "./components/Attendance";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>学生信息管理系统</h1>
      <div className="container">
        <StudentInfo />
        <GradeStats />
        <CourseList />
        <Attendance />
      </div>
    </div>
  );
}

export default App;
