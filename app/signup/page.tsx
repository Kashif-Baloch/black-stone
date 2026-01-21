"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";

const Page = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    isAcceptTerms: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Success - store user session and redirect
        localStorage.setItem("user", JSON.stringify(data.user));
        sessionStorage.setItem("user", JSON.stringify(data.user));
        window.dispatchEvent(new Event("userLogin"));
        router.push("/");
      } else {
        // Error - display error message
        setError(data.error || "Failed to create account");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <main className="min-h-screen bg-black text-white relative overflow-hidden">
        <Navbar />
        <div className="absolute z-0 -top-20 -right-20 w-148 h-148 rounded-full bg-[#FB03F5] shadow-xl shadow-[#FB03F5]/50 filter blur-[10rem] opacity-60"></div>
        <div className="absolute z-0 -bottom-60 -left-20 w-104 h-104 rounded-full bg-[#FB03F5] shadow-xl shadow-[#FB03F5]/50 filter blur-[10rem] opacity-60"></div>

        <div
          className="container py-5 px-4 flex flex-col sm:justify-center sm:items-center max-sm:pt-10 min-h-screen relative z-10 m-auto"
          style={{ opacity: 1, transform: "none" }}
        >
          <div className="auth-card backdrop-blur-lg py-8 px-4 sm:px-5 relative z-50 max-sm:pt-10 bg-white/10 rounded-2xl border border-white/20 shadow-2xl">
            <div className="text-center">
              <h2 className="sm:text-[32px] text-[28px] font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Create an Account
              </h2>
              <p className="text-gray-300">Join the future of AI investing</p>
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
                {error}
              </div>
            )}
            <form className="space-y-4 sm:pt-6 pt-10" onSubmit={handleSubmit}>
              <div
                className="group flex flex-col data-[hidden=true]:hidden w-full"
                data-slot="base"
                data-filled="true"
                data-filled-within="true"
                data-has-elements="true"
                data-has-label="true"
              >
                <label
                  data-slot="label"
                  className="text-sm font-medium text-gray-300 mb-2 block"
                  id="react-aria9604718337-«r1»"
                  htmlFor="react-aria9604718337-«r0»"
                >
                  Full Name
                </label>
                <div data-slot="main-wrapper" className="h-full flex flex-col">
                  <div
                    data-slot="input-wrapper"
                    className="relative w-full inline-flex tap-highlight-transparent flex-row items-center shadow-lg px-3 gap-3 bg-white/10 backdrop-blur-md border border-white/20 data-[hover=true]:bg-white/20 data-[hover=true]:border-white/30 group-data-[focus=true]:bg-white/20 group-data-[focus=true]:border-blue-400/50 h-12 rounded-xl transition-all duration-300 ease-in-out outline-none group-data-[focus-visible=true]:z-10 group-data-[focus-visible=true]:ring-2 group-data-[focus-visible=true]:ring-blue-400/50 group-data-[focus-visible=true]:ring-offset-2 group-data-[focus-visible=true]:ring-offset-background"
                    style={{ cursor: "text" }}
                  >
                    <div
                      data-slot="inner-wrapper"
                      className="inline-flex w-full items-center h-full box-border"
                    >
                      <input
                        data-slot="input"
                        data-type="text"
                        className="w-full font-normal bg-transparent placeholder:text-gray-400 focus-visible:outline-none text-white data-[has-start-content=true]:ps-1.5 data-[has-end-content=true]:pe-1.5 data-[type=color]:rounded-none file:cursor-pointer file:bg-transparent file:border-0 autofill:bg-transparent bg-clip-text text-small group-data-[has-value=true]:text-white"
                        placeholder="Enter your full name"
                        tabIndex={0}
                        id="react-aria9604718337-«r0»"
                        aria-labelledby="react-aria9604718337-«r1»"
                        type="text"
                        value={formData.fullName}
                        name="fullName"
                        onChange={handleChange}
                        title=""
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="group flex flex-col data-[hidden=true]:hidden w-full"
                data-slot="base"
                data-filled="true"
                data-filled-within="true"
                data-has-elements="true"
                data-has-label="true"
              >
                <label
                  data-slot="label"
                  className="z-10 origin-top-left shrink-0 rtl:origin-top-right subpixel-antialiased block text-small relative text-foreground pb-2 pointer-events-auto will-change-auto !duration-200 !ease-out motion-reduce:transition-none transition-[transform,color,left,opacity,translate,scale] "
                  id="react-aria9604718337-«r3»"
                  htmlFor="react-aria9604718337-«r2»"
                >
                  Email
                </label>
                <div data-slot="main-wrapper" className="h-full flex flex-col">
                  <div
                    data-slot="input-wrapper"
                    className="relative w-full inline-flex tap-highlight-transparent flex-row items-center shadow-lg px-3 gap-3 bg-white/10 backdrop-blur-md border border-white/20 data-[hover=true]:bg-white/20 data-[hover=true]:border-white/30 group-data-[focus=true]:bg-white/20 group-data-[focus=true]:border-blue-400/50 h-12 rounded-xl transition-all duration-300 ease-in-out outline-none group-data-[focus-visible=true]:z-10 group-data-[focus-visible=true]:ring-2 group-data-[focus-visible=true]:ring-blue-400/50 group-data-[focus-visible=true]:ring-offset-2 group-data-[focus-visible=true]:ring-offset-background"
                    style={{ cursor: "text" }}
                  >
                    <div
                      data-slot="inner-wrapper"
                      className="inline-flex w-full items-center h-full box-border"
                    >
                      <input
                        data-slot="input"
                        data-type="email"
                        className="w-full font-normal bg-transparent placeholder:text-gray-400 focus-visible:outline-none text-white data-[has-start-content=true]:ps-1.5 data-[has-end-content=true]:pe-1.5 data-[type=color]:rounded-none file:cursor-pointer file:bg-transparent file:border-0 autofill:bg-transparent bg-clip-text text-small group-data-[has-value=true]:text-white"
                        placeholder="Enter your email"
                        tabIndex={0}
                        id="react-aria9604718337-«r2»"
                        aria-labelledby="react-aria9604718337-«r3»"
                        type="email"
                        value={formData.email}
                        name="email"
                        onChange={handleChange}
                        title=""
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="group flex flex-col data-[hidden=true]:hidden w-full"
                data-slot="base"
                data-filled="true"
                data-filled-within="true"
                data-has-elements="true"
                data-has-label="true"
              >
                <label
                  data-slot="label"
                  className="z-10 origin-top-left shrink-0 rtl:origin-top-right subpixel-antialiased block text-small relative text-foreground pb-2 pointer-events-auto will-change-auto !duration-200 !ease-out motion-reduce:transition-none transition-[transform,color,left,opacity,translate,scale] "
                  id="react-aria9604718337-«rg»"
                  htmlFor="react-aria9604718337-«rf»"
                >
                  Phone
                </label>
                <div data-slot="main-wrapper" className="h-full flex flex-col">
                  <div
                    data-slot="input-wrapper"
                    className="relative w-full inline-flex tap-highlight-transparent flex-row items-center shadow-lg px-3 gap-3 bg-white/10 backdrop-blur-md border border-white/20 data-[hover=true]:bg-white/20 data-[hover=true]:border-white/30 group-data-[focus=true]:bg-white/20 group-data-[focus=true]:border-blue-400/50 h-12 rounded-xl transition-all duration-300 ease-in-out outline-none group-data-[focus-visible=true]:z-10 group-data-[focus-visible=true]:ring-2 group-data-[focus-visible=true]:ring-blue-400/50 group-data-[focus-visible=true]:ring-offset-2 group-data-[focus-visible=true]:ring-offset-background"
                    style={{ cursor: "text" }}
                  >
                    <div
                      data-slot="inner-wrapper"
                      className="inline-flex w-full items-center h-full box-border"
                    >
                      <input
                        data-slot="input"
                        data-type="tel"
                        className="w-full font-normal bg-transparent placeholder:text-gray-400 focus-visible:outline-none text-white data-[has-start-content=true]:ps-1.5 data-[has-end-content=true]:pe-1.5 data-[type=color]:rounded-none file:cursor-pointer file:bg-transparent file:border-0 autofill:bg-transparent bg-clip-text text-small group-data-[has-value=true]:text-white"
                        placeholder="+1 123 456 7890"
                        tabIndex={0}
                        id="react-aria9604718337-«rf»"
                        aria-labelledby="react-aria9604718337-«rg»"
                        type="tel"
                        value={formData.phone}
                        name="phone"
                        onChange={handleChange}
                        title=""
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="group flex flex-col data-[hidden=true]:hidden w-full"
                data-slot="base"
                data-filled="true"
                data-filled-within="true"
                data-has-elements="true"
                data-has-label="true"
              >
                <label
                  data-slot="label"
                  className="z-10 origin-top-left shrink-0 rtl:origin-top-right subpixel-antialiased block text-small relative text-foreground pb-2 pointer-events-auto will-change-auto !duration-200 !ease-out motion-reduce:transition-none transition-[transform,color,left,opacity,translate,scale] "
                  id="react-aria9604718337-«rl»"
                  htmlFor="react-aria9604718337-«rk»"
                >
                  Password
                </label>
                <div data-slot="main-wrapper" className="h-full flex flex-col">
                  <div
                    data-slot="input-wrapper"
                    className="relative w-full inline-flex tap-highlight-transparent flex-row items-center shadow-lg px-3 gap-3 bg-white/10 backdrop-blur-md border border-white/20 data-[hover=true]:bg-white/20 data-[hover=true]:border-white/30 group-data-[focus=true]:bg-white/20 group-data-[focus=true]:border-blue-400/50 h-12 rounded-xl transition-all duration-300 ease-in-out outline-none group-data-[focus-visible=true]:z-10 group-data-[focus-visible=true]:ring-2 group-data-[focus-visible=true]:ring-blue-400/50 group-data-[focus-visible=true]:ring-offset-2 group-data-[focus-visible=true]:ring-offset-background"
                    style={{ cursor: "text" }}
                  >
                    <div
                      data-slot="inner-wrapper"
                      className="inline-flex w-full items-center h-full box-border"
                    >
                      <input
                        data-slot="input"
                        data-type="password"
                        className="w-full font-normal bg-transparent placeholder:text-gray-400 focus-visible:outline-none text-white data-[has-start-content=true]:ps-1.5 data-[has-end-content=true]:pe-1.5 data-[type=color]:rounded-none file:cursor-pointer file:bg-transparent file:border-0 autofill:bg-transparent bg-clip-text text-small group-data-[has-value=true]:text-white [&::-ms-reveal]:hidden"
                        placeholder="Enter password"
                        tabIndex={0}
                        id="react-aria9604718337-«rk»"
                        aria-labelledby="react-aria9604718337-«rl»"
                        type="password"
                        value={formData.password}
                        name="password"
                        onChange={handleChange}
                        title=""
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label
                  className="group relative max-w-fit inline-flex items-center justify-start cursor-pointer tap-highlight-transparent p-2 -m-2 select-none text-gray-300 hover:text-white transition-colors duration-200"
                  data-selected="true"
                >
                  <div className="inline-flex mr-4 items-center">
                    <label className="flex items-center cursor-pointer relative">
                      <input
                        type="checkbox"
                        checked={formData.isAcceptTerms}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            isAcceptTerms: e.target.checked,
                          }))
                        }
                        className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
                        id="check"
                      />
                      <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3.5 w-3.5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          stroke="currentColor"
                          stroke-width="1"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                      </span>
                    </label>
                  </div>

                  <span
                    id="«rp»"
                    className="relative text-gray-300 select-none transition-colors duration-200 text-sm group-hover:text-white"
                  >
                    I accept the{" "}
                    <a
                      className="!text-white hover:text-blue-300 transition-colors duration-200 underline decoration-2 underline-offset-2"
                      href="/terms"
                    >
                      terms and conditions
                    </a>
                  </span>
                </label>
              </div>

              <div>
                <button
                  disabled={loading || !formData.isAcceptTerms}
                  type="submit"
                  tabIndex={0}
                  data-react-aria-pressable="true"
                  className="z-0 group relative inline-flex items-center justify-center box-border appearance-none select-none whitespace-nowrap font-semibold subpixel-antialiased overflow-hidden tap-highlight-transparent transform-gpu data-[pressed=true]:scale-95 cursor-pointer outline-none data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-blue-400 data-[focus-visible=true]:outline-offset-2 px-6 min-w-20 h-12 text-small gap-2 rounded-xl w-full transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl hover:shadow-purple-500/25 data-[hover=true]:scale-105 btn-auth-primary text-white"
                >
                  {loading ? "Creating Account..." : "Sign Up"}
                </button>
                <div className="mt-6 text-center text-sm text-gray-300">
                  Already have an account?{" "}
                  <Link
                    className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors duration-200"
                    href="/login"
                  >
                    Login
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>

        <Footer />
      </main>
    </>
  );
};

export default Page;
