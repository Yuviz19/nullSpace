import { useState } from "react";
import { useNavigate } from "react-router";
import { login as authLogin } from "../store/auth.slice.js";
import Button from "./Button.jsx";
import Input from "./Input.jsx";
import { useDispatch } from "react-redux";
import authService from "../appwrite/auth.service";
import { useForm } from "react-hook-form";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [error, setError] = useState(null);

  const login = async (data) => {
    setError("");
    try {
      const session = await authService.login(data);
      if (!session) {
        setError("Invalid email or password");
        return;
      }

      const userData = await authService.getCurrentUser();
      if (userData) {
        dispatch(authLogin(userData));
        navigate("/");
      } else {
        setError("Could not load User Profile");
      }
    } catch (err) {
      setError(err?.message || "Error while logging in");
    }
  };

  return (
    <div>
      <div>
        <h2>Login to your account</h2>
        {error && <p>{error}</p>}
      </div>
      <form onSubmit={handleSubmit(login)}>
        <Input
          label="Email"
          placeholder="Email..."
          type="email"
          {...register("email", {
            required: "Email is required",
            validate: {
              matchPattern: (value) =>
                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
                  value,
                ) || "Email must be valid",
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
        <Input
          label="Password"
          placeholder="Password..."
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password should be minimum 8 characters long",
            },
            maxLength: {
              value: 64,
              message: "Password must be at most 64 characters",
            },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
        <Button name="Sign In" type="submit" />
      </form>
    </div>
  );
}
