import { useState } from 'react';
import './App.css';
import Holder from './Holder';
import { InitialPage } from './InitialPage';
import BookingStatuspage from './BookingStatuspage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NotFoundPage from './Components/404';
import { Navigate } from "react-router-dom";

function App() {
  const [InitialPageDate, setInitialPageDate] = useState('');
  const [InitialPageResort, setInitialPageResort] = useState('');
  const [campaignId,setCampaignId] = useState('');

  return (
    <Router basename="/bookings">
      <div>
        <ToastContainer position="top-right" autoClose={4000} />
        <ToastContainer
  containerId="colored"
  theme="colored"
  position="top-center"
  autoClose={5000}
/>
        <Routes>
          {/* Route for initial page */}
          <Route
            path="/"
            element={
              <InitialPage
                setInitialPageDate={setInitialPageDate}
                setInitialPageResort={setInitialPageResort}
                setCampaignId={setCampaignId}
              />
            }
          />

          {/* Route for booking page with Holder component */}
          <Route
            path="/booking"
            element={<Holder initialPageDate={InitialPageDate} initialPageResort={InitialPageResort} campaignId={campaignId}/>}
          />

          {/* Route for booking page with Holder component */}
          <Route
            path="/confirmation"
            element={<BookingStatuspage/>}
          />

          <Route
            path="/404"
            element={<NotFoundPage/>}
          />

          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
