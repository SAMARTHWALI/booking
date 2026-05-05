import React from 'react'
import '../Styles/BookingFailurepage.css'
import failure from '../Assets/BookingStatusPage/failure.png'
import { useNavigate } from 'react-router-dom'

export const BookingFailurepage = ({title,description}) => {
  const navigate = useNavigate();
  return (
    <div className='BookingFailure-Container'>
        <h1 className='BookingFailure-Container-h1'>{title || "Booking Failed"}</h1>
        <p className='BookingFailure-Container-p'>{description || "Unfortunately, we couldn’t complete your booking"}</p>
        <img src={failure} className='BookingFailure-Container-img'></img>
        <button className='BookingFailure-Container-btn' onClick={() => navigate('/')}>Try booking again</button>
    </div>
  )
}
