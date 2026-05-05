const BookingMailer = ({ booking,packageNames = {} }) => {
  if (!booking) return null;

  const {
    bid,
    resort_name,
    booking_name,
    booking_email,
    booking_phone,
    booking_amount,
    booking_date,
    adults_headcount,
    kids_headcount,
    package_headcount,
  } = booking;

  const resortLabel = resort_name === 2 ? "Shilhaandara" : "Guhantara";

  const date = new Date(booking_date * 1000);
  const formattedDate = `${String(date.getDate()).padStart(2, "0")}/${String(
    date.getMonth() + 1
  ).padStart(2, "0")}/${date.getFullYear()}`;

  let packages = [];
  try {
    packages = JSON.parse(package_headcount);
  } catch {}

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "sans-serif",
        color: "#333",
        lineHeight: "1.4",
        padding: "20px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "20px",
          color: "#fcfcfc",
          backgroundColor: "#333",
        }}
      >
        <h1 style={{ fontSize: "24px", margin: "0" }}>
          Congratulations on Your Booking!
        </h1>
        <p
          style={{
            fontSize: "14px",
            marginTop: "10px",
            lineHeight: "1.6",
            color: "#fcfcfc",
          }}
        >
          Hey {booking_name},
          <br />
          Thank you for your booking from{" "}
          <a
            href="https://rashiecotourism.com/bookings"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#ffffff", textDecoration: "none" }}
          >
            https://rashiecotourism.com
          </a>
          .
          <br />
          For your convenience, we have included a copy of your booking below.
        </p>
      </div>

      <section style={{ margin: "20px 0" }}>
        <h2
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            borderBottom: "2px solid #ccc",
            paddingBottom: "5px",
          }}
        >
          Booking Details
        </h2>
        <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Booking ID:</strong> {bid}
          </li>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Resort Name:</strong> {resortLabel}
          </li>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Total Headcount:</strong>{" "}
            {adults_headcount + kids_headcount}
          </li>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Booking Date:</strong> {formattedDate}
          </li>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Booking Amount:</strong> INR : {booking_amount}
          </li>
        </ul>
      </section>

      <section style={{ margin: "20px 0" }}>
        <h2
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            borderBottom: "2px solid #ccc",
            paddingBottom: "5px",
          }}
        >
          Customer Details
        </h2>
        <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Name:</strong> {booking_name}
          </li>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Email:</strong> {booking_email}
          </li>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Phone:</strong> {booking_phone}
          </li>
        </ul>
      </section>

      <section style={{ margin: "20px 0" }}>
  <h2
    style={{
      fontSize: "18px",
      marginBottom: "10px",
      borderBottom: "2px solid #ccc",
      paddingBottom: "5px",
    }}
  >
    Summary
  </h2>
  {packages.map((pkg, idx) => {
    const {
      package_id,
      adults_bf_,
      adults_wbf_,
      kids_bf_,
      kids_wbf_,
    } = pkg;

    const bfText =
      parseInt(adults_bf_, 10) > 0 || parseInt(kids_bf_, 10) > 0
        ? "(with Breakfast)"
        : "";

    const packageName =
      packageNames[package_id] || `Package ${package_id}`;

    return (
      <div
        key={idx}
        style={{
          border: "1px solid #ddd",
          padding: "16px",
          margin: "16px 0",
          borderRadius: "6px",
        }}
      >
        <h3
          style={{
            fontSize: "16px",
            margin: "0 0 8px",
          }}
        >
          {packageName} {bfText}
        </h3>
        <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Adults:</strong>{" "}
            {parseInt(adults_bf_, 10) + parseInt(adults_wbf_, 10)}
          </li>
          <li style={{ margin: "8px 0", fontSize: "14px" }}>
            <strong>Kids:</strong>{" "}
            {parseInt(kids_bf_, 10) + parseInt(kids_wbf_, 10)}
          </li>
        </ul>
      </div>
    );
  })}
</section>
    </div>
  );
};

export default BookingMailer;
