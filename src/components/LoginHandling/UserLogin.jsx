import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { loginUser } from '../../features/form/accessSlice'

export const UserLogin = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const accessUsers = useSelector((state) => state.access.accessUsers)
  const [loginError, setLoginError] = useState('')

  const schema = yup.object().shape({
    username: yup.string().required('Username is required'),
    password: yup.string().required('Password is required'),
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) })

  const onSubmit = (data) => {
    // Find a user that matches both username and password from accessSlice
    const matchedUser = accessUsers.find(
      (user) => user.username === data.username && user.password === data.password
    )

    if (matchedUser) {
      // Login successful - dispatch login action and navigate to home/dashboard
      console.log(`Login Successful! Welcome back, ${matchedUser.username}`)
      setLoginError('')
      dispatch(loginUser(matchedUser))
      navigate('/') // Navigate to home route (UsersTable)
    } else {
      // Login failed - show error
      setLoginError('Invalid username or password. Please register first.')
    }
  }

  return (
    <div>
      <h1>User Login</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Type Username" {...register('username')} />
        <p style={{ color: 'red' }}>{errors.username?.message}</p>
        
        <input type="password" placeholder="Type Password" {...register('password')} />
        <p style={{ color: 'red' }}>{errors.password?.message}</p>
        
        {loginError && <p style={{ color: 'red' }}>{loginError}</p>}
        
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
