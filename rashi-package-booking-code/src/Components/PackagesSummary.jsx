import React from 'react';
import summaryIcon from "../Assets/PackageSummary/summary.png";
import "../Styles/PackagesSummary.css";

const PackagesSummary = ({ SummaryData }) => {

  const campaignId = parseInt(sessionStorage.getItem("campaignId")); // Ensure it's a number

  const specialPackages = [];
  const groupedPackages = {};

  // Separate packages into "Special" and category groups
  SummaryData.selected_packages.forEach(pkg => {
    if (pkg.pid === campaignId) {
      specialPackages.push(pkg);
    } else {
      const category = pkg.package_category.trim();
      if (!groupedPackages[category]) groupedPackages[category] = [];
      groupedPackages[category].push(pkg);
    }
  });

  const renderPackage = (pkg) => {
    const showBreakfast = pkg.breakfast_details && pkg.breakfast_selected;

    return (
      <div key={pkg.pid} className="Summary-container-bottom-pacakge-summary-for-each-package">
        <div style={{ marginLeft: "10px", fontWeight: 500, marginTop: "4px" }}>
          {pkg.package_name}
          {showBreakfast && <span> (with breakfast)</span>}
        </div>
        <div style={{ marginLeft: "20px", fontSize: "14px", color: "#444" }}>
          - Adults x {Number(pkg.adults_selected)}
          {pkg.kids_selected > 0 && <>, Kids x {Number(pkg.kids_selected)}</>}
        </div>
      </div>
    );
  };

  return (
    <div className="PackageSummary-container">
      <div className="CouponCode-header-section">
        <div className="CouponCode-header-sub-1">
          <img src={summaryIcon} alt="summaryIcon" className="PackageSummary-icon" />
          Package Summary
        </div>
      </div>

      <div className="Summary-container-bottom-packages-summary-holder">
        {/* Special Category First */}
        {specialPackages.length > 0 && (
          <div className="Summary-container-category-section">
            <div className="Summary-container-bottom-package-summary-title" style={{ fontWeight: 600, marginTop: "10px" }}>
              1. Special:
            </div>
            {specialPackages.map(renderPackage)}
          </div>
        )}

        {/* Other Categories */}
        {Object.entries(groupedPackages).map(([category, packages], index) => (
          <div key={category} className="Summary-container-category-section">
            <div className="Summary-container-bottom-package-summary-title" style={{ fontWeight: 600, marginTop: "10px" }}>
              {specialPackages.length > 0 ? index + 2 : index + 1}. {category}:
            </div>
            {packages.map(renderPackage)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PackagesSummary;
