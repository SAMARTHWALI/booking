import React, { useEffect, useState } from "react";
import ReactDOMServer from "react-dom/server";
import BookingMailer from "./BookingMailer";

const BookingMailGenerator = ({booking_id,setConfirmationName,setConfirmationAdults,setConfirmationKids,setConfirmationResort,setConfirmationDate,setConfirmationPrice}) => {
  const [bookingData, setBookingData] = useState(null);
  const [packageNames, setPackageNames] = useState({});
  const [error, setError] = useState(null);
  const [htmlPreview, setHtmlPreview] = useState("");

  useEffect(() => {
    const fetchBookingAndPackages = async () => {
      try {
        // 1. Fetch booking data
        const bookingPayload = {
          call: 1302,
          order_id: booking_id,
        };

        // // console.log("Booking API payload:", bookingPayload);

        const bookingRes = await fetch("https://rashiecotourism.com/bookings/ajax.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(bookingPayload),
        });

        // // console.log("Booking Response status:", bookingRes);

        if (!bookingRes.ok) {
          const text = await bookingRes.text();
          console.error("Booking API error response:", text);
          throw new Error(`Booking API HTTP error! status: ${bookingRes.status}`);
        }

        const bookingResponse = await bookingRes.json();
        // // console.log("Booking API response:", bookingResponse);
        setBookingData(bookingResponse);

      setConfirmationName(bookingResponse.booking_name || "");
      setConfirmationAdults(bookingResponse.adults_headcount || 0);
      setConfirmationKids(bookingResponse.kids_headcount || 0);
      setConfirmationResort(bookingResponse.resort_name || "");
      setConfirmationDate(new Date(bookingResponse.booking_date * 1000).toLocaleDateString("en-IN"));
      setConfirmationPrice(bookingResponse.booking_amount || 0);

        // 2. Extract package IDs from bookingResponse.package_headcount
        // package_headcount is a JSON string, so parse it
        const packageHeadcount = JSON.parse(bookingResponse.package_headcount || "[]");

        // Get unique package IDs as an array of strings
        const packageIds = [...new Set(packageHeadcount.map(pkg => pkg.package_id))];

        // // console.log("Extracted package IDs:", packageIds);

        // 3. Fetch package names for those IDs
        const packagePayload = {
          call: 6569,
          package_array: packageIds,
        };

        // console.log("Package API payload:", packagePayload);

        const packageRes = await fetch("https://rashiecotourism.com/bookings/ajax.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(packagePayload),
        });

        if (!packageRes.ok) {
          const text = await packageRes.text();
          console.error("Package API error response:", text);
          throw new Error(`Package API HTTP error! status: ${packageRes.status}`);
        }

        const packageResponse = await packageRes.json();
        // console.log("Package names API response:", packageResponse);

        // 4. Create a mapping {package_id: package_name}
        // Assuming the packageResponse is an array like [{id: 28, name: "Carnival"}, ...]
        const packageMap = {};
        packageResponse.forEach(pkg => {
          packageMap[String(pkg.pid)] = pkg.package_name;
        });

        // console.log("Package names mapping:", packageMap);

        setPackageNames(packageMap);

        // 5. Generate HTML string with BookingMailer and pass packageMap as prop
        const htmlString = ReactDOMServer.renderToStaticMarkup(
          <BookingMailer booking={bookingResponse} packageNames={packageMap} />
        );

        const fullHtml = `
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Booking Confirmation</title>
  </head>
  <body>
    ${htmlString}
  </body>
</html>
`;
        // const fullHtml = {htmlString};
        setHtmlPreview(fullHtml);

        const emailPayload = {
          call: 9922,
          mail: bookingResponse.booking_email,
          name: bookingResponse.booking_name,
          subject: "Congratulations on Your Booking!",
          body: fullHtml,
        };

        const emailRes = await fetch("https://rashiecotourism.com/bookings/ajax.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(emailPayload),
        });

        if (!emailRes.ok) {
          const text = await emailRes.text();
          console.error("Email API error response:", text);
          throw new Error(`Email API HTTP error! status: ${emailRes.status}`);
        }

        const emailText = await emailRes.text();
// console.log("Email send raw response:", emailText);

try {
  const emailResponse = JSON.parse(emailText);
  // console.log("Parsed email response:", emailResponse);
} catch (parseErr) {
  console.warn("Email response is not valid JSON:", emailText);
}

      } catch (err) {
        console.error("API call failed:", err);
        setError("Something went wrong. Please try again.");
      }
    };

    fetchBookingAndPackages();
  }, []);

};

export default BookingMailGenerator;

