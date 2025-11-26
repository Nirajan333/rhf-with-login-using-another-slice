import React from "react";
import { Todos } from "../components/Todos";

export const UsersTable = () => {
  return (
    <div style={{ padding: 12 }}>
      <h2>Users</h2>
      <Todos />
    </div>
  );
};

export default UsersTable;
