import '../Styles/PaySummaryBox.css';
import { toast } from 'react-toastify';
import line from '../Assets/InitialPage/Line.png'
import info from '../Assets/InitialPage/info.png'
import { useNavigate } from 'react-router-dom';

const PaySummary = ({ summary , finalPrice , billingInfoData, billingInfoToVerify }) => {

  const navigate = useNavigate();

  // useEffect(() => {
  //   console.log("Billing Info Data Changed:", billingInfoData);
  // }, [billingInfoData]);

  const validateBillingInfo = () => {
  const { name, email, phone, altPhone, agreedToTerms } = billingInfoToVerify;

  // Check for empty fields
  if (!name.trim() || !email.trim() || !phone.trim()) {
    toast.error("All fields except alternate phone number are required");
    return false;
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    toast.error("Please enter a valid email address.");
    return false;
  }

  // Phone number validation
  const phoneRegex = /^\d{10}$/;
  // Phone number validation (required)
if (!phoneRegex.test(phone)) {
  toast.error("Phone number must be exactly 10 digits.");
  return false;
}

// Alternate phone number validation (optional)
if (altPhone && !phoneRegex.test(altPhone)) {
  toast.error("Alternate phone number must be exactly 10 digits (if provided).");
  return false;
}

  // Check if phone and alternate phone are the same
  // if (phone === altPhone) {
  //   toast.error("Phone number and alternate number cannot be the same.");
  //   return false;
  // }

  // Terms agreement check
  if (!agreedToTerms) {
    toast.error("You must agree to the Terms & Conditions.");
    return false;
  }

  // All checks passed
  return true;
};

  const handleCheckout = () => {
  if (!validateBillingInfo()) {
    return;
  }
    
  const updatedBillingInfoData = { ...billingInfoData };
  const now = new Date();

  const formatBTI = now.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).replace(",", "");

  const formatDate = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const updatedData = {
    ...updatedBillingInfoData,
    grandTotal: finalPrice,
    campId: summary.campId,
    coupon: summary.coupon,
    packages_id: JSON.stringify(summary.selected_packages.map(pkg => pkg.pid)), 
    date: updatedBillingInfoData.date || formatDate,
    checkout_date: formatDate,
    'resort-id': updatedBillingInfoData['resort-id'],
    bti: formatBTI,
    bid: Math.floor(now.getTime() / 1000)
  };

  summary.selected_packages.forEach(pkg => {
    const pid = pkg.pid;
    updatedData[`adults_bf_${pid}`] = 0;
    updatedData[`adults_wbf_${pid}`] = 0;
    updatedData[`kids_bf_${pid}`] = 0;
    updatedData[`kids_wbf_${pid}`] = 0;

    if (pkg.breakfast_selected) {
      updatedData[`adults_bf_${pid}`] = pkg.adults_selected;
      updatedData[`kids_bf_${pid}`] = pkg.kids_selected;
    } else {
      updatedData[`adults_wbf_${pid}`] = pkg.adults_selected;
      updatedData[`kids_wbf_${pid}`] = pkg.kids_selected;
    }
  });

const form = document.createElement("form");
form.method = "POST";
form.action = "https://rashiecotourism.com/bookings/booking-process.php";

// console.log("Data to send:", updatedData);

Object.entries(updatedData).forEach(([key, value]) => {
  const input = document.createElement("input");
  input.type = "hidden";
  input.name = key;
  input.value = value;
  form.appendChild(input);
});

document.body.appendChild(form);
form.submit();
};

  return (
    <div className="PaySummary-container">

        <div className='PaySummary-Counters-box'>
            <div className='PaySummary-Counters-box-circle-1'>1</div>
            <img src={line} className='PaySummary-box-line' alt='Paysummaryline'></img>
            <div className='PaySummary-Counters-box-circle'>2</div>
            <img src={line} className='PaySummary-box-line' alt='Paysummaryline'></img>
            <div className='PaySummary-Counters-box-circle'>3</div>
        </div>

      <div className="PaySummary-card">
        <h2 className="PaySummary-title">Total Pay</h2>
        <p className="PaySummary-amount">₹ {finalPrice}</p>
        <p className="PaySummary-description">
          Your booking will be confirmed via email once the payment is successful.
        </p>
        <div className="PaySummary-note">
          <img src={info} className="PaySummary-note-icon" alt='Paysummaryicon'></img>
          <p className="PaySummary-note-text">
            In case the payment is deducted but the booking is not confirmed, the amount will be refunded within 5–7 business days.
          </p>
        </div>
      </div>
        <div className="PaySummary-buttons">
          <button className="PaySummary-cancel" onClick={() => navigate("/")}>Cancel</button>
          <button className="PaySummary-checkout" onClick={handleCheckout}>
            Checkout <span className="PaySummary-arrow">→</span>
          </button>
        </div>
    </div>
  );
};

export default PaySummary;
