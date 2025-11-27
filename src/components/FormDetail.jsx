import React from "react";
import "./FormDetail.css";

export const FormDetail = ({ form }) => {
  if (!form) {
    return <div className="formdetail-root">No user selected</div>;
  }

  return (
    <div className="formdetail-root user-detail">
      <h3 className="formdetail-title">User Details</h3>
      <div className="formdetail-body">
        <div>
          <strong>Name:</strong> {form.name}
        </div>
        <div>
          <strong>Username:</strong> {form.username}
        </div>
        <div>
          <strong>Email:</strong> {form.email}
        </div>
        <div>
          <strong>Age:</strong> {form.age}
        </div>
        <div>
          <strong>Country:</strong> {form.country}
        </div>
        <div>
          <strong>Gender:</strong> {form.gender}
        </div>
        <div>
          <strong>Skills:</strong> {(form.skills || []).join(", ")}
        </div>
        <div>
          <strong>DOB:</strong> {form.dob}
        </div>
        <div>
          <strong>About:</strong> {form.about}
        </div>
        {form.photo && (
          <div>
            <img
              src={form.photo}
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
