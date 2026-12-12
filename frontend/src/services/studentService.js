import axios from 'axios'

const API_URL = 'https://student-managment-system-6jaa.onrender.com/api/students/'

const getConfig = () => ({
  headers: {
    Authorization: `Token ${localStorage.getItem('token')}`
  }
})

export const getStudents = async () => {
  const response = await axios.get(API_URL, getConfig())
  return response.data
}

export const createStudent = async (student) => {
  const response = await axios.post(API_URL, student, getConfig())
  return response.data
}

export const updateStudent = async (id, student) => {
  const response = await axios.put(
    `${API_URL}${id}/`,
    student,
    getConfig()
  )
  return response.data
}

export const deleteStudent = async (id) => {
  const response = await axios.delete(
    `${API_URL}${id}/`,
    getConfig()
  )
  return response.data
}