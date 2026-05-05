import React, { useState, useEffect, use } from 'react';
import { useRef } from 'react';
import { toast } from "react-toastify";
import "../Styles/DateComponent.css";
import { useLocation } from 'react-router-dom';

import backgroundShilhaandara from '../Assets/PackagesBanner/backgroundbannershilhaandara.webp';
import backgroundGuhantara from '../Assets/PackagesBanner/backgroundbannerguhantara.webp';

import Adults from "../Assets/DateComponent/Adults.png";
import Kids from "../Assets/DateComponent/Kids.png";
import Calender from "../Assets/DateComponent/Calender.png";
import Location from "../Assets/DateComponent/Location.png";

// Code for handling date change 
// Debounce function is not used in this code, but can be implemented if needed
const debounceFunction = (func, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), delay);
  };
};

// Using a ref to store the debounced function, This must be placed inside the component to ensure it has access to the latest state and props.
  // const debouncedHandleDateChange = useRef(
  //   debounceFunction((value) => {
  //     sessionStorage.setItem("lastSelectedDate", value);
  //     console.log("Selected date:", value);
  //     toast.info("Please wait...", { autoClose: 1400, position: "top-center" });
  //     window.location.reload();
  //     // setTimeout(() => {
  //     //   window.location.reload();
  //     // }, 2000);
  //   }, 2000)
  // ).current;

  // const onDateChange = (e) => {
  //   const value = e.target.value;
  //   debouncedHandleDateChange(value); // ✅ Only pass the value
  // };

const DateComponent = ({ max_allowed_adults, max_allowed_kids, setSelectedDateValue, setMainAdultCount, setMainKidsCount, setSelectedResortValue, summary, setSummary, currentStep, setBillingInfoData }) => {
  const location = useLocation();
  const { resort: InitialPageResort, date: InitialPageDate } = location.state || {};

  const sessionResort = sessionStorage.getItem("lastSelectedResort");
  const sessionDate = sessionStorage.getItem("lastSelectedDate");

  const [venue, setVenue] = useState(() => sessionResort || InitialPageResort || "");
  const [selectedDate, setSelectedDate] = useState(() => sessionDate || InitialPageDate || "");
  
  const hiddenDateInput = useRef(null);
  // const [venue, setVenue] = useState(InitialPageResort);
  // const [selectedDate, setSelectedDate] = useState(InitialPageDate); 
  const [Mainadults, setMainAdults] = useState(0);
  const [Mainkids, setMainKids] = useState(0);

  // console.log("max allowed adults",max_allowed_adults);
  // console.log("max allowed kids",max_allowed_kids);

  useEffect(() => {
    setMainAdults(max_allowed_adults);
    setMainKids(max_allowed_kids);  
  }, [max_allowed_adults, max_allowed_kids])

  // console.log("Main adults", Mainadults);
  // console.log("Main kids", Mainkids);

  const increment = (type) => {
    if (type === 'Mainadults') {
      setMainAdults(Mainadults + 1);
    } else if (type === 'Mainkids') {
      setMainKids(Mainkids + 1);
    }
  };

  const decrement = (type) => {
  const { max_allowed_adults, max_allowed_kids, total_adults_selected, total_kids_selected } = summary;

  if (type === 'Mainadults') {
    const newTotalAdults = total_adults_selected;
    if (newTotalAdults === max_allowed_adults) {
      toast.error(`Total Adults cannot be less than ${max_allowed_adults}`);
      return;
    }
    if(Mainadults===1){
      toast.error(`Adult count cannot be less than 1`);
      return;
    }
    if (Mainadults > 1) {
      setMainAdults(prev => prev - 1);
    }
  } else if (type === 'Mainkids') {
    if (Mainkids > 0) {
      const newTotalKids = total_kids_selected;
      if (newTotalKids === max_allowed_kids) {
        toast.error(`Total Kids cannot be less than ${max_allowed_kids}`);
        return;
      }
      setMainKids(prev => prev - 1);
    }
  }
};


  useEffect(() => {
    setMainAdultCount(Mainadults);
    setMainKidsCount(Mainkids);
    setSelectedDateValue(selectedDate);
    setSelectedResortValue(venue);

    let resortId = "0";
if (venue === "Guhantara") {
  resortId = "1";
} else if (venue === "Shilhaandara") {
  resortId = "2";
}

setBillingInfoData(prev => ({
  ...prev,
  date: selectedDate,
  'resort-id': resortId
}));

setSummary(prev => ({
  ...prev,
  date:selectedDate
}));

}, [Mainadults, Mainkids, selectedDate, venue, setSelectedResortValue, setMainAdultCount, setMainKidsCount, setSelectedDateValue, setBillingInfoData, setSummary]);

  const handleOpenCalendar = () => {
    if (!hiddenDateInput.current) return; // 

    if (typeof hiddenDateInput.current.showPicker === 'function') {
      hiddenDateInput.current.showPicker(); // Works in Chrome/Edge
    } else {
      hiddenDateInput.current.click(); // Fallback for other browsers
    }
  };

  // const handleDateChange = (e) => {
  //   const value = e.target.value;
  //   // setSelectedDate(value); // value is in YYYY-MM-DD format
  //   sessionStorage.setItem("lastSelectedDate", value);
  // // // Optional delay before reload
  // // setTimeout(() => {
  // //   window.location.reload();
  // // }, 500);  // Reload the page to apply the new date
  // window.location.reload();
  // };

  const debouncedHandleDateChange = useRef(
    debounceFunction((value) => {
      sessionStorage.setItem("lastSelectedDate", value);
      console.log("Selected date:", value);
      window.location.reload();
      // setTimeout(() => {
      //   window.location.reload();
      // }, 2000);
    }, 1000)
  ).current;

  const onDateChange = (e) => {
    const value = e.target.value;
    debouncedHandleDateChange(value); // ✅ Only pass the value
  };

  const formatDate = (isoDate) => {
    if (!isoDate) return "DD/MM/YYYY"; 
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
  };

  const minDate = new Date();
  const minDateString = minDate.toISOString().split('T')[0];

  const backgroundImages = {
  shilhaandara: backgroundShilhaandara,
  guhantara: backgroundGuhantara,
 };

  return (
    <div
  className='DateComponent-outer-container'
  style={{ backgroundImage: `url(${backgroundImages[venue?.toLowerCase()] || backgroundShilhaandara})` }}
>
      <div className='DateComponent-container'
      style={currentStep === 'payment' ? { pointerEvents: 'none', opacity: 1 } : {}}
      >
        {/* Venue Selector */}
        <div className='DateComponent-each-box-holder'>
          <div className='DateComponent-each-box-title'>Venue</div>
          <div className='DateComponent-venue-holder'>
            <img src={Location} alt="dummy icon" className="DateComponent-each-box-icon" style={{ backgroundColor: '#D6A73A' }} />
            <div className='DateComponent-each-box-select-holder'>
              {/* <select value={venue} onChange={(e) => setVenue(e.target.value)}>
                <option value="Shilhaandara">Shilhaandara</option>
                <option value="Guhantara">Guhantara</option>
              </select> */}
              {venue}
            </div>
          </div>
        </div>

        {/* Date Picker */}
        <div className='DateComponent-each-box-holder'>
          <div className='DateComponent-each-box-title'>Choose Date</div>
          <div className='DateComponent-date-holder'>
            <img src={Calender} alt="dummy icon" className="DateComponent-each-box-icon" />
            <div onClick={handleOpenCalendar} className='DateComponent-date-text'>{formatDate(selectedDate)}</div>
            <input
              type="date"
              ref={hiddenDateInput}
              value={selectedDate}
              min={minDateString}
              onChange={onDateChange}
              style={{
                opacity: 0,
                position: 'absolute',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>

        {/* MainAdults Selector */}
        <div className='DateComponent-each-box-holder for-hiding-these-counters-in-mobile'>
          <div className='DateComponent-each-box-title'>Adults</div>
          <div className='DateComponent-adult-holder'>
            <img src={Adults} alt="dummy icon" className="DateComponent-each-box-icon" />
            <div className='DateComponent-counter-holder-box'>
              {/* <button onClick={() => decrement('Mainadults')}>-</button> */}
              <span style={{ backgroundColor: 'white' }}>{max_allowed_adults} {/*Kid{Mainadults !== 1 ? 's' : ''}*/}</span>
              {/* <button onClick={() => increment('Mainadults')}>+</button> */}
            </div>
          </div>
        </div>

        {/* MainKids Selector */}
        <div className='DateComponent-each-box-holder for-hiding-these-counters-in-mobile'>
          <div className='DateComponent-each-box-title'>Kids</div>
          <div className='DateComponent-kid-holder'>
            <img src={Kids} alt="dummy icon" className="DateComponent-each-box-icon" />
            <div className='DateComponent-counter-holder-box'>
              {/* <button onClick={() => decrement('Mainkids')}>-</button> */}
              <span style={{ backgroundColor: 'white' }}>{max_allowed_kids} {/*Kid{Mainkids !== 1 ? 's' : ''}*/}</span>
              {/* <button onClick={() => increment('Mainkids')}>+</button> */}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DateComponent;
