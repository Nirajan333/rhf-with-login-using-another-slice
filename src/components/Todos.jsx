import "./Todos.css";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteUser } from "../features/todo/todoSlice";
import { useNavigate } from "react-router-dom";

export const Todos = () => {
  const users = useSelector((state) => state.user?.users || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="todos-root">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div className="todos-title">Users</div>
        <div>
          <button onClick={() => navigate("/add")}>Add User</button>
        </div>
      </div>

      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Country</th>
            <th>Gender</th>
            <th>Skills</th>
            <th>DOB</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td data-label="Name">{u.name}</td>
              <td data-label="Email">{u.email}</td>
              <td data-label="Age">{u.age}</td>
              <td data-label="Country">{u.country}</td>
              <td data-label="Gender">{u.gender}</td>
              <td data-label="Skills">{(u.skills || []).join(", ")}</td>
              <td data-label="DOB">{u.dob}</td>
              <td data-label="Actions">
                <button onClick={() => navigate(`/view/${u.id}`)}>View</button>
                <button onClick={() => navigate(`/edit/${u.id}`)}>Edit</button>
                <button onClick={() => dispatch(deleteUser(u.id))}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
