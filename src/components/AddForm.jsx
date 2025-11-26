import "./AddForm.css";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { addUser, updateUser } from "../features/todo/formSlice";

const schema = yup.object().shape({
  name: yup.string().required("Full name is required"),
  username: yup.string().required("Username is required"),
  age: yup
    .number()
    .typeError("Age must be a number")
    .required("Age is required")
    .min(18, "Must be at least 18"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 chars"),
  country: yup.string().required("Country is required"),
  gender: yup.string().required("Gender is required"),
  skills: yup.array().min(1, "Select at least one skill"),
  dob: yup.date().required("Date of birth is required"),
  about: yup.string(),
});

export const AddForm = ({ editData, clearEdit, onDone }) => {
  const dispatch = useDispatch();
  const [photoPreview, setPhotoPreview] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  useEffect(() => {
    if (editData) {
      // populate form
      const data = { ...editData };
      // ensure skills is array
      data.skills = data.skills || [];
      reset(data);
      setPhotoPreview(editData.photo || "");
    } else {
      reset();
      setPhotoPreview("");
    }
  }, [editData, reset]);

  const onFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result);
      // store photo preview in a hidden form value so it's submitted
      setValue("photo", reader.result);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    try {
      // convert skills to array if single value
      if (!Array.isArray(data.skills)) {
        data.skills = data.skills ? [data.skills] : [];
      }

      // normalize dob to YYYY-MM-DD string if it's a Date
      if (data.dob instanceof Date && !isNaN(data.dob)) {
        data.dob = data.dob.toISOString().slice(0, 10);
      }

      data.photo = data.photo || photoPreview || "";

      if (editData && editData.id) {
        data.id = editData.id;
        dispatch(updateUser(data));
        clearEdit && clearEdit();
      } else {
        dispatch(addUser(data));
      }

      reset();
      setPhotoPreview("");
      onDone && onDone();
    } catch (err) {
      // Defensive: don't let unexpected errors crash the app
      // Log and surface a simple error to the user
      // eslint-disable-next-line no-console
      console.error("Error submitting user form:", err);
      try {
        alert(
          "An error occurred while submitting the form. Check console for details."
        );
      } catch (_) {}
    }
  };

  return (
    <>
      <form
        className="addtodo-root user-form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <label>Full Name</label>
          <input
            placeholder="Ener Full Name"
            type="text"
            {...register("name")}
          />
          <div className="err">{errors.name?.message}</div>
        </div>

        <div>
          <label>Username</label>
          <input
            placeholder="Enter Username"
            type="text"
            {...register("username")}
          />
          <div className="err">{errors.username?.message}</div>
        </div>

        <div>
          <label>Age</label>
          <input placeholder="Your Age" type="number" {...register("age")} />
          <div className="err">{errors.age?.message}</div>
        </div>

        <div>
          <label>Email</label>
          <input type="email" {...register("email")} />
          <div className="err">{errors.email?.message}</div>
        </div>

        <div>
          <label>Password</label>
          <input type="password" {...register("password")} />
          <div className="err">{errors.password?.message}</div>
        </div>

        <div>
          <label>Country</label>
          <select {...register("country")}>
            <option value="">Select country</option>
            <option value="Nepal">Nepal</option>
            <option value="Finland">Finland</option>
            <option value="Australia">Australia</option>
            <option value="USA">USA</option>
            <option value="Canada">Canada</option>
          </select>
          <div className="err">{errors.country?.message}</div>
        </div>

        <div>
          <label>Gender</label>
          <div className="d-flex">
            <label>
              <input type="radio" value="Male" {...register("gender")} /> Male
            </label>
            <label>
              <input type="radio" value="Female" {...register("gender")} />{" "}
              Female
            </label>
            <label>
              <input type="radio" value="Other" {...register("gender")} /> Other
            </label>
          </div>
          <div className="err">{errors.gender?.message}</div>
        </div>

        <div>
          <label>Skills</label>
          <div className="d-flex">
            <label>
              <input
                type="checkbox"
                value="JavaScript"
                {...register("skills")}
              />{" "}
              JavaScript
            </label>
            <label>
              <input type="checkbox" value="React" {...register("skills")} />{" "}
              React
            </label>
            <label>
              <input type="checkbox" value="Node.js" {...register("skills")} />{" "}
              Node.js
            </label>
            <label>
              <input type="checkbox" value="Python" {...register("skills")} />{" "}
              Python
            </label>
          </div>
          <div className="err">{errors.skills?.message}</div>
        </div>

        <div>
          <label>Date of Birth</label>
          <input type="date" {...register("dob")} />
          <div className="err">{errors.dob?.message}</div>
        </div>

        <div>
          <label>About Me</label>
          <textarea {...register("about")} />
        </div>

        <div>
          <label>Photo</label>
          <input type="file" accept="image/*" onChange={onFileChange} />
          {photoPreview && (
            <div>
              <img
                src={photoPreview}
                alt="preview"
                style={{ width: 80, height: 80, objectFit: "cover" }}
              />
            </div>
          )}
          <input type="hidden" {...register("photo")} />
        </div>

        <div className="controls">
          <button type="submit">{editData ? "Update User" : "Add User"}</button>
          {editData && (
            <button
              type="button"
              onClick={() => {
                if (clearEdit) clearEdit();
                reset();
                setPhotoPreview("");
                if (onDone) onDone();
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </>
  );
};
