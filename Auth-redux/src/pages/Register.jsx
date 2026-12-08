import {useAuthhook} from "../hooks/useAuthhook";

function Register() {

  let {formsubmit,handleSubmit,register,errors,navigate,showPassword, setShowPassword} = useAuthhook();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#040d18] px-4 py-10">
      <div className="w-full max-w-md bg-[#071827] border border-amber-300 rounded-2xl p-8 sm:p-10 shadow-xl">

        {/* Heading */}
        <div className="text-center mb-8 flex flex-col items-center">

        <img
          className="rounded-full"
          width={95}
          src="https://imgs.search.brave.com/ZguVnS_aw31GbOoXuoaqwRfSUvHecv-wp-0RDOKjdVk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDgv/Mjg0Lzg5Ni9zbWFs/bC9wcmVtaXVtLWdv/bGRlbi1kLWxldHRl/ci1sb2dvLWZyZWUt/dmVjdG9yLmpwZw"
          alt="LOGO"
        />

          <h1 className="text-3xl font-bold text-white">
            Deep-<span className="text-amber-300">Mart</span>
          </h1>

          <p className="text-[#8fa4b8] mt-2 text-sm">
            Join us and start <span className="text-amber-300">shopping</span> today!
          </p>
        </div>

        <form
          onSubmit={handleSubmit(formsubmit)}
          className="space-y-5"
        >

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-amber-300 mb-2">
              Full Name
            </label>

            <input
              {...register("name", {
                required: "Name is required!",
              })}
              type="text"
              placeholder="Enter your full name"
              className="w-full bg-[#0d2235] border border-[#1c3a52] rounded-lg px-4 py-3 text-white placeholder-gray-300 outline-none focus:border-amber-300 transition"
            />

            {errors.name && (
              <p className="text-red-400 text-xs mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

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
                  required: "Password is required!",
                  minLength: {
                    value: 6,
                    message: "Minimum six characters required!",
                  },
                })}
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                className="w-full bg-transparent px-4 py-3 text-white placeholder-gray-300 outline-none"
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

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full bg-amber-300 hover:bg-amber-500 text-gray-900 text-xl font-semibold py-3 rounded-lg transition duration-300 active:scale-[0.98]"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <div className="text-center mt-7 text-sm">
          <span className="text-[#8fa4b8]">
            Already registered?
          </span>

          <a
            onClick={() => navigate("/")}
            className="text-amber-300 font-semibold ml-1 hover:text-amber-500 transition cursor-pointer"
          >
            Login
          </a>
        </div>

      </div>
    </div>
  );
}

export default Register;

