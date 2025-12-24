import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import students from "../data/students";

const StudentDetail = () => {
  const { id } = useParams();
  const student = students.find((s) => s.id === parseInt(id));
  const navigate = useNavigate();

  if (!student) return <p>Student not found</p>;

  return (
    <div className="container mt-4">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        Back to list
      </button>
      <div className="card">
        <img src={student.image} className="card-img-top img-fluid" alt={student.fullName} />
        <div className="card-body">
          <h3>{student.fullName}</h3>
          <p>ID: {student.id}</p>
          <p>Group: {student.group}</p>
          <p>Year: {student.year}</p>
          <p>GPA: {student.gpa}</p>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
