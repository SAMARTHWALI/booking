import React, { useState,useEffect,useRef } from 'react';
import '../Styles/BillingInfo.css';
import { FaArrowLeft } from 'react-icons/fa';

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

const BillingInfoForm = ({onBackClick,setBillingInfoData,setBillingInfoToVerify,setSummary}) => {

  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const [BillingInfoFormData, setBillingInfoFormData] = useState({
    BillingInfoName: '',
    BillingInfoEmail: '',
    BillingInfoPhone: '',
    BillingInfoAltPhone: '',
    BillingInfoAgree: false,
  });

  const handleBillingInfoChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBillingInfoFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  useEffect(() => {
    setBillingInfoData((prev) => ({
      ...prev,
      name: BillingInfoFormData.BillingInfoName,
      email: BillingInfoFormData.BillingInfoEmail,
      phone: BillingInfoFormData.BillingInfoPhone,
      altph: BillingInfoFormData.BillingInfoAltPhone,
    }));
  }, [BillingInfoFormData, setBillingInfoData]);

  useEffect(() => {
  setBillingInfoToVerify({
    name: BillingInfoFormData.BillingInfoName,
    email: BillingInfoFormData.BillingInfoEmail,
    phone: BillingInfoFormData.BillingInfoPhone,
    altPhone: BillingInfoFormData.BillingInfoAltPhone,
    agreedToTerms: BillingInfoFormData.BillingInfoAgree,
  });
}, [BillingInfoFormData, setBillingInfoToVerify]);

  return (
    <div className="billing-info-container">
      <div className='billing-info-container-placer'>

      <div className='billing-info-title-placer'>
        <h2 className="billing-info-title">Billing Information</h2>
        <span className='billing-info-title-back' 
        onClick={() => {onBackClick()}}
        >
          <FaArrowLeft />&nbsp; Back
        </span>
      </div>

      <form className="billing-info-form">
        <input
          type="text"
          name="BillingInfoName"
          value={BillingInfoFormData.BillingInfoName}
          onChange={handleBillingInfoChange}
          placeholder="Your Name"
          className="billing-info-input"
        />

        <input
          type="email"
          name="BillingInfoEmail"
          value={BillingInfoFormData.BillingInfoEmail}
          onChange={handleBillingInfoChange}
          placeholder="Email"
          className="billing-info-input"
        />

        <input
          type="tel"
          name="BillingInfoPhone"
          value={BillingInfoFormData.BillingInfoPhone}
          onChange={handleBillingInfoChange}
          placeholder="Phone No."
          className="billing-info-input"
        />

        <input
          type="tel"
          name="BillingInfoAltPhone"
          value={BillingInfoFormData.BillingInfoAltPhone}
          onChange={handleBillingInfoChange}
          placeholder="Alternative Phone No."
          className="billing-info-input"
        />

      </form>
        <label className="billing-info-checkbox-label">
          <input
            type="checkbox"
            name="BillingInfoAgree"
            checked={BillingInfoFormData.BillingInfoAgree}
            onChange={handleBillingInfoChange}
            className="billing-info-checkbox"
          />
          <span className='billing-info-desc'>
            By clicking this, I agree to{' '}
            <span className="billing-info-link"
            onClick={() => setIsTermsOpen(true)}
            style={{ cursor: 'pointer' }}
            >Terms & Conditions</span>.
          </span>
        </label>
        </div>

        <TermsAndConditionPopup 
          isOpen={isTermsOpen} 
          onClose={() => setIsTermsOpen(false)} 
          content="terms"
        />
    </div>
  );
};

export default BillingInfoForm;