import { useState, useEffect, useRef } from 'react'
import { toast } from 'react-toastify';
import "../Styles/Summary.css"
import adulticon from "../Assets/Summary/Adult.png"
import kidicon from "../Assets/Summary/Kid.png"
import tag from "../Assets/Summary/tag.png"
import arrowleft from "../Assets/Summary/arrow-left.png"
import ticket from "../Assets/Summary/ticket.png"
import closeicon from "../Assets/Summary/closeicon.png"

// Terms & Conditions Popup Component
const TermsAndConditionPopup = ({ isOpen, onClose, content }) => {
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="terms-popup-overlay">
      <div 
        ref={popupRef}
        className="terms-popup-container"
      >
        <button 
          onClick={onClose}
          className="terms-popup-close-button"
        >
          ×
        </button>
        {content === 'terms' ? <TermsContent /> : <TermsContent />}
      </div>
    </div>
  );
};

const TermsContent = () => {
  return (
    <div className="terms-content">
      <h2 className="terms-heading">Terms & Condition</h2>
      
      <h3 className="terms-subheading">Extended Info:</h3>
      <ol className="terms-list">
        <li>Transportation shall be arranged upon request with additional charges.</li>
        <li>M.C. [Master of Ceremonies] will be made available upon request with additional Charges.</li>
        <li>Room guests will enjoy a 15% rebate on services of Agasthya Kuteera - Our Ayurvedic Spa.</li>
        <li>Bonfire for room guests is complementary.</li>
      </ol>

      <h3 className="terms-subheading">Terms and Conditions for use of Facilities at the Resort:</h3>
      <ol className="terms-list" start="5">
        <li>All Guests should mandatorily produce a valid government ID like Aadhar card / Voter ID / Driving license during check-in. Minors are to be mandatorily accompanied by adults. Adult guests assume responsibility for minors checking in with them. Unaccompanied Minors are not allowed inside the property.</li>
        <li>The IDs of all the guests staying are mandatory for Room Guests. The person booking and staying should be above 21 years of age, and an adult should accompany minors at all times in the property.</li>
        <li>For guests using accommodation facilities, check-in time is 12 noon & check-out time is 11 AM. Additional charges will be levied for late check-out and will be subject to availability will be levied.</li>
        <li>All facilities of the resort are to be used only between check-in and check-out timings as per reservations.</li>
        <li>The management reserves the right to evict/ eject any guest or group of guests should we find them engaging in fights under the influence of illegal drugs, or generally disrupting the peace at the Resort. No refund will be provided in such cases.</li>
        <li>All guests who are medically compromised (Persons with a physical and intellectual disability or suffering from epilepsy, hypertension, heart ailments, etc.) and minors need to be supervised by a parent/guardian or caretaker. The management is not responsible for any damages, losses, injuries and accidents caused inside the resort.</li>
        <li>Children aged 12 years and above will be charged at adult rates.</li>
        <li>Guests shall not misbehave or shout at the staff. Any complaints shall be brought to the notice of the Resort manager/ Management.</li>
        <li>Outside food and drinks are not allowed inside the resort premises.</li>
        <li>Any breakages / lost items related to the resort caused by guest occupants during their stay will be charged to their accountability and should be settled in full upon check-out. The amount to be charged is based on the price of the acquisition of such item(s) or the actual quote.</li>
        <li>The Management shall not take any responsibility for the loss or theft of the guest’s personal belongings. Lockers may be used for the safekeeping of valuables. A refundable cash deposit of Rs.200/- is applicable for the use of lockers.</li>
        <li>The Management assumes no responsibility for accidents, injuries, fire, flood, wind, or any act of God that may occur within the Resort. The resort can help in providing medical assistance or, as the case may be, arrange for the guest to be taken to the hospital at the cost of the guest.</li>
        <li>The Management assumes no responsibility for accidents, injuries, fire, flood, wind, or any act of God that may occur within the Resort. The resort can help in providing medical assistance or, as the case may be, arrange for the guest to be taken to the hospital at the cost of the guest.</li>
        <li>For the safety of guests, management reserves the right to delay or stop any activity due to weather conditions or due to any technical issues.</li>
        <li>Please remove all sharp items like belts/ buckles/ watches/ jewellery/ hair pins/ clips/ keychains/ footwear/ electronic gadgets especially while participating in water roller, land, and aqua zorbing, as we are not responsible for any injury/ damage or loss of items during the ride.</li>
        <li>Children aged below 12 years are not allowed to take part in any of the adventure activities apart from aqua zorbing and water roller.</li>
        <li>Maximum weight should be within 75 kgs and minimum weight should be 45 kgs to participate in water roller, land, and aqua zorbing.</li>
        <li>Do not feed fish with any kind of food substance and wash your legs before and after the fish spa.</li>
        <li>Please do not carry any beverages and food near the fish spa area.</li>
        <li>Fish spa is strictly prohibited for bleeding wounds, skin rashes, cuts, broken skin, skin diseases, abrasion, recently waxed or shaved within 48 hours, with nails polished, ill, sick, heart diseases, BP problems, diabetes, phobic, pregnant, psoriasis, eczema, blood-borne virus infection.</li>
        <li>All the Adventure activities are coupon-based. Coupons cannot be reimbursed/ refundable. In case extra Activity coupons are needed, they can be purchased from the Activity coupon counter in the Activity area.</li>
        <li>No exclusivity can be assured to any guests as other guests are availing the same facility at the same time.</li>
        <li>Guests shall use the areas/premises allowed to them for any activity and shall not enter other areas of the resort.</li>
        <li>The Rain Dance starts from 2.45 PM up to 3.45 PM. The initial 30 minutes is only DJ and the next 30 minutes is Rain with DJ, so the total duration is 1 hour only.</li>
        <li>The Rain Dance starts from 2.45 PM up to 3.45 PM. The initial 30 minutes is only DJ and the next 30 minutes is Rain with DJ, so the total duration is 1 hour only.</li>
        <li>Emcee facilities are not included in the package and can be availed with extra charges.</li>
        <li>Since the resort is designed considering minimal modification of the natural landscape and nature by keeping it rustic and original we request you to be careful on the uneven areas.</li>
        <li>Since the resort is designed considering minimal modification of the natural landscape and nature by keeping it rustic and original we request you to be careful on the uneven areas.</li>
        <li>On the days with less room occupancy, Buffet lunch/dinner will be replaced with a la carte. Room service orders for food will take a minimum of 45 minutes.</li>
        <li>Restaurant food orders will be taken only up to 9.30 PM.</li>
        <li>Quiet time is from 10 PM to 8 AM the following day. Loud or offensive noises during quiet time i.e. loud music and parties are strictly prohibited inside the resort premises.</li>
        <li>Enter the pool at their own risk. Guests must strictly obey the rules and regulations displayed in the Swimming Pool area. No running, diving, or rough play in the pool area. Guests are advised not to use the pool if they are experiencing any illness, open wounds, or skin conditions. Nylon clothes are mandatory for usage of the Swimming Pool. Day-out guests should carry their towels and wipes. Minors are to be supervised at all times. Management does not assume responsibility for any accidents, injuries, or loss of personal property incurred while using the pool or pool area. </li>
        <li>In case of any Events organized by the guest in the resort premises, the guests should procure an appropriate Event license like PPL, NOVEX etc. For further details contact the sales team for assistance.</li>
        <li>Pets are not allowed inside Resort.</li>
        <li>Outdoors is monitored/recorded by CCTV cameras for security reasons.</li>
        <li>The resort is situated amidst nature and guests may encounter insects, reptiles, animals, etc. Guests are advised to access only areas meant for the use of guests. Guests are advised to take all necessary precautions and Management is not responsible for any bites, rashes, allergic reactions, etc. </li>
        <li>Participation in adventure activities is voluntary and involves inherent risks. All adventure activities are undertaken at your own risk. Guests must use the activity only in the presence of resort staff and shall follow all safety instructions provided by resort staff and use all required safety equipment like Helmets, Harnesses, etc properly. The management is not responsible for any injury, loss, or damage sustained during participation in any activity. The management is also not liable for any compensation for dependents, legal heirs, successors, or any other persons for any loss, damage, disability, injury, or death resulting from participation in the activities. </li>
        <li>If you possess any psychological, physical, or medical limitation, or are not willing to assume risk, or not confident, or do not accept the difficulty of adventure activities, please DO NOT take part in the adventure activities.</li>
        <li>Guests must strictly obey the terms and conditions displayed for each activity.</li>
        <li>Adventure activities are not allowed for persons under the influence of alcohol and/or narcotics.</li>
        <li>Adventure activities are strictly prohibited for persons who are suffering from physical or intellectual disability and for persons suffering from any illness, heart disease/ blood pressure problems/ diabetes/ phobia/ pregnancy, or under medication. Minors are to be accompanied at all times. Parents / Guardians assume responsibility for minors participating in activities. </li>
        <li>Wet clothes are not allowed while participating in any of the adventure activities.</li>
        <li>The first aid kit is available near the Zip-line area, Activity coupon counter, and Ayurvedic Spa.</li>
        <li>The first aid kit is available near the Zip-line area, Activity coupon counter, and Ayurvedic Spa.</li>
        <li>Rs.1500 will be collected towards loss of keys and changing of locks.</li>
        <li>Liquor is served to ages 21 and above only. We may ask for an ID proof if needed.</li>
        <li>Usage of liquor at bar areas only. Bar timings are from 10 AM to 9.30 PM.</li>
        <li>Consuming liquor in the parking area is prohibited.</li>
        <li>Outside liquor is strictly not allowed inside the resort premises.</li>
        <li>Please drink responsibly, do not drink and drive, if we find guest(s) acting irresponsibly drunk within the property we may stop the sale of liquor to that guest(s) and may request them to leave the property.</li>
        <li>The Resort will not permit illegal activity anywhere on the property. Management and staff will assist the police in every possible way (including testifying) to convict anyone performing illegal acts or engaging in illegal activity within the premises.</li>
        <li>Illegal drugs are strictly not allowed inside the resort premises.</li>
        <li>Storing hazardous goods in the room or resort property is strictly prohibited.</li>
        <li>Carrying firearms, blades, or other dangerous equipment or chemicals is strictly prohibited.</li>
        <li>Unauthorized selling of any kind of goods is prohibited inside the resort premises</li>
        <li>We try to keep our environment as clean as possible. Kindly do your part by throwing all trash in the designated trash bins, including cigarette butts. Smoking is allowed only in designated areas.</li>
      </ol>

      <h3 className="terms-subheading">Cancellation Policy:</h3>
      <p className="terms-text">Applicable in case of 100% event cancellation.</p>
      <ol className="terms-list" start="61">
        <li>If the cancellation is done 15 days prior to day out-event date, 100% shall be refunded.</li>
        <li>If the cancellation is done 7 days prior to day out-event date, 25% shall be deducted.</li>
        <li>If the cancellation is done less than 48hours prior to the day out-event date, the advance amount shall not be refunded.</li>
        <li>Internet charges charged per booking is non-refundable.</li>
        <li>The refunds will be deposited to the pertaining account number within 7 working days.</li>
      </ol>
      <p className="terms-text">Internet Charges charged per booking is non refundable.</p>
    </div>
  );
};

const Summary = ({ selectedParameterInDateSection, SummaryData, setSummary, couponCodeData, onPayClick }) => {
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [enteredCoupon, setEnteredCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discountedSummary, setDiscountedSummary] = useState(null);
  const [couponSnapshot, setCouponSnapshot] = useState(null);

  function truncateDecimals(number, digits = 2) {
  const factor = Math.pow(10, digits);
  return Math.floor(number * factor) / factor;
 }

const validateCoupon = () => {
  if (!enteredCoupon.trim()) {
    toast.error("Please enter a coupon code.");
    return;
  }

  if (SummaryData.selected_packages.length === 0) {
    toast.error("Please select at least one package to apply the coupon.");
    return;
  }

  const matchingCoupon = couponCodeData.find(
    (c) => c.couponname.toUpperCase() === enteredCoupon.toUpperCase()
  );

  if (!matchingCoupon) {
    toast.error("Invalid coupon code.");
    return;
  }

  let validPackageIds;
  try {
    validPackageIds = JSON.parse(matchingCoupon.packageid);
    if (!Array.isArray(validPackageIds)) {
      validPackageIds = [];
    }
  } catch (e) {
    validPackageIds = [];
  }

  const applyToAllPackages = validPackageIds.length === 0;

  const eligiblePackages = SummaryData.selected_packages.filter(pkg => {
    const match = applyToAllPackages || validPackageIds.includes(String(pkg.pid));
    // console.log(`Checking package: ${pkg.pid} - ${match ? '✔️ Eligible' : '❌ Not eligible'}`);
    return match;
  });

  if (eligiblePackages.length === 0) {
    toast.error("This coupon is not applicable to any selected package.");
    return;
  }

  const totalOriginalDiscount = eligiblePackages.reduce((acc, pkg) => {
    return acc + calculateDiscount(pkg);
  }, 0);

  let totalCouponDiscount = 0;
  if (matchingCoupon.flat === 1) {
    totalCouponDiscount = eligiblePackages.reduce((acc, pkg) => {
      return acc + (pkg.price_breakdown.total_for_this_package * matchingCoupon.value / 100);
    }, 0);
  } else {
    const perPkgDiscount = matchingCoupon.value / eligiblePackages.length;
    totalCouponDiscount = perPkgDiscount * eligiblePackages.length;
  }

  if (totalCouponDiscount <= totalOriginalDiscount) {
    toast.info("Existing discount is higher than coupon discount.");
    return;
  }

  setCouponSnapshot({
    adultCount: SummaryData.total_adults_selected,
    kidCount: SummaryData.total_kids_selected,
    selectedPackages: SummaryData.selected_packages.map(pkg => ({
      pid: pkg.pid,
      breakfast_selected: pkg.breakfast_selected
    })),
  });

  const updatedPackages = SummaryData.selected_packages.map(pkg => {
    const isEligible = applyToAllPackages || validPackageIds.includes(String(pkg.pid));
    if (isEligible) {
      let discountAmount = 0;
      if (matchingCoupon.flat === 1) {
        discountAmount = pkg.price_breakdown.total_for_this_package * matchingCoupon.value / 100;
      } else {
        discountAmount = matchingCoupon.value / eligiblePackages.length;
      }
      return {
        ...pkg,
        coupon_applied: true,
        coupon_discount: discountAmount
      };
    }
    return { ...pkg, coupon_applied: false, coupon_discount: 0 };
  });
  
  setSummary(prev => ({
    ...prev,
    coupon: matchingCoupon.couponname
  }));

  setDiscountedSummary({ ...SummaryData, selected_packages: updatedPackages });
  setAppliedCoupon(matchingCoupon);
  toast.success("Coupon applied successfully!");
};

const removeCoupon = () => {
  setEnteredCoupon("");
  setSummary(prev => ({
    ...prev,
    coupon: ""
  }));
  setDiscountedSummary(null);
  setAppliedCoupon(null);
  setCouponSnapshot(null);
  toast.info("Coupon removed.");
};

  const calculateDiscount = (packageData) => {

  // console.log(packageData);

  const { discount_type, package_discount, price_breakdown } = packageData;

  if (discount_type === 0) {
  // Flat discount
  return truncateDecimals(package_discount, 2); 
} else if (discount_type === 1) {
  // Percentage discount
  const percentageDiscount = (price_breakdown.total_for_this_package * package_discount) / 100;
  return truncateDecimals(percentageDiscount, 2); 
} else {
  // Invalid or unknown discount type
  return 0;
}
};

  // const calculateDiscount = (packageData) => {
  //   // return parseFloat((packageData.price_breakdown.total_for_this_package - packageData.package_discount).toFixed(2));
  //   const countOfMembers = (packageData.adults_selected || 0) + (packageData.kids_selected || 0);
  //   const discountAmountForThisPackage = countOfMembers * packageData.package_discount;
  //   return parseFloat((discountAmountForThisPackage).toFixed(2));
  // };

  const calculateTax = (selectedPackages) => {
  let totalTax = 0;

  selectedPackages.forEach(pkg => {
    const originalTotal = pkg.price_breakdown.total_for_this_package;

    // If coupon is applied, use its discount directly
    const discountToApply = pkg.coupon_applied
      ? pkg.coupon_discount
      : calculateDiscount(pkg); // fallback to package discount

    const taxableAmount = Math.max(0, originalTotal - discountToApply);
    const tax = (taxableAmount * pkg.package_tax) / 100;
    totalTax += tax;
  });

  return truncateDecimals(totalTax, 2); 
};


  const calculateTotalPrice = () => {
    const data = discountedSummary || SummaryData;

    let subtotal = 0;
    let totalDiscount = 0;

    data.selected_packages.forEach(pkg => {
      const basePrice = pkg.price_breakdown.total_for_this_package;
      // const packageDiscount = calculateDiscount(pkg);
      // const couponDiscount = pkg.coupon_applied ? pkg.coupon_discount : 0;
      // const higherDiscount = Math.max(packageDiscount, couponDiscount);
      const higherDiscount = pkg.coupon_applied ? pkg.coupon_discount : calculateDiscount(pkg);

      subtotal += basePrice - higherDiscount;
      totalDiscount += higherDiscount;
    });

    const gst = calculateTax(data.selected_packages);
    const handlingCharge = subtotal > 0 ? 29.75 : 0;
    // const handlingCharge = 0;
    const grandTotal = subtotal + gst + handlingCharge;

    return {
  subtotal: truncateDecimals(subtotal, 2),
  totalDiscount: truncateDecimals(totalDiscount, 2),
  gst,
  internetHandlingCharge: handlingCharge,
  totalPrice: truncateDecimals(grandTotal, 2)
};
  };

  useEffect(() => {
    if (!appliedCoupon || !couponSnapshot) return;

    const hasAdultCountChanged = SummaryData.total_adults_selected !== couponSnapshot.adultCount;
    const hasKidCountChanged = SummaryData.total_kids_selected !== couponSnapshot.kidCount;

    const currentPackageStates = SummaryData.selected_packages.map(pkg => ({
      pid: pkg.pid,
      breakfast_selected: pkg.breakfast_selected
    }));

    const hasPackagesChanged = currentPackageStates.length !== couponSnapshot.selectedPackages.length ||
      !currentPackageStates.every(currentPkg => {
        const snapshotPkg = couponSnapshot.selectedPackages.find(s => s.pid === currentPkg.pid);
        return snapshotPkg && snapshotPkg.breakfast_selected === currentPkg.breakfast_selected;
      });

    if (hasAdultCountChanged || hasKidCountChanged || hasPackagesChanged) {
      setEnteredCoupon("");
      setDiscountedSummary(null);
      setAppliedCoupon(null);
      setCouponSnapshot(null);
      toast.info("Coupon removed due to changes in selection.");
    }
  }, [selectedParameterInDateSection, SummaryData, appliedCoupon, couponSnapshot]);

  const { totalPrice, totalDiscount, gst } = calculateTotalPrice();

  return (
    <div className="Summary-container">
      <div className="Summary-container-top">
        <div className="Summary-sub-container-1">
          <div className="Summary-sub-container-1-header">Summary</div>
          <div className="Summary-sub-container-1-content-container">
            <div className="Summary-sub-container-1-content-card">
              <div className="Summary-sub-container-1-content-card-title">Date:</div>
              <div className="Summary-sub-container-1-content-card-value">
                {selectedParameterInDateSection.SelectedDateValue}
              </div>
            </div>
            <div className="Summary-sub-container-1-content-card">
              <div className="Summary-sub-container-1-content-card-title">Venue Location:</div>
              <div className="Summary-sub-container-1-content-card-value">
                {selectedParameterInDateSection.selectedResortValue}
              </div>
            </div>
            <div className="Summary-sub-container-1-content-card Summary-sub-container-1-content-card-for-person-count">
              <div className="Summary-sub-container-1-content-card-title">Person Count:</div>
              <div className="Summary-sub-container-1-content-card-person-icons-section">
                <div className="Summary-sub-container-1-content-card-person-icons-card">
                  <img
                    src={adulticon}
                    alt="adults"
                    className="Summary-sub-container-1-content-card-person-icon"
                  />
                  <div className="Summary-sub-container-1-content-card-person-value">
                    {selectedParameterInDateSection.MainAdultCount}
                  </div>
                </div>
                <div className="Summary-sub-container-1-content-card-person-icons-card">
                  <img
                    src={kidicon}
                    alt="kids"
                    className="Summary-sub-container-1-content-card-person-icon"
                  />
                  <div className="Summary-sub-container-1-content-card-person-value">
                    {selectedParameterInDateSection.MainKidsCount}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="Summary-sub-container-2">
          <div className="Summary-sub-container-1-header">Price Details</div>
          <div className="Summary-sub-container-1-content-container">
            <div className="Summary-sub-container-1-content-card">
              <div className="Summary-sub-container-1-content-card-title">Total Price:</div>
              <div className="Summary-sub-container-1-content-card-value">₹ {SummaryData?.total_price || 0}</div>
            </div>
            <div className="Summary-sub-container-1-content-card">
              <div className="Summary-sub-container-1-content-card-title">Discount:</div>
              <div className="Summary-sub-container-1-content-card-value">- ₹ {totalDiscount}</div>
            </div>
            <div className="Summary-sub-container-1-content-card">
              <div className="Summary-sub-container-1-content-card-title">Taxes:</div>
              <div className="Summary-sub-container-1-content-card-value">₹ {gst}</div>
            </div>
            <div className="Summary-sub-container-1-content-card">
              <div className="Summary-sub-container-1-content-card-title">Internet Handling Charges:</div>
              <div className="Summary-sub-container-1-content-card-value">₹ {totalPrice > 0 ? 29.75 : 0}</div>
            </div>
          </div>
        </div>

        <div className="Summary-sub-container-2">
          <div className="Summary-sub-coupon-code-section">
            <img src={ticket} alt="ticket" className="Summary-sub-coupon-code-section-icon" />
            <input 
            type="text" 
            placeholder="Enter your coupon code" 
            className="Summary-sub-coupon-code-section-input" 
            value={enteredCoupon}
            onChange={(e) => setEnteredCoupon(e.target.value)}
            readOnly={appliedCoupon !== null}
            />
            <img
              src={appliedCoupon ?  closeicon : arrowleft}
              alt={appliedCoupon ? "Remove coupon" : "Apply coupon"}
              className="Summary-sub-coupon-code-section-arrow-icon"
              onClick={appliedCoupon ? removeCoupon : validateCoupon}
            />
          </div>
        </div>

        <div className="Summary-sub-container-2">
          <div className="Summary-sub-container-1-header Summary-sub-container-grand-total-header-border-handler">
            <span>Grand Total:</span>
            <div className="Summary-sub-container-grand-total-icon-and-price-holder">
              <img src={tag} alt="tag" className="Summary-sub-grand-total-icon" />
              <span>₹ {totalPrice}</span> {/* Including handling charges */}
            </div>
          </div>
        </div>
      </div>

      <div className="Summary-container-bottom">
        <div className="Summary-container-bottom-counts-container">
          <b>Adults :</b> {selectedParameterInDateSection.MainAdultCount} &nbsp;|&nbsp; <b>Kids :</b> {selectedParameterInDateSection.MainKidsCount}
        </div>
        <div className="Summary-container-bottom-terms-and-condition-section">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
          />&nbsp;
          By clicking this, I agree to <span 
            className="Summary-container-bottom-highlighter"
            onClick={() => setIsTermsOpen(true)}
            style={{ cursor: 'pointer' }}
          >Terms & Conditions</span>.
        </div>

        <div className="Summary-container-bottom-terms-and-condition-button-holder">
<button 
  className="Summary-container-bottom-terms-and-condition-button"
  onClick={() => {
    const {
      max_allowed_adults,
      max_allowed_kids,
      total_adults_selected,
      total_kids_selected,
    } = SummaryData;

    if (totalPrice === 0) {
      toast.error("Please select at least one package before proceeding.");
      return;
    }

    if (!isChecked) {
      toast.error("Please agree to the Terms & Conditions before proceeding.");
      return;
    }

    if (
      total_adults_selected !== max_allowed_adults ||
      total_kids_selected !== max_allowed_kids
    ) {
      toast.error("Selected Adults/Kids count must match the pre-selected values.");
      return;
    }

    const finalAmount = totalPrice;
    toast.success("All good! Proceeding to payment.");
    onPayClick(finalAmount); // send amount to Holder and toggle view
  }}
>
  Pay ₹ {totalPrice}
</button>
        </div>
      </div>

      {/* Popups */}
      <TermsAndConditionPopup 
        isOpen={isTermsOpen} 
        onClose={() => setIsTermsOpen(false)} 
        content="terms"
      />
    </div>
  );
};

export default Summary;