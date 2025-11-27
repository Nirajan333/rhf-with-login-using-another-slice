import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { registerUser } from "../../features/form/accessSlice";

export const UserRegister = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const schema = yup.object().shape({
    username: yup.string().required("Username is required"),
    password: yup.string().required("Password is required").min(6).max(20),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const onSubmit = (data) => {
    dispatch(registerUser(data));
    console.log(`Registration Successful for ${data.username}`);
    navigate(`/login`);
  };

  return (
    <div>
      <h1>User Register</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Username" {...register("username")} />
        <p style={{ color: "red" }}>{errors.username?.message}</p>
        <input type="password" placeholder="Password" {...register("password")} />
        <p style={{ color: "red" }}>{errors.password?.message}</p>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};
