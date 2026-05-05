import React, { useState, useEffect, useRef } from 'react';
import './InitialPage.css';
import cal from './Assets/InitialPage/calendar-line.png';
import home from './Assets/InitialPage/home-line.png';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import Carousel from './Components/Carousel';

export const InitialPage = ({ setInitialPageDate, setInitialPageResort, setCampaignId }) => {
  const [selectedProperty, setSelectedProperty] = useState('Shilhaandara');
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState('');
  const dropdownRef = useRef(null);
  const dateInputRef = useRef(null);
  const navigate = useNavigate(); 

  // const [packageIdsToDisplayInSpecial,setPackageIdsToDisplayInSpecial] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resortParam = params.get('resort');
    const campaignIdParam = params.get('s');
    // const OriginalCampaignIdParam = params.get('s');
    const packageCampaignIdParam = params.getAll('p');
    const dateCampaignParam = params.get('date');
    console.log(dateCampaignParam);

    // if(OriginalCampaignIdParam){
    //   console.log("Im setting this Original Campaign Id",OriginalCampaignIdParam);
    //   sessionStorage.setItem('originalCampaignId', OriginalCampaignIdParam);
    //   setCampaignId(OriginalCampaignIdParam || '');
    // }

    if(campaignIdParam){
      console.log("Im setting this ",campaignIdParam);
      sessionStorage.setItem('campaignId', campaignIdParam);
      setCampaignId(campaignIdParam || '');
    }

    if(packageCampaignIdParam){
      console.log("Im setting this for package campaign",packageCampaignIdParam);
      sessionStorage.setItem('packageCampaignId', JSON.stringify(packageCampaignIdParam));
      // setPackageIdsToDisplayInSpecial(packageCampaignIdParam || []);
    }

    if (resortParam?.toLowerCase() === 'guhantara') {
      setSelectedProperty('Guhantara');
      setInitialPageResort('Guhantara');
      sessionStorage.setItem('resort_name', 'guhantara');
    } else {
      setSelectedProperty('Shilhaandara');
      setInitialPageResort('Shilhaandara');
      sessionStorage.setItem('resort_name', 'shilhaandara');
    }

    if(dateCampaignParam){
      setStartDate(dateCampaignParam);
      sessionStorage.setItem('campaignDate',dateCampaignParam);
    }
    
  }, [setInitialPageResort]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // const properties = ['Shilhaandara', 'Guhantara'];

  function selectProperty(property) {
    const urls = {
      Shilhaandara: 'https://shilhaandara.com/',
      Guhantara: 'https://guhantara.com/',
    };
    window.open(urls[property], '_blank');
  }

//   function handleSearch() {
//     if (!selectedProperty) {
//       toast.warning('Please select a property!');
//       return;
//     }

//     if (!startDate) {
//       toast.warning('Please select a check-in date!');
//       return;
//     }

//     setInitialPageDate(startDate);
//     sessionStorage.setItem("lastSelectedDate", startDate);
//     setInitialPageResort(selectedProperty);
//     sessionStorage.setItem("lastSelectedResort", selectedProperty);

//     // console.log(startDate,selectedProperty);

//     navigate('/booking', {
//   state: {
//     resort: selectedProperty,
//     date: startDate,
//   },
// });
// }

  const [autoNavigate, setAutoNavigate] = useState(false);

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const dateCampaignParam = params.get('date');

  if (dateCampaignParam) {
    setStartDate(dateCampaignParam);
    sessionStorage.setItem('campaignDate', dateCampaignParam);
    setAutoNavigate(true); // ✅ only URL param should auto-navigate
  }
}, [setInitialPageResort]);

useEffect(() => {
  if (startDate && autoNavigate) {
    handleSearch(startDate);
    setAutoNavigate(false); // ✅ prevent repeated navigations
  }
}, [startDate, autoNavigate]);

function handleSearch(dateFromParam) {
  try {
    // console.log("handleSearch called with:", dateFromParam, "and state startDate:", startDate);

    const dateToUse = dateFromParam || startDate;

    if (!selectedProperty) {
      toast.warning("Please select a property!");
      return;
    }

    if (!dateToUse) {
      toast.warning("Please select a check-in date!");
      return;
    }

    setInitialPageDate(dateToUse);
    sessionStorage.setItem("lastSelectedDate", dateToUse);
    setInitialPageResort(selectedProperty);
    sessionStorage.setItem("lastSelectedResort", selectedProperty);

    navigate("/booking", {
      state: {
        resort: selectedProperty,
        date: dateToUse,
      },
    });
  } catch (err) {
    console.error("Error inside handleSearch:", err);
  }
}

const minDate = new Date();
minDate.setDate(minDate.getDate());
const minDateString = minDate.toISOString().split('T')[0];

// Function to open calendar
const handleOpenCalendar = () => {
  if (!dateInputRef.current) return;

  try {
    if (typeof dateInputRef.current.showPicker === 'function') {
      dateInputRef.current.showPicker();
    } else {
      dateInputRef.current.click(); // Fallback
    }
  } catch (error) {
    // Silently handle known issue
    if (error.name !== "NotAllowedError") {
      console.error("Unexpected error showing date picker:", error);
    }
  }
};

const formatDate = (isoDate) => {
    if (!isoDate) return "DD/MM/YYYY";
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
  };
  
  return (
    <div className='InitialPage-Container'>
      <div className='IntitialPage-Main-Box'>
        <div>
          <div className='InitialPage-Headings'>
        <div className='InitialPage-Heading-1'>Activities | Food | Picnic</div>
        <div className='InitialPage-Heading-2'>Spend your vacation with our activities</div>
        <div className='InitialPage-Heading-3'>Our Other Resorts</div>
      </div>

      <div className='InitialPage-Resort-Selection-Blocks'>
        <div className='InitialPage-Resort-box-guha' onClick={() => selectProperty('Guhantara')}>
          <div className='InitialPage-Resort-logo-guha'></div>
          <div className='InitialPage-Resort-Details'>
            <div className='InitialPage-Resort-Details-heading-1'>Guhantara</div>
            <div className='InitialPage-Resort-Details-heading-2'>A Cave Resort</div>
          </div>
        </div>
        <div className='InitialPage-Resort-box-shill' onClick={() => selectProperty('Shilhaandara')}>
          <div className='InitialPage-Resort-logo-shill'></div>
          <div className='InitialPage-Resort-Details'>
            <div className='InitialPage-Resort-Details-heading-1'>Shilhaandara</div>
            <div className='InitialPage-Resort-Details-heading-2'>Heritage adventure</div>
          </div>
        </div>
      </div>
        </div>

        <div className='InitialPage-Carousel-Container'>
          <Carousel
          resort={selectedProperty.toLowerCase()}
          />
        </div>
      </div>

      <div className='InitialPage-Booking-Selection-box-placer'>
        <div className='InitialPage-Booking-Selection-box'>
          <div className='InitialPage-Booking-Selection-box-InnerInside'>
            <div className='InitialPage-Booking-Selection-box-InnerInside-Placer'>
              {/* Dropdown */}
              <div className="InitialPage-Dropdown-container" ref={dropdownRef}>
                <div className="InitialPage-Dropdown-header" onClick={() => setIsOpen(!isOpen)}>
                  <div className="InitialPage-Dropdown-icon-text">
                    <img src={home} className="InitialPage-Dropdown-house-icon" alt="house" />
                    <div className="InitialPage-Dropdown-text-group">
                      <span className="InitialPage-Dropdown-label">Our Properties</span>
                      <span className="InitialPage-Dropdown-selected">{selectedProperty}</span>
                    </div>
                  </div>
                  {/* <span className={`InitialPage-Dropdown-arrow ${isOpen ? 'open' : ''}`}>&#9662;</span> */}
                </div>

                {/* <div className={`InitialPage-Dropdown-menu ${isOpen ? 'show' : ''}`}>
                  {properties.map((property) => (
                    <div
                      key={property}
                      className="InitialPage-Dropdown-item"
                      onClick={() => {
                        setSelectedProperty(property);
                        setIsOpen(false);
                      }}
                    >
                      {property}
                    </div>
                  ))}
                </div> */}
              </div>

              {/* Native Date Picker */}
              <div className="InitialPage-Datepicker-container">
    <label className="InitialPage-Datepicker-header">
      <div 
        className="InitialPage-Datepicker-icon-text" 
        onClick={handleOpenCalendar}
        style={{ cursor: 'pointer' }}
      >
        <img src={cal} className="InitialPage-Datepicker-calendar-icon" alt="calendar" />
        <div className="InitialPage-Datepicker-text-group">
          <span className="InitialPage-Datepicker-label">Select Check-in</span>
          <input
            type="date"
            ref={dateInputRef}
            className="InitialPage-Datepicker-input"
            min={minDateString}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={{
              opacity: 0,
              position: 'absolute',
              pointerEvents: 'none',
            }}
          />
          <span className='InitialPage-Dropdown-selected'>{startDate ? formatDate(startDate) : 'Tap to select a date'}</span>
        </div>
      </div>
    </label>
  </div>
            </div>

          <button className='InitialPage-SearchBtn' onClick={() => handleSearch()}>Search</button>
          </div>
        </div>
      </div>
    </div>
  );
};
