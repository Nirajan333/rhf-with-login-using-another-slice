import React from "react";
import "./FormDetail.css";

export const FormDetail = ({ todo }) => {
  if (!todo) {
    return <div className="tododetail-root">No user selected</div>;
  }

  return (
    <div className="tododetail-root user-detail">
      <h3 className="tododetail-title">User Details</h3>
      <div className="tododetail-body">
        <div>
          <strong>Name:</strong> {todo.name}
        </div>
        <div>
          <strong>Username:</strong> {todo.username}
        </div>
        <div>
          <strong>Email:</strong> {todo.email}
        </div>
        <div>
          <strong>Age:</strong> {todo.age}
        </div>
        <div>
          <strong>Country:</strong> {todo.country}
        </div>
        <div>
          <strong>Gender:</strong> {todo.gender}
        </div>
        <div>
          <strong>Skills:</strong> {(todo.skills || []).join(", ")}
        </div>
        <div>
          <strong>DOB:</strong> {todo.dob}
        </div>
        <div>
          <strong>About:</strong> {todo.about}
        </div>
        {todo.photo && (
          <div>
            <img
              src={todo.photo}
              alt="photo"
              style={{ width: 120, height: 120, objectFit: "cover" }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FormDetail;
