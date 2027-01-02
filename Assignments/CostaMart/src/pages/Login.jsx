import { ArrowRight, Eye, EyeOff, Lock, Mail, Zap } from "lucide-react";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";

const Login = () => {
  const navigate = useNavigate();
  const { showPassword, setShowPassword } = useContext(MyStore);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // console.log(errors);

  const formData = (data) => {
    // console.log(data);

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (user) => user.email === data.email && user.password === data.password,
    );

    if (!foundUser) {
      alert("Invalid email and password");
      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        name: foundUser.name,
        email: foundUser.email,
        createdAt: foundUser.createdAt,
      }),
    );
    navigate("/main");
  };
  return (
    <div>
      <div className="min-h-screen flex">
        <div className="hidden lg:block w-[50%]">
          <div className="relative h-screen  flex flex-col overflow-hidden bg-[#111111] border-r border-white/80 p-10 xl:p-16 gap-4">
            {/* glow */}
            <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-red-500/10 blur-3xl" />

            {/* logo */}
            <div className="relative flex items-center gap-4">
              <div className="h-10 w-10 rounded-2xl bg-red-500 flex items-center justify-center">
                <Zap size={20} className="text-black fill-black" />
              </div>
              <h2 className="font-syne text-2xl font-bold text-white">
                Costa<span className="text-red-500">Mart</span>
              </h2>
            </div>

            {/* content */}
            <div className="relative my-auto">
              <p className="text-red-500 text-sm font-medium tracking-widest uppercase">
                Welcome back
              </p>

              <h1 className="mt-3 font-syne text-4xl xl:text-5xl font-bold leading-tight text-white">
                Shop the future.
                <br />
                <span className="text-red-500">Today.</span>
              </h1>

              <p className="mt-5 max-w-lg text-md w-full xl:w-[60%] leading-8 text-[#686868]">
                Thousands of products, lightning-fast delivery, and prices that
                make your wallet happy.
              </p>

              <div className="mt-16 grid grid-cols-3 gap-3 xl:gap-5">
                <div className="rounded-2xl border border-white/80 py-6 text-center">
                  <h3 className="font-syne text-2xl font-bold text-red-500">
                    20K+
                  </h3>
                  <p className="text-sm text-[#686868]">Products</p>
                </div>
                <div className="rounded-2xl border border-white/80 py-6 text-center">
                  <h3 className="font-syne text-2xl font-bold text-red-500">
                    50K+
                  </h3>
                  <p className="text-sm text-[#686868]">Users</p>
                </div>
                <div className="rounded-2xl border border-white/80 py-6 text-center">
                  <h3 className="font-syne text-2xl font-bold text-red-500">
                    4.9★
                  </h3>
                  <p className="text-sm text-[#686868]">Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center bg-black w-full lg:w-[50%] p-4 lg:p-0">
          <div className="border border-white/20 rounded-2xl p-6 sm:p-10 bg-[#151515] flex flex-col gap-5 w-full max-w-md lg:max-w-none lg:w-[70%] xl:w-[60%]">
            <div>
              <h1 className="text-white text-2xl font-semibold font-syne">
                Sign in
              </h1>
              <p className="text-[#686868] text-sm">
                Enter your credentials to continue
              </p>
            </div>
            <div>
              <form
                onSubmit={handleSubmit(formData)}
                className="flex flex-col gap-5 "
              >
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    {...register("email", {
                      required: "Please enter your email",
                    })}
                    type="email"
                    placeholder="Email address"
                    className="w-full pl-12 p-3 rounded-xl bg-[#2d2d2d] text-white"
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
                      required: "Enter your password",
                    })}
                    className=" rounded-xl bg-[#2d2d2d] text-white w-full pl-12 pr-12 p-3"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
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
                <div className="relative flex items-center justify-between gap-20">
                  <div className="flex flex-col gap-5 justify-center items-center w-full">
                    <button className="bg-red-500 text-white rounded-xl p-3 font-syne sonf-lg font-semibold cursor-pointer hover:bg-red-400 w-full">
                      Sign in
                      <ArrowRight
                        size={20}
                        className="absolute top-6 right-[calc(50%-3.5rem)] -translate-y-1/2 text-white-500"
                      />
                    </button>
                    <button className="bg-red-500 text-white rounded-xl p-3 font-syne sonf-lg font-semibold cursor-pointer hover:bg-red-400 w-full">
                      Continue with Google
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="flex justify-center">
              <p className="text-[#686868] text-sm">
                Don't have an account?
                <span className="text-red-500 font-semibold  hover:text-red-400">
                  <Link to={"/register"}> Create one</Link>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
