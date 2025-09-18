import Button from "../../components/button/button";
import { FaGoogle } from "react-icons/fa";
import { FaApple } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import image from "../../image";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type UserProps = {
  id: number;
  username: string;
  password: string;
};

const Login: React.FC = () => {
  const [users, setUsers] = useState<UserProps[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [pwdError, setPwdError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate(); 

  // useEffect(() => {
  //   fetch("http://localhost:8000/user/")
  //     .then((res) => res.json())
  //     .then(setUsers)
  //     .catch(console.error);
  // }, []);

  const isPasswordValid = (pwd: string) => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(pwd);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setPwdError("");

    if (!username || !password) {
      return;
    }

    if (!isPasswordValid(password)) {
      setPwdError(
        "Invalid Password "
      );
      return; 
    }

    try {
      const res = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        return;
      }

      // const newUser = await res.json();
      // setUsers([...users, newUser]);
      // setUsername("");
      // setPassword("");
      // setPwdError("");

      alert("Successful registration!");
      navigate("/Dashboard"); 
    } catch (err) {
      console.error(err);
      alert("Error during registration");
    }
  };

  return (
    <div className="bg-green-150 py-30 w-full">
      <div
        className="flex flex-row items-center justify-center bg-green-100 pl-10 shadow-lg border 
          h-140  max-w-4xl mx-auto rounded-2xl max-lg:flex-col max-lg:pl-0 max-lg:max-w-lg max-sm:max-w-sm"
      >
        <div className="p-10 max-lg:p-4">
          <div className="flex flex-col items-center pb-10">
            <h1 className="font-bold text-primary text-4xl w-80 text-center">
              Welcome Back!
            </h1>
            <p>Quick waste disposal free.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border rounded-full py-1 px-4 mb-2 w-full max-lg:w-80"
            />
            <br />

            <div className="relative w-full mb-2 max-lg:w-80">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border rounded-full py-1 px-4 w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {pwdError && (
              <p className="text-red-500 text-sm mb-2">{pwdError}</p>
            )}

            <p className="text-right text-sm font-semibold">Forgot Password?</p>
            <Button
              title="Login"
              className="bg-black text-white w-full p-2 rounded-full mt-4"
            />
          </form>

          <p className="text-center text-sm py-6">
            ---------- or continue with ----------
          </p>
          <div className="flex items-center justify-center gap-5">
            <FaGoogle
              className="bg-black p-2 rounded-full"
              color="white"
              size={30}
            />
            <FaApple
              className="bg-black p-2 rounded-full"
              color="white"
              size={30}
            />
            <FaFacebookF
              className="bg-black p-2 rounded-full"
              color="white"
              size={30}
            />
          </div>
          <p className="pt-10 text-center">
            Not a member? <Link to={'/SignUp'}><span className="text-primary">Register Now</span></Link>
          </p>
        </div>

        <div className="w-1/2 ml-18">
          <img
            className="h-140 w-140 rounded-r-2xl object-cover max-lg:hidden"
            src={image.login}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
