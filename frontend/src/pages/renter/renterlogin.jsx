import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'
import API from '../../components/api'
function RenterLogin() {
  const navigate = useNavigate()
  const [logindata, setlogindata] = useState({
    email: "",
    password: "",
  })
  function handlechange(e) {
    setlogindata({
      ...logindata,
      [e.target.name]: e.target.value,
    })
  }
  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const response = await API.post("/api/users/loginrenter", logindata)
      if (response.data.success === true) {
        localStorage.setItem("token", response.data.token)
       const decode=jwtDecode(response.data.token)
             if(decode.role=="renter"){
                       alert("Login Successful")
               navigate("/renterdashboard", { state: response.data.userdata })}
               else{
                 alert("login successful")
               }
             }
           } catch (error) {
             alert(error.response?.data?.message || error.message || "Login failed")
           }
         }
  return (
    <>
      <h1 className="heading">Renter  Form</h1>
      <form className="form" onSubmit={handleSubmit}>
        EMAIL :{" "}
        <input
          type="email" className="email" required placeholder="Enter Email "  name="email"  value={logindata.email}  onChange={handlechange}
        />
        <br />
        PASSWORD :{" "}
        <input
          type="password"  className="password" required  placeholder="Enter your Password here" name="password"  value={logindata.password}  onChange={handlechange}  />
        <br />
        <button type="submit" className="button">Submit</button>
      </form>
    </>
  )
}

export default RenterLogin