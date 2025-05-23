import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Navbar from "../Navbar/Navbar";
import { AuthContext } from "../contexts/AuthContext";
import Swal from "sweetalert2";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import Footer from "../Footer";

const LogIn = () => {
  const { logInUser } = useContext(AuthContext);
  // console.log(logInUser);
  const navigate = useNavigate();
  const location = useLocation();
  // console.log(location);

  const provider = new GoogleAuthProvider();
  const handleGoogleSignIn = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        navigate(`${location.state ? location.state : "/"}`);
        Swal.fire({
          text: "Login with google successful! Let the hobbies begin!",
          icon: "success",
          timer: 2000,
        });

        // console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // password REGEX
  const isValidPassword = (password) => {
    const upperCase = /[A-Z]/.test(password);
    const lowerCase = /[a-z]/.test(password);
    const isLengthValid = password.length >= 6;
    return upperCase && lowerCase && isLengthValid;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const email = formData.get("email");
    const password = formData.get("password");
    // console.log(email, password);

    if (!isValidPassword(password)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Password",
        text: "Password must have at least 6 characters, one uppercase and one lowercase letter.!",
      });
      return;
    }

    // login user
    logInUser(email, password)
      .then((result) => {
        navigate(`${location.state ? location.state : "/"}`);
        Swal.fire({
          text: "Log In successful! Let the hobbies begin!",
          icon: "success",
          timer: 2000,
        });
        navigate("/");
        // console.log(result);
      })
      .catch((error) => {
        // const errorCode = error.code;
        const errorMessage = error.message;
        // console.log(errorCode, errorMessage);
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: errorMessage || "Something went wrong. Please try again.",
        });
      });
  };
  return (
    <div>
      <Navbar />
      <div className="min-h-[calc(100vh-328px)]">
        <div className="card bg-[#EEF5FF] mb-10  w-full mx-auto max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="sm:text-5x text-3xl font-bold text-center">
              Login now
            </h1>
            <form onSubmit={handleLogin} className="fieldset">
              {/* email */}
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input  focus:outline-none focus:bg-[#c9ddf6] w-full border-none outline-0 rounded-box"
                placeholder="Email"
              />

              {/* password */}
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input focus:outline-none focus:bg-[#c9ddf6] w-full border-none outline-0 rounded-box"
                placeholder="Password"
                // pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff] text-[#000000] btn-neutral mt-4">
                Login
              </button>
              {/* Google */}
              <button
              type="button"
                onClick={handleGoogleSignIn}
                className="btn mt-1 bg-white text-black border-[#e5e5e5]"
              >
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </button>
              <p>
                Don't have an account? please{" "}
                <Link className="text-blue-600 underline" to="/register">
                  Register now
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LogIn;
