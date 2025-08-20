import axios from "axios";
import React from "react";
import { useState } from "react";
function SignUp() {
    const [userData,setUserData]=useState({username:"",mobile:""})
    const handleChange=(e)=>{
        setUserData({...userData, [e.target.name] : e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        axios.post("https://jsonplaceholder.typicode.com/users",userData)
        .then((res)=>console.log(res))

    }
  return (
    <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-2xl">
      <h2 className="mb-6 text-2xl font-bold text-center text-gray-800">
        Sign Up
      </h2>

      <form className="space-y-4 ">
        {/* Name */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            name="username"
            value={userData.username}
            onChange={handleChange}
            autoComplete="off"
          />

        </div>

        {/* Mobile No */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Mobile Number
          </label>
          <input
            type="text"
            placeholder="Enter 10-digit mobile number"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            name="mobile"
            value={userData.mobile}
            onChange={handleChange}
            autoComplete="off"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 font-semibold text-white transition rounded-lg shadow-md bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90"
            onSubmit={handleSubmit}
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default SignUp;
