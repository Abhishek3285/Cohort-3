import { ArrowRight, Eye, EyeOff, Lock, Mail, User, Zap } from "lucide-react";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";

const SignUp = () => {
  const { showPassword, setShowPassword } = useContext(MyStore);
  const navigate = useNavigate();
  let {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
  console.log(errors);
  const formData = (data) => {
    console.log(data);

   const users = JSON.parse(localStorage.getItem("users")) || [];

    const alreadyExists = users.some((user) => user.email === data.email);

    if (alreadyExists) {
      alert("Email already exists");
      return;
    }
    users.push({
      name: data.name,
      email: data.email,
      password: data.password,
      createdAt: new Date().toISOString(),
    });
    new Date(users.createdAt).toLocaleString("en-IN");
    localStorage.setItem("users", JSON.stringify(users));
    reset();
    navigate("/login");
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 items-center justify-center bg-black min-h-screen w-full px-4 py-6">
        {/* {logo} */}
        <div className="relative flex items-center gap-4">
          <div className="h-10 w-10 rounded-2xl bg-red-500 flex items-center justify-center">
            <Zap size={20} className="text-black fill-black" />
          </div>
          <h2 className="font-syne text-2xl font-bold text-white">
            Sky<span className="text-red-500">Mart</span>
          </h2>
        </div>
        {/* {form} */}
        <div className="border border-white/20 rounded-2xl p-6 sm:p-10 bg-[#151515] flex flex-col gap-6 sm:gap-8 w-full max-w-md lg:max-w-none lg:w-auto lg:min-w-[33%]">
          <div>
            <h1 className="text-white text-2xl font-semibold font-syne">
              Create account
            </h1>
            <p className="text-[#686868] text-sm">
              Join SkyMart and start shopping
            </p>
          </div>
          <div>
            <form
              onSubmit={handleSubmit(formData)}
              className="flex flex-col gap-5 "
            >
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  {...register("name", { required: "Name is required" })}
                  type="text"
                  placeholder="Full name"
                  className="w-full pl-12  rounded-xl bg-[#2d2d2d] h-10 text-[0.9rem] text-white"
                />
              </div>
              {errors.name && (
                <p className="text-red-500 text-sm" role="alert">
                  {errors.name.message}
                </p>
              )}
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[a-zA-Z]{2,}$/,
                      message: "Enter valid email",
                    },
                  })}
                  type="email"
                  placeholder="Email address"
                  className="w-full pl-12  rounded-xl bg-[#2d2d2d] text-white h-10 text-[0.8rem]"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm" role="alert">
                  {errors.email.message}
                </p>
              )}

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2  -translate-y-1/2 text-gray-500"
                />
                <input
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                  })}
                  className=" rounded-xl bg-[#2d2d2d] text-white w-full pl-12 pr-12 h-10 text-[0.8rem]"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password (min 6 chars)"
                />
                {showPassword ? (
                  <EyeOff
                    onClick={() => setShowPassword(!showPassword)}
                    size={18}
                    className="absolute right-4 cursor-pointer top-1/2  -translate-y-1/2 text-gray-500"
                  />
                ) : (
                  <Eye
                    onClick={() => setShowPassword(!showPassword)}
                    size={18}
                    className="absolute right-4 cursor-pointer top-1/2  -translate-y-1/2 text-gray-500"
                  />
                )}
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm" role="alert">
                  {errors.password.message}
                </p>
              )}
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2  -translate-y-1/2 text-gray-500"
                />
                <input
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watch("password") || "Password do not match",
                  })}
                  className=" rounded-xl bg-[#2d2d2d] text-white w-full pl-12 h-10 text-[0.8rem]"
                  type="password"
                  placeholder="Confirm password"
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm" role="alert">
                  {errors.confirmPassword.message}
                </p>
              )}
              <div className="relative flex items-center justify-center gap-20">
                <button className="bg-red-500 text-white rounded-xl p-3 font-syne sonf-lg font-semibold  w-full  cursor-pointer hover:bg-red-400">
                  Create Account
                  <ArrowRight
                    size={20}
                    className="absolute top-1/2 right-[calc(50%-6rem)] -translate-y-1/2 text-white-500"
                  />
                </button>
              </div>
            </form>
          </div>
          <div className="flex justify-center">
            <p className="text-[#686868] text-sm">
              Already have an account?
              <span className="text-red-500 font-semibold  hover:text-red-400">
                <Link to={"/login"}> Sign in</Link>
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
