import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import UsersTable from "./routes/UsersTable";
import UserFormRoute from "./routes/UserFormRoute";
import UserView from "./routes/UserView";
import { UserRegister } from "./components/LoginHandling/UserRegister";
import { UserLogin } from "./components/LoginHandling/UserLogin";
import { logoutUser } from "./features/form/accessSlice";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, currentUser } = useSelector((state) => state.access);

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  return (
    <BrowserRouter>
      <div className="app-root">
        <h1>React-Hook-Form with ReduxToolkit</h1>

        {isAuthenticated ? (
          <>
            <nav style={{ marginBottom: 12 }}>
              <Link to="/">Users</Link> | <Link to="/add">Add User</Link> |{" "}
              <span style={{ marginLeft: 8 }}>
                Welcome, <strong>{currentUser?.username}</strong>
              </span>{" "}
              |{" "}
              <button
                onClick={handleLogout}
                style={{
                  background: "none",
                  border: "none",
                  color: "#007bff",
                  cursor: "pointer",
                  textDecoration: "underline",
                  padding: 0,
                }}
              >
                Logout
              </button>
            </nav>

            <Routes>
              <Route path="/" element={<UsersTable />} />
              <Route path="/add" element={<UserFormRoute />} />
              <Route path="/edit/:id" element={<UserFormRoute />} />
              <Route path="/view/:id" element={<UserView />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </>
        ) : (
          <>
            <nav style={{ marginBottom: 12 }}>
              <Link to="/register">Register</Link> |{" "}
              <Link to="/login">Login</Link>
            </nav>

            <Routes>
              <Route path="/register" element={<UserRegister />} />
              <Route path="/login" element={<UserLogin />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
