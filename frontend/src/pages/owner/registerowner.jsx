import { registerschema } from "../../components/formSchema/registerschema";
import { useNavigate } from "react-router-dom"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import API from "../../components/api"

function Registerowner() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerschema),
  })

  const onSubmit2 = async (data) => {
    try {
      const response = await API.post("/api/users/registerowner", {
        name: data.username,
        email: data.email,
        password: data.password,
        age: data.age,
      })

      if (response.data.success === true) {
        alert("Owner Register successful")
        navigate("/ownerlogin", { state: data })
      }
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed")
    }
  }

  return (
    <>
      <h1 className="heading">RegisterOwner Form</h1>

      <form className="form" onSubmit={handleSubmit(onSubmit2)}>
        <label>USERNAME :</label>
        <input
          type="text"
          className="name"
          placeholder="Enter your Username here"
          {...register("username")}
        />
        <p>{errors.username?.message}</p>
        <br />

        <label>EMAIL :</label>
        <input
          type="email"
          className="email"
          placeholder="Enter your Email here"
          {...register("email")}
        />
        <p>{errors.email?.message}</p>
        <br />
        <label>PASSWORD :</label>
        <input
          type="password"
          className="password"
          placeholder="Enter your Password here"
          {...register("password")}
        />
        <p>{errors.password?.message}</p>
        <br />
        <label>AGE :</label>
        <input
          type="number"
          className="age"
          placeholder="Enter your Age here"
          {...register("age", { valueAsNumber: true })}
        />
        <p>{errors.age?.message}</p>
        <br />
        <button type="submit" className="button">
          Submit
        </button>
      </form>
    </>
  )
}
export default Registerowner