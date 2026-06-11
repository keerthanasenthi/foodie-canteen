import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginSignupPage = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const adminUser = {
    username: "admin",
    password: "admin123",
    role: "admin",
  };

  const [users, setUsers] = useState([
    {
      username: "user1",
      password: "password1",
      role: "user",
    },
    {
      username: "user2",
      password: "password2",
      role: "user",
    },
    adminUser,
  ]);

  const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password
    );

    if (user) {
      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      localStorage.setItem(
        "role",
        user.role
      );

      localStorage.setItem(
        "username",
        user.username
      );

      alert(`Welcome ${user.username}!`);

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }

      window.location.reload();
    } else {
      alert(
        "Invalid credentials. Please try again."
      );
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (
      username.toLowerCase() === "admin"
    ) {
      alert(
        "Cannot register with admin username."
      );
      return;
    }

    const isUserExists = users.some(
      (u) => u.username === username
    );

    if (isUserExists) {
      alert(
        "Username already exists."
      );
      return;
    }

    setUsers([
      ...users,
      {
        username,
        password,
        role: "user",
      },
    ]);

    alert(
      "Registration successful! Please login."
    );

    setUsername("");
    setPassword("");
    setIsRegistering(false);
  };

  return (
    <div>
      <center>
        <h1>
          {isRegistering
            ? "Register"
            : "Login"}
        </h1>

        <form
          onSubmit={
            isRegistering
              ? handleRegister
              : handleLogin
          }
        >
          <label>
            Username:
            <input
              type="text"
              value={username}
              onChange={(e) =>
                setUsername(
                  e.target.value
                )
              }
              required
            />
          </label>

          <br />

          <label>
            Password:
            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
            />
          </label>

          <br />

          <button type="submit">
            {isRegistering
              ? "Register"
              : "Login"}
          </button>
        </form>

        <p>
          {isRegistering ? (
            <>
              Already have an account?{" "}
              <button
                onClick={() =>
                  setIsRegistering(false)
                }
              >
                Go to Login
              </button>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <button
                onClick={() =>
                  setIsRegistering(true)
                }
              >
                Create Account
              </button>
            </>
          )}
        </p>
      </center>
    </div>
  );
};

export default LoginSignupPage;