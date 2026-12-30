import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { addUser } from "../features/authSlice";
export const useAuth = () => {
  let dispatch = useDispatch();
  let navigate = useNavigate();
  const [registeredUsers, setRegisteredUsers] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const registerFormData = (data) => {
    let arr = [...registeredUsers, data];
    setRegisteredUsers(arr);
    localStorage.setItem("registeredUsers", JSON.stringify(arr));
    toast.success("user registered successfully");
    reset();
    navigate("/");
  };
  const loginFormData = (data) => {
    let user = registeredUsers.find((val) => {
      return val.email === data.email && val.password === data.password;
    });
    if (!user) {
      toast.error("Wrong email and Password");
      return;
    }
    dispatch(addUser(user));
    localStorage.setItem("loggedInUser",JSON.stringify(user))
    toast.success("user logged in");
    reset();
  };
  return {
    navigate,
    register,
    handleSubmit,
    reset,
    errors,
    loginFormData,
    registerFormData,
  };
};
