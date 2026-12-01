import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import API from '../../components/api'

function RenterDashboard() {
  const location = useLocation()
  const [userdata, setuserdata] = useState({})

  useEffect(() => {
    setuserdata(location.state || {})
  }, [location.state])

  const checkendpoint = async () => {
    try {
      const response = await API.get("/api/get")
      console.log(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div>
      <h1>Renter Dashboard</h1>
      <h2>Welcome {userdata.username}</h2>
      <p>Email: {userdata.email}</p>
      <button onClick={checkendpoint}>Check API</button>
    </div>
  )
}

export default RenterDashboard