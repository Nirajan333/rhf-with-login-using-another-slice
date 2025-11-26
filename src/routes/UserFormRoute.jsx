import React from "react";
import { AddTodo } from "../components/AddTodo";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export const UserFormRoute = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const editData = useSelector((state) =>
    id ? state.user?.users.find((u) => u.id === id) : null
  );

  return (
    <div style={{ padding: 12 }}>
      <h2>{id ? "Edit User" : "Add User"}</h2>
      <AddTodo
        editData={editData}
        clearEdit={() => navigate("/")}
        onDone={() => navigate("/")}
      />
    </div>
  );
};

export default UserFormRoute;
