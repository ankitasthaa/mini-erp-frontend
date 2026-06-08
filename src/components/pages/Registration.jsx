import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import RegistrationCard from "../auth/registrationCard";
import { endpoints } from "../../constants/endpoints";

export default function Registration() {
  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const postData = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    console.log(JSON.stringify(postData));
    const response = await fetch(endpoints.registration, {
      method: "POST", // Specify the method
      headers: {
        "Content-Type": "application/json", // Inform the server the data is JSON
      },
      body: JSON.stringify(postData), // Convert the JavaScript object to a JSON string
    });

    const contentType = response.headers.get("content-type") || "";
    const responseBody = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    console.log("Status:", response.status, response.statusText);
    console.log("Response body:", responseBody);

    if (response.ok) {
      console.log("Registered");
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
          <RegistrationCard>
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

              <div className="space-y-1 pb-3">
                <label htmlFor="password" className="block text-sm font-medium">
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

              <div>
                <button
                  type="submit"
                  className="cursor-pointer hover:bg-[#6b878e] hover:text-white w-full rounded-md bg-white px-4 py-2 text-base font-semibold text-[#749499]"
                >
                  Sign up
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
                    Continue with Google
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
                    Continue with Facebook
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
                    Continue with Apple
                  </span>
                </button>
              </div>
            </form>
          </RegistrationCard>
        </div>
      </div>
    </div>
  );
}
