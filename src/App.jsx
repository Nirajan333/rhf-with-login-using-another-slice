import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UsersTable from "./routes/UsersTable";
import UserFormRoute from "./routes/UserFormRoute";
import UserView from "./routes/UserView";

function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <h1>React-Hook-Form with ReduxToolkit</h1>
        <nav style={{ marginBottom: 12 }}>
          <Link to="/">Users</Link> | <Link to="/add">Add User</Link>
        </nav>

        <Routes>
          <Route path="/" element={<UsersTable />} />
          <Route path="/add" element={<UserFormRoute />} />
          <Route path="/edit/:id" element={<UserFormRoute />} />
          <Route path="/view/:id" element={<UserView />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
