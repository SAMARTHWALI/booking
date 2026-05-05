import React, { useState , useMemo , useCallback } from 'react';
import { useEffect, useRef } from 'react';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../Styles/Packages.css";
import time from "../Assets/PackagesBanner/time.png";
import indoorgames from "../Assets/PackagesBanner/ActivitiesIcons/indoorgames.png";
import raindance from "../Assets/PackagesBanner/ActivitiesIcons/raindance.png";
import kidsactivity from "../Assets/PackagesBanner/ActivitiesIcons/kidsactivity.png";
import swimmingpool from "../Assets/PackagesBanner/ActivitiesIcons/swimmingpool.png";
import outdoorgames from "../Assets/PackagesBanner/ActivitiesIcons/outdoorgames.png";
import activitycoupon from "../Assets/PackagesBanner/ActivitiesIcons/activitycoupon.png";
import ReadMore from './ReadMore';
// import packageData from "../Jsons/Main.json";

const Packages = ({ selectedCategoryToDisplayPackage,selectedParameterInDateSection,setMainAdultCount,setMainKidsCount,setSummary,setPackageDataForDescription,campaignId}) => {
  const [expandedPackageId, setExpandedPackageId] = useState(null);
  const [counters, setCounters] = useState({});
  const [toastMessage, setToastMessage] = useState(null);
  // const [variableToSetAdults, setVariableToSetAdults] = useState(0);
  // const [variableToSetKids, setVariableToSetKids] = useState(0);
  // const isWeekend=false;

  const [packageData, setPackageData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const lastFetchRef = useRef({ resort: null, date: null });
  const [resortNameForPackageImage,setResortNameForPackageImage] = useState("");

  // console.log("Special id var",specialId);

  useEffect(() => {
    const { SelectedDateValue: date, selectedResortValue: resortRaw } =
      selectedParameterInDateSection || {};

    const resort = resortRaw?.toLowerCase();
    setResortNameForPackageImage(resort);

    // Guard clause to prevent early or invalid fetches
    if (!date || !resort) return;

    const isSameAsLast =
      lastFetchRef.current.resort === resort &&
      lastFetchRef.current.date === date;

    if (isSameAsLast) {
      //console.log("⏸️ Skipping fetch — same resort and date");
      return;
    }

    //console.log("🔁 Fetching new packages...");
    const data = {
      call: 9743,
      resort,
      date,
    };

    // console.log("data passed", data);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://rashiecotourism.com/bookings/ajax.php", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const responseJson = JSON.parse(xhr.responseText);
          setPackageData(responseJson);
          setPackageDataForDescription(responseJson);
          // console.log("✅ Packages fetched:", responseJson);
        } catch (parseError) {
          console.error("❌ Failed to parse JSON response:", parseError);
          setError("Failed to parse JSON response.");
        }
      } else {
        console.error("❌ Request failed with status", xhr.status);
        setError(`Request failed with status ${xhr.status}`);
      }
      setLoading(false);
    };

    xhr.onerror = function () {
      console.error("❌ Network error occurred.");
      setError("Network error occurred.");
      setLoading(false);
    };

    xhr.send(JSON.stringify(data));

    // Save current fetch parameters to avoid redundant fetches
    lastFetchRef.current = { resort, date };
  }, [
    selectedParameterInDateSection?.SelectedDateValue,
    selectedParameterInDateSection?.selectedResortValue,
  ]);

  // useEffect(() => {
  //   console.log("📦 Updated packageData:", packageData);
  // }, [packageData]);

const [isWeekend, setIsWeekend] = useState(false);

 useEffect(() => {
  const date = selectedParameterInDateSection?.SelectedDateValue;
  if (!date) return;

  const day = new Date(date).getDay();
  const isSatSun = day === 0 || day === 5 ||  day === 6;

  const xhr = new XMLHttpRequest();
  xhr.open("POST", "https://rashiecotourism.com/bookings/ajax.php", true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      try {
        const res = JSON.parse(xhr.responseText);
        // console.log("🗓️ Holiday response:", res);

        if (res.status === "1") {
          setIsWeekend(true); // Backend says it's a holiday
        } else {
          setIsWeekend(isSatSun); // Fallback to weekend logic
        }
      } catch (e) {
        console.error("❌ Failed to parse holiday check:", e);
        setIsWeekend(isSatSun); // Fallback in case of error
      }
    } else {
      console.error("❌ Weekend check failed", xhr.status);
      setIsWeekend(isSatSun);
    }
  };

  xhr.onerror = function () {
    console.error("❌ Network error in holiday check");
    setIsWeekend(isSatSun);
  };

  const payload = {
    call: 1212,
    date: `${date} 00:00:00`
  };

  xhr.send(JSON.stringify(payload));
}, [selectedParameterInDateSection?.SelectedDateValue]);


React.useEffect(() => {
  if (toastMessage) {
    toast[toastMessage.type](toastMessage.text);
    setToastMessage(null);
  }
}, [toastMessage]);


// const [specialCategoryData, setSpecialCategoryData] = useState([]);
// const specialIdsToDisplayInSpecial = JSON.parse(sessionStorage.getItem('packageCampaignId') || []);

const [specialCategoryData, setSpecialCategoryData] = useState([]);
const specialIdsToDisplayInSpecial = JSON.parse(sessionStorage.getItem('packageCampaignId') || '[]');
// console.log(specialIdsToDisplayInSpecial);

useEffect(() => {
  if (
    selectedCategoryToDisplayPackage === "Special" &&
    specialIdsToDisplayInSpecial.length > 0
  ) {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://rashiecotourism.com/bookings/ajax.php", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const responseArray = JSON.parse(xhr.responseText); // expecting an array

          // console.log(responseArray);

          const selectedDate = new Date(selectedParameterInDateSection.SelectedDateValue).getTime();
          const selectedDay = new Date(selectedDate).getDay(); // 0 = Sunday

          const validatedPackages = responseArray.map(pkg => {
            const validFrom = Number(pkg.package_valid_from) * 1000;
            const validTill = Number(pkg.package_valid_till) * 1000;

            let availableDays = [];
            try {
              availableDays = JSON.parse(pkg.available_days || "[]").map(Number);
            } catch (e) {
              console.warn("Could not parse available_days", e);
            }

            const isDayAllowed = availableDays.includes(selectedDay === 0 ? 7 : selectedDay);
            const isValid = selectedDate >= validFrom && selectedDate <= validTill && isDayAllowed;

             if (isValid) {
              return {
                ...pkg, // full package object
                isValid: true,
              };
            } else {
              return {
                ...pkg,
                isValid: false,
              };
            }
          });

          setSpecialCategoryData(validatedPackages);
        } catch (parseError) {
          console.error("❌ Failed to parse JSON response:", parseError);
        }
      } else {
        console.error("❌ Request failed with status", xhr.status);
      }
    };

    const requestBody = JSON.stringify({
      call: "2336",
      pid: specialIdsToDisplayInSpecial,
    });

    xhr.send(requestBody);
  }
}, [selectedCategoryToDisplayPackage, selectedParameterInDateSection?.SelectedDateValue]);

const selectedCategoryData = useMemo(() => {
  if (selectedCategoryToDisplayPackage === "Special") {
    return specialCategoryData;
  }

  return packageData.filter(pkg => pkg.package_category === selectedCategoryToDisplayPackage);
}, [selectedCategoryToDisplayPackage, specialCategoryData, packageData]);


useEffect(() => {
  const handler = setTimeout(() => {
    const totalAdults = Object.values(counters).reduce((sum, c) => sum + (c.adults || 0), 0);
    const totalKids = Object.values(counters).reduce((sum, c) => sum + (c.kids || 0), 0);

    setMainAdultCount(totalAdults);
    setMainKidsCount(totalKids);
  }, 10); // Debounce delay (100ms or tune as needed)

  return () => clearTimeout(handler); // Cleanup to prevent overlapping
}, [counters]);

const updateCounter = (pid, type, delta) => {
  setCounters(prev => {
    const pkg = selectedCategoryData.find(p => p.pid === pid);
    if (!pkg) return prev;

    const current = prev[pid] || { adults: 0, kids: 0, breakfast: false };
    const updated = { ...current };

    const currentTotalPeople = updated.adults + updated.kids;
    const newTotalPeople = currentTotalPeople + delta;

    if (newTotalPeople > pkg.max_handout_per_day) {
      toast.info("Unfortunately, slots for this package are fully booked.");
      return prev;
    }

    updated[type] = Math.max(0, updated[type] + delta);
    const newCounters = { ...prev, [pid]: updated };

    // // ✅ Update Main Counts Safely
    // const totalAdults = Object.values(newCounters).reduce((sum, c) => sum + (c.adults || 0), 0);
    // const totalKids = Object.values(newCounters).reduce((sum, c) => sum + (c.kids || 0), 0);

    // setMainAdultCount(totalAdults);
    // setMainKidsCount(totalKids);

    return newCounters;
  });
};

  const toggleBreakfast = (pid) => {
  setCounters(prev => {
    const current = prev[pid] || { adults: 0, kids: 0, breakfast: false };
    return {
      ...prev,
      [pid]: {
        ...current,
        breakfast: !current.breakfast
      }
    };
  });
};

  const renderActivities = (facilitiesJSON, activityCoupons) => {
  const facilities = JSON.parse(facilitiesJSON);
  const icons = {
    "Rain dance": raindance,
    "Indoor games": indoorgames,
    "Outdoor games": outdoorgames,
    "Swimming Pool": swimmingpool,
    "Kid's Activity": kidsactivity,
    "Activity Coupons": activitycoupon
  };

  // Create the base list of activity items from the facilitiesJSON
  const activityElements = Object.entries(facilities)
    .filter(([key]) => icons[key])
    .map(([key]) => (
      <div key={key} className='Packages-container-packages-content-header-activites-holder'>
        <img
          src={icons[key]}
          alt='activity-icons'
          className='Packages-container-packages-content-header-activites-icons'
        />
        <span className='Packages-container-packages-content-header-activites-name'>
          {key}
        </span>
      </div>
    ));

  // Add Activity Coupons if the count is more than 0
  if (activityCoupons > 0) {
    activityElements.push(
      <div key="Activity Coupons" className='Packages-container-packages-content-header-activites-holder'>
        <img
          src={icons["Activity Coupons"]}
          alt='activity-icons'
          className='Packages-container-packages-content-header-activites-icons'
        />
        <span className='Packages-container-packages-content-header-activites-name'>
          {`${activityCoupons} Points`}
        </span>
      </div>
    );
  }

  return activityElements;
};

  const calculatePrice = useCallback((pkg, counts) => {
  const parse = (value) => {
    const num = parseFloat(value);
    return !isNaN(num) && isFinite(num) ? num : 0;
  };

  const adults = parse(counts?.adults) || 0;
  const kids = parse(counts?.kids) || 0;
  const breakfast = counts?.breakfast || false;

  const adultBase = parse(pkg.package_price);
  const kidBase = parse(pkg.package_kids_price);
  const adultWeekend = isWeekend ? parse(pkg.package_adult_weekend_addition_price) : 0;
  const kidWeekend = isWeekend ? parse(pkg.package_kids_weeked_addition_price) : 0;
  const foodAdult = breakfast ? parse(pkg.package_adult_food_price) : 0;
  const foodKid = breakfast ? parse(pkg.package_kids_food_price) : 0;

  const adultTotal = adults * (adultBase + adultWeekend + foodAdult);
  const kidTotal = kids * (kidBase + kidWeekend + foodKid);

  return {
    adultPrice: `${adultBase + adultWeekend}${breakfast ? ` + ₹${foodAdult}` : ''}`,
    kidPrice: `${kidBase + kidWeekend}${breakfast ? ` + ₹${foodKid}` : ''}`,
    total: adultTotal + kidTotal
  };
}, [isWeekend]);

  const togglePackageDetails = (packageId) => {
    setExpandedPackageId(expandedPackageId === packageId ? null : packageId);
  };

  const formatTimeRange = (start, end) => {
    const format = (time) => time.replace(/\s?(AM|PM)/i, '$1'); 
    return `${format(start)} - ${format(end)}`;
  };

const getSummaryJSON = useCallback(() => {
  const summary = [];
  let grandTotal = 0;
  let totalAdults = 0;
  let totalKids = 0;
  let max_allowed_kids = 0;
  let max_allowed_adults = 0;

  if (!Array.isArray(selectedCategoryData)) {
    // If it's not an array (e.g., object with "availability" or undefined), return safe defaults
    return { summary, grandTotal, totalAdults, totalKids, max_allowed_kids, max_allowed_adults };
  }

  selectedCategoryData.forEach(pkg => {
    const counts = counters[pkg.pid] || { adults: 0, kids: 0, breakfast: false };
    const { total, adultPrice, kidPrice } = calculatePrice(pkg, counts);

    if (counts.adults > 0 || counts.kids > 0) {
      const packageSummary = {
        pid: pkg.pid,
        package_name: pkg.package_title,
        package_category: pkg.package_category,
        package_timings: pkg.package_timings,
        package_heading: pkg.package_shortname,
        discount_type: pkg.discount_type,
        package_img:pkg.package_img,
        package_discount: pkg.package_discount,
        package_tax:pkg.package_tax,
        package_food_tax: pkg.package_food_tax,
        breakfast_selected: counts.breakfast,
        adults_selected: counts.adults,
        kids_selected: counts.kids,
        price_breakdown: {
          per_adult: adultPrice,
          per_kid: kidPrice,
          total_for_this_package: total
        }
      };

      if (counts.breakfast) {
        packageSummary.breakfast_details = {
          adult_breakfast_price: parseFloat(pkg.package_adult_food_price) || 0,
          kid_breakfast_price: parseFloat(pkg.package_kids_food_price) || 0
        };
      }

      summary.push(packageSummary);
      grandTotal += total;
      totalAdults += counts.adults;
      totalKids += counts.kids;
    }
  });

  return {
    max_allowed_adults: selectedParameterInDateSection.MainAdultCount,
    max_allowed_kids: selectedParameterInDateSection.MainKidsCount,
    total_adults_selected: totalAdults,
    total_kids_selected: totalKids,
    selected_packages: summary,
    total_price: grandTotal
  };  
}, [selectedCategoryData, selectedParameterInDateSection.MainAdultCount, selectedParameterInDateSection.MainKidsCount, counters, calculatePrice]);

React.useEffect(() => {
  const categorySummary = getSummaryJSON();

  setSummary(prev => {
    const updatedPackages = [];

    // Add or update only non-zero selected packages from this category
    for (const newPkg of categorySummary.selected_packages || categorySummary.summary || []) {
      if (newPkg.adults_selected === 0 && newPkg.kids_selected === 0) continue;
      updatedPackages.push(newPkg);
    }

    // Retain packages from other categories that aren't in this category
    for (const prevPkg of prev.selected_packages || []) {
      const stillExists = categorySummary.selected_packages.find(p => p.pid === prevPkg.pid);
      if (!stillExists && selectedCategoryData.every(pkg => pkg.pid !== prevPkg.pid)) {
        updatedPackages.push(prevPkg);
      }
    }

    // Recalculate totals
    const newTotalPrice = updatedPackages.reduce((acc, pkg) => acc + pkg.price_breakdown.total_for_this_package, 0);
    const newTotalAdults = updatedPackages.reduce((acc, pkg) => acc + pkg.adults_selected, 0);
    const newTotalKids = updatedPackages.reduce((acc, pkg) => acc + pkg.kids_selected, 0);

    return {
      ...prev,
      selected_packages: updatedPackages,
      total_price: newTotalPrice,
      total_adults_selected: newTotalAdults,
      total_kids_selected: newTotalKids,
      max_allowed_adults: categorySummary.max_allowed_adults,
      max_allowed_kids: categorySummary.max_allowed_kids
    };
  });
}, [counters, getSummaryJSON, setSummary, selectedCategoryData]);

const containerRef = useRef(null);
const detailsRefs = useRef({});

useEffect(() => {
  if (
    expandedPackageId &&
    detailsRefs.current[expandedPackageId] &&
    containerRef.current
  ) {
    // Use a timeout to allow DOM to render updated content
    const timeout = setTimeout(() => {
      const containerTop = containerRef.current.getBoundingClientRect().top;
      const detailsTop = detailsRefs.current[expandedPackageId].current.getBoundingClientRect().top;

      const offset = detailsTop - containerTop + containerRef.current.scrollTop - 40;

      containerRef.current.scrollTo({
        top: offset,
        behavior: 'smooth'
      });
    }, 100); // slight delay (100ms) to allow rendering

    return () => clearTimeout(timeout);
  }
}, [expandedPackageId]);


// console.log("📦 Selected category data:", selectedCategoryData);
// console.log(Array.isArray(selectedCategoryData) ? "📦 It's an array" : "📦 It's not an array");

const validSpecialPackages = [];
const invalidSpecialPackages = [];

if (selectedCategoryToDisplayPackage === "Special" && Array.isArray(selectedCategoryData)) {
  selectedCategoryData.forEach(pkg => {
    if (pkg.isValid) {
      validSpecialPackages.push(pkg);
    } else {
      invalidSpecialPackages.push(pkg);
    }
  });
}

const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

const renderValidPackage = (pkg, index) => {
  if (!detailsRefs.current[pkg.pid]) {
    detailsRefs.current[pkg.pid] = React.createRef();
  }

  const counts = counters[pkg.pid] || { adults: 0, kids: 0, breakfast: false };
  const pricing = calculatePrice(pkg, counts);
  const timings = JSON.parse(pkg.package_timings);

  let disableSelection = false;
  if (pkg.valid_date) {
    const selectedDate = new Date(selectedParameterInDateSection.SelectedDateValue);
    const validDate = new Date(pkg.valid_date);
    const isSelectedDateValid = !isNaN(selectedDate.getTime());
    const isValidDateValid = !isNaN(validDate.getTime());

    if (isSelectedDateValid && isValidDateValid) {
      const formattedSelectedDate = selectedDate.toISOString().split("T")[0];
      const formattedValidDate = validDate.toISOString().split("T")[0];
      disableSelection = formattedSelectedDate !== formattedValidDate;
    } else {
      disableSelection = true;
    }
  }

  const isEvents = selectedCategoryToDisplayPackage === "Events";
  const imageUrl = isEvents && isMobile
    ? `https://rashiecotourism.com/bookings/PackageBanners/${resortNameForPackageImage}/mobileimage${pkg.pid}.webp`
    : `https://rashiecotourism.com/bookings/PackageBanners/${resortNameForPackageImage}/image${pkg.pid}.webp`;

    return (
            <div key={pkg.pid} className='Package-container-whole-package-container'>
              <div className='Packages-container-packages-holder'>
                <div
  className="Packages-container-packages-poster-holder"
  style={
    isMobile && selectedCategoryToDisplayPackage === "Events"
      ? { height: "95vw" }
      : {}
  }
>
                  <img
  src={imageUrl}
  alt="package-banners"
  className="Packages-container-packages-poster"
/>
                </div>

                <div className='Packages-container-packages-content-holder'>
                  <div className='Packages-container-packages-content-header'>
                    <div className='Packages-container-packages-content-header-name-and-activities-holder'>
                      <div className='Packages-container-packages-content-header-name-and-activites-header'>{pkg.package_title}</div>
                      <div className='Package-container-holder-which-holds-all-activites'>
                        {renderActivities(pkg.package_facilities,pkg.activity_coupons)}
                      </div>
                      
                      <div className='Package-container-pacakges-content-bottom-time-Phone'>
                      <div className='Package-container-pacakges-content-bottom-time'>
                        <img src={time} alt='time' className='Package-container-pacakges-content-bottom-time-icon' />&nbsp;&nbsp;
                        <span>
                          {formatTimeRange(
                            pkg.package_breakfast_option === 1 && counts.breakfast ? "09:00AM" : timings.starts,
                            timings.ends
                          )}
                        </span>
                      </div>
                      </div>
                    </div>

                    <div className='Packages-container-packages-content-counter-holder-container'>
                      <div className='Packages-container-packages-content-header-count-holder'>
                        <div className='Packages-container-packages-content-header-count-holder-header'>Adults</div>
                        <div className='Packages-container-packages-content-header-count-holder-counter'>
                          <span
  className='Packages-container-packages-content-header-count-holder-counter-minus'
  onClick={!disableSelection ? () => updateCounter(pkg.pid, 'adults', -1) : undefined}
  style={{ visibility: disableSelection ? 'hidden' : 'visible' }}
>-</span>&nbsp;
                          {counts.adults}&nbsp;
                          <span
  className='Packages-container-packages-content-header-count-holder-counter-plus'
  onClick={!disableSelection ? () => updateCounter(pkg.pid, 'adults', 1) : undefined}
  style={{ visibility: disableSelection ? 'hidden' : 'visible' }}
>+</span>
                        </div>
                      </div>

                      {pkg.kids === 1 ? 
                      <>
                      <div className='Packages-container-packages-content-header-count-holder'>
                        <div className='Packages-container-packages-content-header-count-holder-header'>Kids</div>
                        <div className='Packages-container-packages-content-header-count-holder-counter'>
                          <span
                  className='Packages-container-packages-content-header-count-holder-counter-minus'
                  onClick={!disableSelection ? () => updateCounter(pkg.pid, 'kids', -1) : undefined}
                  style={{ visibility: disableSelection ? 'hidden' : 'visible' }}
                >
                  -
                </span>&nbsp;
                          {counts.kids}&nbsp;
                          <span
                  className='Packages-container-packages-content-header-count-holder-counter-plus'
                  onClick={!disableSelection ? () => updateCounter(pkg.pid, 'kids', 1) : undefined}
                  style={{ visibility: disableSelection ? 'hidden' : 'visible' }}
                >
                  +
                </span>
                        </div>
                      </div>
                      </> : <></>}
                    </div>
                  </div>

                  <div className='Packages-container-packages-content-bottom'>
                    <div className='Package-container-pacakges-content-bottom-price-container'>
                      <div className='Package-container-pacakges-content-bottom-price'>
                        <div>
                          <span className='Package-container-pacakges-content-bottom-price-value'>₹ {pricing.adultPrice}+ GST</span>
                          <span className='Package-container-pacakges-content-bottom-price-type'>/Adult</span>
                        </div>
                      {pkg.kids === 1 ? 
                      <>
                      <div>
                          <span className='Package-container-pacakges-content-bottom-price-value'>₹ {pricing.kidPrice}+ GST</span>
                          <span className='Package-container-pacakges-content-bottom-price-type'>/Kid</span>
                        
                        </div>
                      </> : <></>}
                      </div>
                    </div>

                      <div className={`Package-container-pacakges-content-bottom-breakfast-and-time-container ${pkg.kids === 0 ? 'kids-zero' : 'kids-not-zero'}`}>
                        {pkg.package_breakfast_option === 1 && (
                        <div className='Package-container-pacakges-content-bottom-breakfast-container-gradient'>
                          <div className='Package-container-pacakges-content-bottom-breakfast-container'>
                            <input
                              type='checkbox'
                              checked={counts.breakfast}
                              onChange={() => toggleBreakfast(pkg.pid)}
                            />
                            &nbsp;&nbsp;
                            <span>{pkg.pid === 40 ? "Add On Lunch" : "Add On Breakfast"}</span>
                          </div>
                          
                        </div>
                      )}
                      <div className='Package-container-pacakges-content-bottom-time-laptop'>
                      <div className='Package-container-pacakges-content-bottom-time'>
                        <img src={time} alt='time' className='Package-container-pacakges-content-bottom-time-icon' />&nbsp;&nbsp;
                        <span>
                          {formatTimeRange(
                            pkg.package_breakfast_option === 1 && counts.breakfast ? "09:00AM" : timings.starts,
                            timings.ends
                          )}
                        </span>
                      </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`Package-container-read-more ${expandedPackageId === pkg.pid ? 'active' : ''}`} onClick={() => togglePackageDetails(pkg.pid)}>
                {expandedPackageId === pkg.pid ? (
                  <>
                    Read Less
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ marginLeft: '8px', transform: 'rotate(180deg)' }}>
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                ) : (
                  <>
                    Read More
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ marginLeft: '8px' }}>
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                )}
              </div>
              {expandedPackageId === pkg.pid && (
                <div className="package-details-wrapper" ref={detailsRefs.current[pkg.pid]}>
                  <ReadMore 
                    readMoreTitle={pkg.package_title}  
                    couponCount={pkg.activity_coupons}  
                    perAdultPrice={pricing.adultPrice}  
                    perKidPrice={pricing.kidPrice}  
                    kidsAllowance={pkg.kids}
                    activitiesTableContent={pkg.package_facilities}  
                    activityWithPoints={pkg.activities_with_points}
                    onClose={() => togglePackageDetails(pkg.pid)} 
                  />
                </div>
              )}
            </div>
          );
};

  return (
    <div className='Packages-container'>
      <div className='Packages-container-header'>Packages Of Choice</div>
      <div className='Packages-container-which-holds-packages' ref={containerRef}>
        {loading ? (
          <div className="Packages-container-packages-content-header-name-and-activites-header">
            Please wait...
          </div>
        ) : selectedCategoryToDisplayPackage !== "Special" ? (
          // ✅ Handle non-special categories
          Array.isArray(selectedCategoryData) && selectedCategoryData.length > 0 ? (
            selectedCategoryData.map((pkg, index) => renderValidPackage(pkg, index))
          ) : (
            <div className="Packages-container-packages-content-header-name-and-activites-header">
              No packages found.
            </div>
          )
        ) : (
          // ✅ Handle Special category — first render valid, then invalid messages
          <>
            {validSpecialPackages.length > 0 ? (
              validSpecialPackages.map((pkg, index) => renderValidPackage(pkg, index))
            ) : null}

            {invalidSpecialPackages.length > 0 ? (
              invalidSpecialPackages.map((pkg, index) => {
                const dayMap = {
                  "1": "Sunday",
                  "2": "Monday",
                  "3": "Tuesday",
                  "4": "Wednesday",
                  "5": "Thursday",
                  "6": "Friday",
                  "7": "Saturday",
                };

                const formatDate = (timestamp) => {
                  const date = new Date(timestamp);
                  return date.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  });
                };

                let availableDays = "";
                try {
                  const parsedDays = JSON.parse(pkg.available_days || "[]");
                  availableDays = parsedDays.map((day) => dayMap[day]).filter(Boolean).join(", ");
                } catch (err) {
                  availableDays = "Unknown Days";
                }

                const validFrom = pkg.package_valid_from ? formatDate(pkg.package_valid_from * 1000) : "Unknown";
                const validTill = pkg.package_valid_till ? formatDate(pkg.package_valid_till * 1000) : "Unknown";

                return (
                  <div key={`invalid-${index}`} className="Packages-container-packages-content-header-name-and-activites-header">
                    The <strong>{pkg.package_title}</strong> package is available from <strong>{validFrom}</strong> to <strong>{validTill}</strong> on <strong>{availableDays}</strong>.
                  </div>
                );
              })
            ) : (
              <div className="Packages-container-packages-content-header-name-and-activites-header">
                No packages found.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

};

export default Packages;
