import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  const navigate =
    useNavigate();

  const { login } =
    useAuth();

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      email === 'admin@gmail.com' &&
      password === 'admin123'
    ) {
      login();
      navigate('/admin');
      return;
    }

    alert(
      'Invalid email or password'
    );
  };

  return (
    <>
      <Navbar />

      <div
        className="
          min-h-screen
          bg-black
          flex
          items-center
          justify-center
          px-6
        "
      >
        <div
          className="
            bg-white
            rounded-[32px]
            shadow-2xl
            w-full
            max-w-md
            p-10
          "
        >
          <div className="text-center mb-10">
            <h1
              className="
                text-4xl
                font-bold
                mb-3
              "
            >
              Admin Login
            </h1>

            <p className="text-gray-500">
              Sign in to access dashboard
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label
                className="
                  block
                  mb-2
                  font-medium
                "
              >
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                placeholder="Enter email"
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  p-4
                  focus:outline-none
                  focus:ring-2
                  focus:ring-black
                "
                required
              />
            </div>

            <div>
              <label
                className="
                  block
                  mb-2
                  font-medium
                "
              >
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                placeholder="Enter password"
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  p-4
                  focus:outline-none
                  focus:ring-2
                  focus:ring-black
                "
                required
              />
            </div>

            <button
              type="submit"
              className="
                w-full
                bg-black
                text-white
                py-4
                rounded-full
                font-semibold
                hover:bg-gray-800
                transition
              "
            >
              Login
            </button>
          </form>

          <div
            className="
              mt-8
              text-center
              text-sm
              text-gray-500
            "
          >
            Demo Credentials:
            <br />
            admin@gmail.com
            <br />
            admin123
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;