import axios from "axios"
const API = axios.create({
  baseURL: "https://rentanything-qvms.vercel.app",
})
export default API