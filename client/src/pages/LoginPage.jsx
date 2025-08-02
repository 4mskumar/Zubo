import React, { useContext, useState } from "react";
import assets from "../assets/assets";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { TypingAnimation } from "../components/magicui/typing-animation";
import { Checkbox } from "../components/ui/checkbox";
import { ChevronLeft } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { BorderBeam } from "../components/magicui/border-beam";

const LoginPage = () => {
  const [currState, setCurrState] = useState("Sign Up");
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [fullName, setName] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (currState === "Sign Up" && !isDataSubmitted) {
      setIsDataSubmitted(true);
      return;
    }

    await login(currState === "Sign Up" ? "signup" : "login", {
      fullName,
      email,
      password,
      bio,
    });

    if(window.innerWidth)

    navigate("/home");
  };

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row items-center justify-center gap-32 bg-[#18181b] px-4 py-10">
      {/* Logo Section */}
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left mb-10 lg:mb-0 lg:mr-16">
        <h1 className="text-white text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] tracking-tight font-light">
          <span className="font-bold">Z</span>ubo
        </h1>
        <TypingAnimation
          delay={100}
          duration={150}
          startOnView={true}
          className="text-zinc-400 text-sm sm:text-base md:text-lg tracking-tight font-light -mt-3"
        >
          Place to know the unknowns
        </TypingAnimation>
      </div>

      {/* Form Section */}
      <div className="w-full max-w-md">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 bg-zinc-800/40 p-6 rounded-xl w-full"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold text-xl sm:text-2xl tracking-tight">
              {currState}
            </h2>
            {currState === "Sign Up" && isDataSubmitted && (
              <ChevronLeft
                onClick={() => setIsDataSubmitted(false)}
                className="text-zinc-500 cursor-pointer hover:text-zinc-300 duration-200"
                size={32}
              />
            )}
          </div>
          <div>
            {currState === "Sign Up" && !isDataSubmitted && (
              <Input
                type="text"
                required
                value={fullName}
                onChange={(e) => setName(e.target.value)}
                className="text-white h-12"
                placeholder="Enter full name"
              />
            )}
            {/* <BorderBeam
              duration={6}
              delay={3}
              size={400}
              borderWidth={2}
              className="from-transparent via-blue-500 to-transparent"
            /> */}
          </div>

          {!isDataSubmitted && (
            <>
              <Input
                type="email"
                required
                className="h-12 text-white"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                placeholder="Enter email"
              />
              <Input
                type="password"
                required
                className="h-12 text-white"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                placeholder="Enter password"
              />
            </>
          )}

          {currState === "Sign Up" && isDataSubmitted && (
            <Textarea
              placeholder="Write a short bio"
              className="text-white h-28"
              onChange={(e) => setBio(e.target.value)}
              value={bio}
            />
          )}

          {isDataSubmitted && (
            <div className="flex items-center gap-3 -mt-2">
              <Checkbox required className="cursor-pointer" id="terms" />
              <label
                htmlFor="terms"
                className="text-zinc-300 font-light text-sm"
              >
                Accept terms and conditions
              </label>
            </div>
          )}

          <Button
            type="submit"
            className="bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            variant="secondary"
          >
            {currState === "Sign Up" ? "Create Account" : "Login"}
          </Button>

          <div className="text-center">
            {currState === "Sign Up" ? (
              <p className="text-zinc-400 text-sm">
                Already have an account?{" "}
                <span
                  className="text-orange-400 cursor-pointer"
                  onClick={() => {
                    setCurrState("Login");
                    setIsDataSubmitted(false);
                  }}
                >
                  Login Now
                </span>
              </p>
            ) : (
              <p className="text-zinc-400 text-sm">
                Don't have an account?{" "}
                <span
                  className="text-orange-400 cursor-pointer"
                  onClick={() => {
                    setCurrState("Sign Up");
                    setIsDataSubmitted(false);
                  }}
                >
                  Create
                </span>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
