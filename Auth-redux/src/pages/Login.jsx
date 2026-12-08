import {useAuthhook} from "../hooks/useAuthhook";

function Login() {

  let {formsubmitlogin,handleSubmit,register,errors,navigate,showPassword, setShowPassword} = useAuthhook();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <div className="w-full max-w-md bg-[#071827] border border-amber-300 rounded-2xl p-8 sm:p-10 shadow-xl">
        {/* Heading */}
        <div className="text-center mb-8 flex flex-col items-center">

        <img
          className="rounded-full"
          width={95}
          src="https://imgs.search.brave.com/ZguVnS_aw31GbOoXuoaqwRfSUvHecv-wp-0RDOKjdVk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDgv/Mjg0Lzg5Ni9zbWFs/bC9wcmVtaXVtLWdv/bGRlbi1kLWxldHRl/ci1sb2dvLWZyZWUt/dmVjdG9yLmpwZw"
          alt="LOGO"
        />

          <h1 className="text-3xl m-2 font-bold text-white">
            <span>
              Deep-<span className="text-amber-300">Mart</span>
            </span>
          </h1>
          <p className="text-[#8fa4b8] text-sm">
            Please login to your <span className="text-amber-300">account</span>
          </p>
        </div>

        <form onSubmit={handleSubmit(formsubmitlogin)} className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-amber-300 mb-2">
              Email Address
            </label>

            <input
              {...register("email", {
                required: "Email is required!",
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full bg-[#0d2235] border border-[#1c3a52] rounded-lg px-4 py-3 text-white placeholder-gray-300 outline-none focus:border-amber-300 transition"
            />

            {errors.email && (
              <p className="text-red-400 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-amber-300 mb-2">
              Password
            </label>

            <div className="flex items-center bg-[#0d2235] border border-[#1c3a52] rounded-lg pr-4 focus-within:border-amber-300 transition">
              <input
                {...register("password", {
                  required: "Password is required !!!",
                })}
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
                className="w-full bg-[#0d2235] rounded-lg px-4 py-3 text-white placeholder-gray-300 outline-none "
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-sm text-amber-300 hover:text-amber-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-amber-300 hover:bg-amber-500 text-gray-900 font-semibold text-xl py-3 rounded-lg transition duration-200 active:scale-[0.98]"
          >
            Login
          </button>
        </form>

        <div className="text-center mt-7 text-sm">
          <span className="text-[#8fa4b8]">If not registered ?</span>

          <a
            onClick={() => navigate("/register")}
            className="text-amber-300 font-semibold ml-1 hover:text-amber-500 transition cursor-pointer"
          >
            Create account
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;

