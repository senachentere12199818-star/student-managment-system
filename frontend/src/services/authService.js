import axios from 'axios'

const API_URL = 'https://student-managment-system-6jaa.onrender.com/api/'

export const registerStudent = async (student) => {
  const response = await axios.post(
    `${API_URL}register/`,
    student
  )
  return response.data
}

export const loginStudent = async (email, password) => {
  const response = await axios.post(
    `${API_URL}login/`,
    {
      username: email,
      password: password
    }
  )
  return response.data
}