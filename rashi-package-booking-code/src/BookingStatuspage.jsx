import React, { useEffect, useState } from "react";
import "./BookingStatuspage.css";
import topleft from './Assets/BookingFinalPage/topleft.png';
import bottomright from './Assets/BookingFinalPage/bottomright.png';
import BookingstatusLoader from "./Components/BookingstatusLoader";
import { BookingConformationpage } from "./Components/BookingConformationpage";
import { BookingFailurepage } from "./Components/BookingFailurepage";
import { useSearchParams } from "react-router-dom";
import BookingMailGenerator from "./Components/BookingMailGenerator";

const BookingStatuspage = () => {
  const [loader, setLoader] = useState(true);
  const [bookingData, setBookingData] = useState(null);
  const [searchParams] = useSearchParams();
  const [shouldSendMail, setShouldSendMail] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoader(false);
    }, 3000);

    const rawData = searchParams.get("data");

    if (rawData) {
      try {
        const parsed = JSON.parse(decodeURIComponent(rawData.trim()));
        setBookingData(parsed);

        // ✅ Prevent double-sending email using localStorage
        const sentKey = `mail_sent_${parsed["booking-id"]}`;
        const mailAlreadySent = localStorage.getItem(sentKey);

        // console.log("Mail already sent status for booking ID:", parsed["booking-id"], "is", mailAlreadySent);
        
        // setShouldSendMail(true);

        if (
          parsed?.status?.toLowerCase() === "success" &&
          !mailAlreadySent
        ) {
          // console.log("Entering here with ",sentKey, parsed["booking-id"]);
          setShouldSendMail(true); // trigger email generation
          localStorage.setItem(sentKey, "true");
        }

      } catch (error) {
        console.error("Failed to parse booking data from URL:", error);
        setBookingData({ status: "Failure" });
      }
    } else {
      setBookingData({ status: "Failure" });
    }

    return () => clearTimeout(timer);
  }, [searchParams]);

  useEffect(() => {
    if (bookingData && bookingData.status?.toLowerCase() === "success") {
      const resortId = bookingData["booking-resort"];
      const amount = bookingData["booking-cost"];
      const bookingId = bookingData["booking-id"];

      // Prevent duplicate tracking using localStorage
      const trackingKey = `ads_conversion_sent_${bookingId}`;
      if (!localStorage.getItem(trackingKey)) {
        if (window.gtag) {
          if (resortId == 1) { // Guhantara
            window.gtag('event', 'conversion', {
              'send_to': 'AW-661365172/Yi1jCP_Jn-QaELTDrrsC',
              'value': amount,
              'currency': 'INR',
              'transaction_id': bookingId
            });
            console.log("Ads Conversion Triggered: Guhantara", { amount, bookingId });
          } else if (resortId == 2) { // Shilhaandara
            window.gtag('event', 'conversion', {
              'send_to': 'AW-694875190/dJPOCOuz9pQaELboq8sC',
              'value': amount,
              'currency': 'INR',
              'transaction_id': bookingId
            });
            console.log("Ads Conversion Triggered: Shilhaandara", { amount, bookingId });
          }
        }
        localStorage.setItem(trackingKey, "true");
      }
    }
  }, [bookingData]);

  const [confirmationName,setConfirmationName] = useState("");
  const [confirmationAdults,setConfirmationAdults] = useState(0);
  const [confirmationKids,setConfirmationKids] = useState(0);
  const [confirmationResort,setConfirmationResort] = useState("");
  const [confirmationDate,setConfirmationDate] = useState("");
  const [confirmationPrice,setConfirmationPrice] = useState(0);

  const renderContent = () => {
    if (loader || !bookingData) return <BookingstatusLoader />;

    const isSuccess = bookingData?.status?.toLowerCase() === "success";

    // console.log("Booking Data:", bookingData);
    // console.log("Is Success:", isSuccess);
    // console.log("Should Send Mail:", shouldSendMail);

    if (isSuccess) {
      return (
        <>
          {shouldSendMail && (
            // console.log("entering here with ", bookingData["booking-id"]),
            <BookingMailGenerator 
            booking_id={bookingData["booking-id"]?.replace(/^P/, "")} 
            setConfirmationName={setConfirmationName}
            setConfirmationAdults={setConfirmationAdults}
            setConfirmationKids={setConfirmationKids} 
            setConfirmationResort={setConfirmationResort}
            setConfirmationDate={setConfirmationDate}
            setConfirmationPrice={setConfirmationPrice}
            />
          )}
          <BookingConformationpage
            name={confirmationName}
            adults={confirmationAdults}
            kids={confirmationKids}
            resort={confirmationResort}
            date={confirmationDate}
            price={confirmationPrice}
            booking_id={bookingData["booking-id"]}
          />
        </>
      );
    } else {
      return (
        <BookingFailurepage
          title={bookingData["title"]}
          description={bookingData["description"]}
        />
      );
    }
  };

  return (
    <div className="BookingStatus-container">
      <img src={topleft} alt="Top Left" className="BookingStatus-image BookingStatus-image-top-left" />
      <img src={bottomright} alt="Bottom Right" className="BookingStatus-image BookingStatus-image-bottom-right" />
      <div className="center-model">{renderContent()}</div>
    </div>
  );
};

export default BookingStatuspage;
