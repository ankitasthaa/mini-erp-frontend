import { Link, useNavigate } from "react-router-dom";
import LoginCard from "../auth/LoginCard";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const postData = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    console.log(JSON.stringify(postData));
    const response = await fetch(
      "https://localhost:7050/api/auth/login?useCookies=true",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
        credentials: "include",
      }
    );

    const contentType = response.headers.get("content-type") || "";
    const responseBody = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    console.log("Status:", response.status, response.statusText);
    console.log("Response body:", responseBody);

    if (response.ok) {
      console.log("Logged in");
      navigate("/dashboard");
    } else {
      console.log("Failed");
    }
  };

  return (
    <div className="flex w-full items-center overflow-x-hidden md:justify-center">
      <div className="mx-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white lg:flex-row lg:items-stretch content-center">
        <div className="hidden lg:block lg:w-1/2">
          <img
            src="man.png"
            alt="Person working at a laptop"
            className="h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex w-full items-center justify-center p-4 sm:p-6 lg:w-1/2 lg:justify-end lg:px-10 lg:py-0">
          <LoginCard>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="email" className="block text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email or mobile number"
                  className="w-full rounded-md bg-white px-3 py-2 text-sm text-black"
                />
              </div>

              <div className="mb-1">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium mb-1"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Password"
                  className="w-full rounded-md bg-white px-3 py-2 text-sm text-black"
                />
              </div>

              <div className="grid justify-end">
                <Link to="/" className=" text-xs underline">
                  <span>Forgot Password?</span>
                </Link>
              </div>
              <div>
                <button
                  type="submit"
                  className="cursor-pointer hover:bg-[#6b878e] hover:text-white w-full rounded-md bg-white px-4 py-2 text-base font-semibold text-[#749499]"
                >
                  Sign in
                </button>
              </div>

              <div className="my-3 flex items-center gap-3 text-xs text-[#e5e5e5e5] space-y-2">
                <div className="h-px flex-1 bg-[#e5e5e5e5]" />
                <span className="whitespace-nowrap">OR CONTINUE WITH</span>
                <div className="h-px flex-1 bg-[#e5e5e5e5]" />
              </div>

              <div className="flex justify-center ">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-3 py-2.5 text-[#749499] hover:bg-[#6b878e] hover:text-white"
                >
                  <FcGoogle className="flex items-center" />
                  <span className="flex items-center text-sm">
                    Sign in with Google
                  </span>
                </button>
              </div>

              <div className="flex justify-center ">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-3 py-2.5 text-[#749499] hover:bg-[#6b878e] hover:text-white"
                >
                  <FaFacebook className="flex text-[#0166E9]" />
                  <span className="flex items-center text-sm">
                    Sign in with Facebook
                  </span>
                </button>
              </div>

              <div className="flex justify-center ">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-3 py-2.5 text-[#749499] hover:bg-[#6b878e] hover:text-white"
                >
                  <FaApple className="flex items-center text-black" />
                  <span className="flex items-center text-sm">
                    Sign in with Apple
                  </span>
                </button>
              </div>
            </form>
          </LoginCard>
        </div>
      </div>
    </div>
  );
}
