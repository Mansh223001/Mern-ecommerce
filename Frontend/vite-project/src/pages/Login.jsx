import { useState } from "react";
import {useNavigate} from "react-router-dom";
import api from "../api/axios";

export default function Login(){
  const [form,setForm]=useState({
    email:"",
    passward: ""
  });
  const [msg,setMsg]=useState("");
  const navigate = useNavigate();

   const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

   const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      const res = await api.post("/auth/login",form);
      console.log(res, "data");
      //Save token to local storage
      localStorage.setItem("token",res.data.token);
      localStorage.setItem("userId",res.data.user.id);

      setMsg("Login Successful");
      //Redirect to home page after 1 second
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      console.log("LOGIN ERROR:", error);
      console.log("DATA:", error.response?.data);

      setMsg(error.response?.data?.message || "An error occurred");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-center font-bold mb-6 text-center">Login to your account</h2>

        {msg && (
          <div className="mb-4 text-center text-sm text-red-600 font-medium">
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-base"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-base"
            required
            />
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">
                Login
              </button>
        </form>

      </div>
    </div>
  )
}