import React from "react";
import { useNavigate } from "react-router-dom";

const StudentCard = ({ student }) => {
  const navigate = useNavigate();

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100" style={{ cursor: "pointer" }} onClick={() => navigate(`/students/${student.id}`)}>
        <img src={student.image} className="card-img-top" alt={student.fullName} />
        <div className="card-body">
          <h5 className="card-title">{student.fullName}</h5>
          <p className="card-text">
            Group: {student.group} <br />
            Year: {student.year} <br />
            GPA: {student.gpa}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
