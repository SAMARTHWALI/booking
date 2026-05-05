import React from 'react'
import '../Styles/BookingConformationpage.css'
import tick from '../Assets/BookingStatusPage/check.png'
import line from '../Assets/BookingStatusPage/linehr.png'
import summary from '../Assets/BookingStatusPage/summary.png'
import { useNavigate } from 'react-router-dom'


export const BookingConformationpage = ({name,adults,kids,resort,date,price,booking_id}) => {
    const navigate = useNavigate();
  return (
    <div className='BookingConformationpage-Container'>
        
        <div className='BookingConformationpage-Container-conformation-logo-outer'>
            <div className='BookingConformationpage-Container-conformation-logo-inner'>
                <img src={tick} className='Tick-logo'></img>
            </div>
        </div>
    
        <h1 className='BookingConformationpage-Container-h1'>Your Booking is Confirmed!</h1>

        <div className='BookingConformationpage-Container-Infobox'>
            <div className='BookingConformationpage-Container-Infobox-box1'></div>
            <div className='BookingConformationpage-Container-Infobox-box2'>

                <div className='BookingConformationpage-Container-Infobox-box2-circle-l'></div>
                <div className='BookingConformationpage-Container-Infobox-box2-circle-r'></div>

                <div className='BookingConformationpage-Container-Infobox-box2-bottom-circles-conteiner'>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                    <div className='box2-bottom-circles-conteiner-circle'></div>
                </div>

                <div className='BookingConformationpage-Container-Infobox-Line'>
                    <img src={line} className='Line-img'/>
                </div>

                <div className='BookingConformationpage-Container-Infobox-Contentsplacer'>
                    <h1 className='BookingConformationpage-Container-Infobox-h1'>Booking Details</h1>
                    <div className='BookingConformationpage-Container-Infobox-details-box'>

                        <div className='BookingConformationpage-Container-Infobox-details-box-desc'>
                            <p className='BookingConformationpage-Container-Infobox-details-box-desc-p'>Booking ID:</p>
                            <p className='BookingConformationpage-Container-Infobox-details-box-desc-p'>Name:</p>
                            <p className='BookingConformationpage-Container-Infobox-details-box-desc-p'>Venue:</p>
                            <p className='BookingConformationpage-Container-Infobox-details-box-desc-p'>Guests:</p>
                            <p className='BookingConformationpage-Container-Infobox-details-box-desc-p'>Date:</p>
                        </div>
                        <div className='BookingConformationpage-Container-Infobox-details-box-details'>
                             <p className='BookingConformationpage-Container-Infobox-details-box-details-p'>{booking_id}</p>
                             <p className='BookingConformationpage-Container-Infobox-details-box-details-p'>{name}</p>
                            <p className='BookingConformationpage-Container-Infobox-details-box-details-p'>{resort === 2 ? "Shilhaandara" : "Guhantara"}</p>
                            <p className='BookingConformationpage-Container-Infobox-details-box-details-p'>{adults} Adults, {kids} Kid</p>
                            <p className='BookingConformationpage-Container-Infobox-details-box-details-p'>
                               {date}
                            </p>
                        </div>

                    </div>
                </div>

                <div className='BookingConformationpage-Container-Infobox-Billsection'>
                    <div className='BookingConformationpage-Container-Infobox-Billsection-totalamt'>
                        <h1 className='BookingConformationpage-Container-Infobox-Billsection-totalamt-h1'>Total Amount Paid</h1>
                        <h2 className='BookingConformationpage-Container-Infobox-Billsection-totalamt-h2'>₹ {price}</h2>
                    </div>
                    <img src={summary} className='Summary-img'></img>
                </div>
            </div>
        </div>

        <button className='BookingConformationpage-Container-btn' onClick={() => navigate('/')}>Back to Homepage</button>

    </div>
  )
}
