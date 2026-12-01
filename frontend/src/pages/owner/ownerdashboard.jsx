import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import API from '../../components/api'
function OwnerDashboard() {
  const location = useLocation()
  const [userdata, setuserdata] = useState({})
  useEffect(() => {
    setuserdata(location.state || {})
  }, [location.state])
  const checkendpoint = async () => {
   const response= await API.get("/api/get")
    console.log(response.data.message);
  }
  return (
    <div>
      <h1>Owner Dashboard!</h1>
      <h2>Welcome {userdata.username}</h2>
      <p>Email: {userdata.email}</p>
      <button onClick={checkendpoint}>Check API</button>
    </div>
  )
}
export default OwnerDashboard