import { useEffect, useState } from "react";
import axios from "axios";
import SignUp from "./SignUp";

function App() {
  const [user, setUser] = useState([]);
  const [errorMsg,setErrorMsg]=useState("")
  useEffect(() => {
    const fetchData=async ()=>{
      try{
        const res=await axios.get("https://jsonplaceholder.typicode.com/users")
        setUser(res.data)
      }
      catch(err){
       setErrorMsg("Failed to load users. Please try again later.");

      }
    }


    fetchData()
  }, []);

  return (
    <>
    <div className="flex flex-col items-center min-h-screen p-6 bg-gray-100">
         {errorMsg && (
        <p className="w-full px-4 py-2 mb-6 font-medium text-center text-white bg-red-600 rounded-lg shadow-md">
          {errorMsg}
        </p>
      )}
      <div className="grid w-full max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {user.map((userdata) => (
          <div
            key={userdata.id}
            className="p-6 text-center transition transform bg-white shadow-lg rounded-2xl hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="flex items-center justify-center w-16 h-16 mx-auto text-xl font-bold text-white rounded-full bg-gradient-to-r from-blue-500 to-purple-600">
              {userdata.id}
            </div>
            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              {userdata.name}
            </h2>
            <p className="mt-2 text-gray-500">{userdata.phone}</p>
          </div>
        ))}
      </div>
    </div>
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <SignUp/>
    </div>
    </>
  );
}

export default App;
