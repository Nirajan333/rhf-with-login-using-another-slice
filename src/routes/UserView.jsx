import React from "react";
import { useSelector } from "react-redux";
import { TodoDetail } from "../components/TodoDetail";
import { useParams } from "react-router-dom";

export const UserView = () => {
  const { id } = useParams();
  const user = useSelector((state) =>
    id ? state.user?.users.find((u) => u.id === id) : null
  );

  return (
    <div style={{ padding: 12 }}>
      <h2>View User</h2>
      <TodoDetail todo={user} />
    </div>
  );
};

export default UserView;
