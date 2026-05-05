import { useEffect, useState } from 'react'
import DateComponent from './Components/DateComponent'
import "./Holder.css"

import PackageDescription from './Components/PackageDescription'
import Summary from './Components/Summary'
import Packages from './Components/Packages'
import CouponCode from './Components/CouponCode'
import PackagesSummary from './Components/PackagesSummary'

import BillingInfoForm from "./Components/BillingInfo"
import CancellationPolicy from "./Components/CancellationPolicy"
import PaySummary from './Components/PaySummaryBox'

const Holder = ({campaignId}) => {
  const [selectedCategoryToDisplayPackage, setSelectedCategoryToDisplayPackage] = useState("");
  const [selectedResortValue,setSelectedResortValue] = useState("");
  const [SelectedDateValue,setSelectedDateValue] = useState("");
  const [MainAdultCount,setMainAdultCount] = useState(0);
  const [MainKidsCount,setMainKidsCount] = useState(0);
  const [couponCodeData, setCouponCodeData] = useState({});
  const [packageDataForDescription,setPackageDataForDescription] = useState({});
  const [summary, setSummary] = useState({
  selectedResort:"",
  campId:campaignId,
  date:"",
  coupon:"",
  selected_packages: [],
  total_price: 0,
  total_adults_selected: 0,
  total_kids_selected: 0,
  max_allowed_adults: 0,
  max_allowed_kids: 0
});

const [currentStep, setCurrentStep] = useState('booking');
const [finalPrice, setFinalPrice] = useState(0); 

const selectedParameterInDateSection = {
MainAdultCount,
MainKidsCount,
SelectedDateValue,
selectedResortValue
};

const [billingInfoData, setBillingInfoData] = useState({
  bid: "",
  bti: "",
  name: "",
  campId: campaignId,
  phone: "",
  altph: "",
  email: "",
  'resort-id': "",
  date: "",
  checkout_date: "",
  grandTotal: "",
  coupon: "",
  packages_id: [] 
});

// useEffect(() => {
// console.log(billingInfoData);
// },[billingInfoData]);

const [billingInfoToVerify, setBillingInfoToVerify] = useState({
  name: '',
  email: '',
  phone: '',
  altPhone: '',
  agreedToTerms: false,
});

// useEffect(() => {
//   if (selectedResortValue) {
//     setSummary({
//       selectedResort: selectedResortValue,
//       campId: campaignId,
//       date: "",
//       coupon: "",
//       selected_packages: [],
//       total_price: 0,
//       total_adults_selected: 0,
//       total_kids_selected: 0,
//       max_allowed_adults: 0,
//       max_allowed_kids: 0
//     });

//     // Optional: also reset MainAdultCount / MainKidsCount
//     setMainAdultCount(0);
//     setMainKidsCount(0);
//   }
// }, [campaignId, selectedResortValue]);

const [popupDataByCategory, setPopupDataByCategory] = useState({});

useEffect(() => {
  const data = { call: 1703 }; // ✅ Correct key

  const xhr = new XMLHttpRequest();
  xhr.open("POST", "https://rashiecotourism.com/bookings/ajax.php", true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      try {
        const responseArray = JSON.parse(xhr.responseText);
        const mappedPopupData = {};

        responseArray.forEach((item) => {
          if (item.display_popup && item.popup_msg) {
            try {
              const parsedMsg = JSON.parse(item.popup_msg);
              mappedPopupData[item.package_category] = parsedMsg;
            } catch (err) {
              console.warn("❌ Could not parse popup_msg for", item.package_category, err);
            }
          }
        });

        setPopupDataByCategory(mappedPopupData);
        // console.log("✅ Popup data mapped by category:", mappedPopupData);

      } catch (err) {
        console.error("❌ Failed to parse JSON response:", err);
      }
    } else {
      console.error("❌ Request failed with status:", xhr.status);
    }
  };

  xhr.onerror = function () {
    console.error("❌ Network error occurred.");
  };

  xhr.send(JSON.stringify(data));
}, []);

  return (
    <div className='Holder-container'>
      <div className='Holder-subcontainer-1'>
        <DateComponent
        setMainAdultCount={setMainAdultCount}
        setMainKidsCount={setMainKidsCount}
        setSelectedDateValue={setSelectedDateValue}
        setSelectedResortValue={setSelectedResortValue}
        max_allowed_adults={summary.max_allowed_adults}
        max_allowed_kids={summary.max_allowed_kids}
        summary={summary}
        setSummary={setSummary}
        currentStep={currentStep}
        setBillingInfoData={setBillingInfoData}
        />
      </div>
      <div className='Holder-subcontainer-2'>
        {/* <div className='Holder-subcontainer-2'> */}
  {currentStep === 'booking' ? (
    <>
      <div className='Holder-sub-of-subcontainer-1'>
        <PackageDescription
          packageDataForDescription={packageDataForDescription}
          setSelectedCategoryToDisplayPackage={setSelectedCategoryToDisplayPackage}
          campaignId={campaignId}
          popupDataByCategory={popupDataByCategory}
        />
        <Packages
          selectedCategoryToDisplayPackage={selectedCategoryToDisplayPackage}
          selectedParameterInDateSection={selectedParameterInDateSection}
          summary={summary}
          setSummary={setSummary}
          setPackageDataForDescription={setPackageDataForDescription}
          setMainAdultCount={setMainAdultCount} 
          setMainKidsCount={setMainKidsCount}
          campaignId={campaignId}
        />
      </div>
      <div className='Holder-sub-of-subcontainer-2'>
        <PackagesSummary SummaryData={summary} />
        <CouponCode setCouponCodeData={setCouponCodeData} selectedResortValue={selectedResortValue}/>
        <Summary
          selectedParameterInDateSection={selectedParameterInDateSection}
          SummaryData={summary}
          setSummary={setSummary}
          couponCodeData={couponCodeData}
          onPayClick={(price) => {
            setFinalPrice(price);
            setCurrentStep('payment');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    </>
  ) : (
    <>
      <div className='Holder-sub-of-subcontainer-1'>
        <BillingInfoForm 
        onBackClick={() => {
          setMainAdultCount(0); // Reset count
          setMainKidsCount(0);  // Reset count
          // console.log("Summary Data", summary);
          window.location.reload();
          setCurrentStep('booking');
          window.scrollTo({ top: 0, behavior: 'smooth' });
       }}
        setBillingInfoData={setBillingInfoData}
        setBillingInfoToVerify={setBillingInfoToVerify}
        setSummary={setSummary}
        />
        <CancellationPolicy />
      </div>
      <div className='Holder-sub-of-subcontainer-2'>
        <PaySummary
          summary={summary}
          finalPrice={finalPrice}
          billingInfoData={billingInfoData}
          setBillingInfoData={setBillingInfoData}
          billingInfoToVerify={billingInfoToVerify}
        />
      </div>
    </>
  )}
</div>
      </div>
    // </div>
  )
}

export default Holder
