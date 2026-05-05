import React, { useEffect, useState, useRef } from "react";
import "../Styles/CouponCode.css";
import copy from "../Assets/Coupon/copy.png";
import coupon from "../Assets/Coupon/coupon.png";

// Preload icons statically
const couponIcons = [
  require("../Assets/Coupon/coupon1.png"),
  require("../Assets/Coupon/coupon2.png"),
  require("../Assets/Coupon/coupon3.png"),
  require("../Assets/Coupon/coupon4.png"),
  require("../Assets/Coupon/coupon5.png"),
];

const CouponCode = ({ setCouponCodeData, selectedResortValue }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animateTrigger, setAnimateTrigger] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const popupRef = useRef(null);

  const [couponData, setCouponData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formattedDate, setFormattedDate] = useState("");
  const [resortValueForCoupons,setResortValueForCoupons] = useState(0);

  useEffect(() => {
  if (selectedResortValue === "Shilhaandara") {
    setResortValueForCoupons(2);
  } else if (selectedResortValue === "Guhantara") {
    setResortValueForCoupons(1);
  } else {
    setResortValueForCoupons(0);
  }
}, [selectedResortValue]);

  const pad = (n) => (n < 10 ? "0" + n : n);

  // Initialize formattedDate once on mount
  useEffect(() => {
    const now = new Date();
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate()
    )} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(
      now.getSeconds()
    )}`;
    setFormattedDate(date);
  }, []);

  // Fetch coupon data when formattedDate is set
  useEffect(() => {
    if (!formattedDate || resortValueForCoupons === 0) return;

    let isCancelled = false;

    const fetchCoupons = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("https://rashiecotourism.com/bookings/ajax.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ call: 1414, date: formattedDate }),
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        if (!isCancelled) {
  const couponDataHolderForCheckingDisplay = [];

  // Loop through 'data' and add elements with display === 1 to couponDataHolderForCheckingDisplay
  for (const item of data) {
    // console.log("iterating through loop with",item);
    if (item.display === 1 && item.resort_name === resortValueForCoupons) {
      couponDataHolderForCheckingDisplay.push(item);
    }
  }

  // Set the filtered data
  setCouponData(couponDataHolderForCheckingDisplay);
  // The original setCouponCodeData(data) might need to be adjusted
  // depending on whether couponCodeData also needs to be filtered or not.
  // For now, it's kept as is, but consider if it should also use the filtered data.
  setCouponCodeData(data); // Consider if this should be setCouponCodeData(couponDataHolderForCheckingDisplay);

  setLoading(false);
  setCurrentIndex(0); // reset index when new data loads
  setAnimateTrigger(true); // start animation
}
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || "Failed to load coupons");
          setLoading(false);
        }
      }
    };

    fetchCoupons();

    return () => {
      isCancelled = true; // cancel any state updates if unmounted or deps changed
    };
  }, [formattedDate, setCouponCodeData, resortValueForCoupons]);

  // Rotate coupons every 4 seconds with animation
  useEffect(() => {
    if (couponData.length === 0) return;

    const interval = setInterval(() => {
      setAnimateTrigger(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % couponData.length);
        setAnimateTrigger(true);
      }, 70);
    }, 4000);

    return () => clearInterval(interval);
  }, [couponData]);

  // Copy coupon code to clipboard
  const handleCopy = (coupon, index = null) => {
    navigator.clipboard.writeText(coupon);
    setCopied(true);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopied(false);
      setCopiedIndex(null);
    }, 4000);
  };

  // Close popup on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setShowPopup(false);
      }
    };
    if (showPopup) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showPopup]);

  const currentCoupon = couponData.length > 0 ? couponData[currentIndex] : null;
  const iconPath =
    couponData.length > 0 ? couponIcons[currentIndex % couponIcons.length] : null;

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!couponData || couponData.length === 0 || couponData.every(coupon => coupon.display === 0)) {
    return (
  <div className="CouponCode-container">
    <div className="CouponCode-header-section">
      <div className="CouponCode-header-sub-1">
        <img src={coupon} alt="couponIcon" className="CouponCode-image" />
        Discount
      </div>
      {/* <div className="CouponCode-header-sub-2" onClick={() => setShowPopup(true)}>
        See all
      </div> */}
    </div>

    <div className="CouponCode-display-container CouponCode-display-container-fixer">
      <div className="CouponCode-empty-message">Stay tuned! Exciting offers will be available soon.</div>
    </div>
  </div>
);
}

  return (
    <div className="CouponCode-container">
      <>
        <div className="CouponCode-header-section">
          <div className="CouponCode-header-sub-1">
            <img src={coupon} alt="couponIcon" className="CouponCode-image" />
            Discount
          </div>
          <div className="CouponCode-header-sub-2" onClick={() => setShowPopup(true)}>
            See all
          </div>
        </div>

        <div className="CouponCode-display-container">
  {currentCoupon ? (
    <>
      <div className={`CouponCode-display-header ${animateTrigger ? "slide-in" : ""}`}>
        <img
          src={iconPath}
          alt="icon"
          className={`CouponCode-display-icon ${animateTrigger ? "fade-in" : ""}`}
        />
        {currentCoupon.discription}
      </div>
      <div className={`CouponCode-display-condition ${animateTrigger ? "slide-in" : ""}`}>
        {currentCoupon.condition}
      </div>
      <div className={`CouponCode-display-code-itself ${animateTrigger ? "slide-in" : ""}`}>
        {currentCoupon.couponname}
        <img
          src={copy}
          alt="copy"
          className="CouponCode-display-copy-icon"
          onClick={() => handleCopy(currentCoupon.couponname)}
          style={{ cursor: "pointer" }}
        />
      </div>
      {copied && copiedIndex === null && <div className="copied-tooltip">Copied!</div>}
    </>
  ) : (
    <div className="CouponCode-container">
    <div className="CouponCode-header-section">
      <div className="CouponCode-header-sub-1">
        <img src={coupon} alt="couponIcon" className="CouponCode-image" />
        Discount
      </div>
      {/* <div className="CouponCode-header-sub-2" onClick={() => setShowPopup(true)}>
        See all
      </div> */}
    </div>

    <div className="CouponCode-display-container CouponCode-display-container-fixer">
      <div className="CouponCode-empty-message">Stay tuned! Exciting offers will be available soon.</div>
    </div>
  </div>
  )}
</div>
      </>

      {showPopup && (
        <div className="CouponCode-overlay">
          <div className="CouponCode-popup-container" ref={popupRef}>
            <div className="CouponCode-header-section CouponCode-pop-header-margin-adjuster">
              <div className="CouponCode-header-sub-1">
                <img src={coupon} alt="couponIcon" className="CouponCode-image" />
                Discount
              </div>
              <span onClick={() => setShowPopup(false)} style={{ cursor: "pointer" }}>
                X
              </span>
            </div>

            {couponData.length > 0 ? (
  couponData.map((coup, index) => {
    const icon = couponIcons[index % couponIcons.length];
    return (
      <div
        key={index}
        className="CouponCode-display-container CouponCode-display-container-for-popup"
        style={{ marginBottom: "1vw" }}
      >
        <div className="CouponCode-display-header">
          <img src={icon} alt="icon" className="CouponCode-display-icon" />
          {coup.discription}
        </div>
        <div className="CouponCode-display-condition">{coup.condition}</div>
        <div className="CouponCode-display-code-itself">
          {coup.couponname}
          <img
            src={copy}
            alt="copy"
            className="CouponCode-display-copy-icon"
            onClick={() => handleCopy(coup.couponname, index)}
            style={{ cursor: "pointer" }}
          />
        </div>
        {copied && copiedIndex === index && <div className="copied-tooltip">Copied!</div>}
      </div>
    );
  })
) : (
  <div className="CouponCode-container">
    <div className="CouponCode-header-section">
      <div className="CouponCode-header-sub-1">
        <img src={coupon} alt="couponIcon" className="CouponCode-image" />
        Discount
      </div>
      {/* <div className="CouponCode-header-sub-2" onClick={() => setShowPopup(true)}>
        See all
      </div> */}
    </div>

    <div className="CouponCode-display-container CouponCode-display-container-fixer">
      <div className="CouponCode-empty-message">Stay tuned! Exciting offers will be available soon.</div>
    </div>
  </div>
)}
          </div>
        </div>
      )}
    </div>
  );
};

export default CouponCode;
