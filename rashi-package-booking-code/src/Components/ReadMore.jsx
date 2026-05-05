import "../Styles/ReadMore.css";
import { useState } from "react";

const ReadMore = ({
  readMoreTitle,
  activitiesTableContent,
  activityWithPoints,
  perKidPrice,
  kidsAllowance,
  perAdultPrice,
  couponCount,
  onClose,
}) => {
  // Process the dynamic data
  const activities = JSON.parse(activitiesTableContent); // Parse activities JSON string
  const formattedPerAdultPrice = perAdultPrice.toLocaleString(); // Format the adult price
  const formattedPerKidPrice = perKidPrice.toLocaleString(); // Format the kid price

  // Format coupon count
  const formattedCouponCount = couponCount ? couponCount : 0;
  const [showPoints, setShowPoints] = useState(false);

  const parsedActivityWithPoints = typeof activityWithPoints === "string"
  ? JSON.parse(activityWithPoints)
  : activityWithPoints;

  return (
    <div className="package-details-container">
      <div className="package-details-content">
        {/* Header with ribbon background */}
        <div className="package-details-header">
          <div className="ribbon-header">
            <span>{readMoreTitle}</span>
          </div>
        </div>

        {/* Pricing Table */}
        <div className="pricing-table">
          <div className="pricing-row">
            <div className="pricing-cell">
              INR {formattedPerAdultPrice}/- + GST Per adult
            </div>
            <div className="pricing-cell">
              {kidsAllowance === 1
                ? `INR ${formattedPerKidPrice}/- + GST Per kid`
                : "Kids are not allowed for this package"}
            </div>
          </div>

          {/* {formattedCouponCount > 0 && (
            <div className="pricing-row full-width">
              <div className="pricing-cell">
                Coupons: {formattedCouponCount} Activity coupons
              </div>
            </div>
          )} */}
        </div>

        {/* Price Includes Section */}
        <div className="package-details-section">
          <div className="ribbon-header">
            <span>Price Includes</span>
          </div>

          <div className="includes-table">
            {formattedCouponCount > 0 && (
              <div className="includes-row">
                <div className="includes-cell label">Points:</div>
                <div className="includes-cell">{formattedCouponCount} Activity Points</div>
              </div>
            )}
            {formattedCouponCount > 0 && parsedActivityWithPoints && Object.keys(parsedActivityWithPoints).length > 0 && (
             <div className="includes-row">
               <div className="includes-cell label">Activity Point Chart:</div>
               <div className="includes-cell">
                 <button className="toggle-btn" onClick={() => setShowPoints(!showPoints)}>
                   {showPoints ? "Hide Activities" : "View Activities"}
                 </button>
                 {showPoints && (
                   <ul className="activity-list">
                     {Object.entries(parsedActivityWithPoints).map(([activity, points], index) => (
                       <li key={index + 1}><b>{activity}</b>: {points}</li>
                     ))}
                   </ul>
                 )}
               </div>
             </div>
           )}
            {Object.entries(activities).map(
              ([activity, description], index) => (
                <div className="includes-row" key={index}>
                  <div className="includes-cell label">{activity}:</div>
                  <div className="includes-cell">{description}</div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Please Note Section */}
        <div className="package-details-section">
          <div className="ribbon-header">
            <span>Please Note</span>
          </div>

          <div className="notes-container">
            <div className="notes-column">
              <ul className="notes-list dos-list">
                <li>Children aged 0-5 years can join free of cost.</li>
                <li>
                  Kid's tickets are applicable for children aged 6-11 years.
                </li>
                <li>
                  Adult tickets apply to individuals aged 12 years and above.
                </li>
                <li>
                  Nylon swimming attire is mandatory for using the swimming
                  pool.
                </li>
                <li>
                  Additional activity points can be purchased at the premises.
                </li>
                <li>Outside liquor is not allowed.</li>
                <li>Liquor consumption is permitted only in the bar area</li>
                <li>Pets are not allowed within the resort premises.</li>
              </ul>
            </div>
          </div>

          <div className="read-less-button" onClick={onClose}>
            Read Less
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              style={{ marginLeft: "8px", transform: "rotate(180deg)" }}
            >
              <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadMore;
