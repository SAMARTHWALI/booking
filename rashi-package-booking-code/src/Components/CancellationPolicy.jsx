import React from 'react';
import '../Styles/CancellationPolicy.css';
import icon from '../Assets/InitialPage/cancellationpolicy.png'

const CancellationPolicy = () => {
  return (
    <div className="cancellation-container">
      <img src={icon} className="cancellation-icon" alt="cancellation-icon">
      </img>
      <div className="cancellation-content">
        <h2 className="cancellation-title">Cancellation Policy</h2>
        <p className="cancellation-text">
          We understand that plans can change unexpectedly. 
          That's why we've crafted our cancellation policy to provide you with flexibility and peace of mind. 
        </p>
        <p className="cancellation-text"><b>The following are the cancellation terms:</b></p>
        <ol className="cancellation-text" start="1" style={{ paddingLeft: '2%' }}>
          <li>If the cancellation is done 15 days prior to day out-event date, 100% shall be refunded.</li>
          <li>If the cancellation is done 7 days prior to day out-event date, 25% shall be deducted.</li>
          <li>If the cancellation is done less than 48hours prior to the day out-event date, the advance amount shall not be refunded.</li>
          <li>Internet charges charged per booking is non-refundable.</li>
          <li>The refunds will be deposited to the pertaining account number within 7 working days.</li>
      </ol>
      </div>
    </div>
  );
};

export default CancellationPolicy;
