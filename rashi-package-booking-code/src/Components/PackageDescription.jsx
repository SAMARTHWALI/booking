import { useEffect, useState, useMemo } from "react";
import "../Styles/PackageDescription.css";
import arrow from "../Assets/PackageDescription/Arrow.png";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PackageDescription = ({
  packageDataForDescription,
  setSelectedCategoryToDisplayPackage,
  campaignId,
  popupDataByCategory,
}) => {
  const [packageCategories, setPackageCategories] = useState([]);
  const [categoryPoints, setCategoryPoints] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);

  // fallback dummy points
  const dummyPoints = useMemo(
    () => ({
      "Supply of Food": [
        "Designed for food lovers seeking variety and comfort",
        "Includes limited activities with focus on food",
      ],
      Carnival: [
        "Balanced offer with snacks, meals, and some activities",
        "This package includes 8 or 12 activity points",
      ],
      Extravagant: [
        "Premium deal packed with high-energy activities",
        "This package includes 20 activity points",
      ],
      Special: [
        "Limited-time seasonal offer with exclusive advantages",
        "Highlighted bundle with exclusive time-limited perks",
      ],
      Events: [
        "Limited edition package tied to festive occasions",
        "Includes meals and event-specific features",
      ],
      "Foodie Buddy": [
        "Perfect for guests who love great food with a relaxing vibe",
        "Includes welcome drink, lunch, high tea & basic activities",
      ],
    }),
    []
  );

  const categoryOrder = useMemo(
    () => [
      "Special",
      "Foodie Buddy",
      "Supply of Food",
      "Carnival",
      "Extravagant",
      "Events",
    ],
    []
  );

  // 🔹 Fetch API data
  useEffect(() => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://rashiecotourism.com/bookings/ajax.php", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          try {
            const response = JSON.parse(xhr.responseText);
            // console.log("Response",response);
            // transform API response into dummyPoints-like structure
            const formattedData = response.reduce((acc, item) => {
              try {
                const descObj = JSON.parse(item.description);
                acc[item.package_category] = [
                  descObj.point1 || "",
                  descObj.point2 || "",
                ];
              } catch (e) {
                acc[item.package_category] = [];
              }
              return acc;
            }, {});

            setCategoryPoints((prev) => ({ ...dummyPoints, ...formattedData }));
          } catch (err) {
            console.error("❌ Error parsing response:", err);
            setCategoryPoints(dummyPoints); // fallback
          }
        } else {
          console.error("❌ Request failed with status:", xhr.status);
          setCategoryPoints(dummyPoints); // fallback
        }
      }
    };

    xhr.send(JSON.stringify({ call: "2025" }));
  }, [dummyPoints]);

  // 🔹 Handle categories
  useEffect(() => {
    if (
      !Array.isArray(packageDataForDescription) ||
      packageDataForDescription.length === 0
    ) {
      return;
    }

    const categories = [
      ...new Set(packageDataForDescription.map((item) => item.package_category)),
    ];

    let sortedCategories = categoryOrder.filter((cat) =>
  categories.includes(cat)
);

// Add remaining categories that are not in categoryOrder
const extraCategories = categories.filter(
  (cat) => !categoryOrder.includes(cat)
);

sortedCategories = [...sortedCategories, ...extraCategories];

    const campaignPidRaw = sessionStorage.getItem("packageCampaignId");
    const campaignPid = JSON.parse(campaignPidRaw || "[]");

    if (campaignPid.length > 0 && !sortedCategories.includes("Special")) {
      sortedCategories = ["Special", ...sortedCategories];
    }

    setPackageCategories(sortedCategories);

    if (sortedCategories.length > 0) {
      setSelectedCategory(sortedCategories[0]);
      setSelectedCategoryToDisplayPackage(sortedCategories[0]);
    }
  }, [categoryOrder, packageDataForDescription, setSelectedCategoryToDisplayPackage]);

  // 🔹 Button click handler
  const handleButtonClick = (category) => {
    if (selectedCategory !== category) {
      setSelectedCategory(category);
      setSelectedCategoryToDisplayPackage(category);

      if (popupDataByCategory && popupDataByCategory[category]) {
        const { title, message, couponCode } = popupDataByCategory[category];
        toast.info(
          <div>
            <strong>{title}</strong>
            <div>{message}</div>
            <strong>{couponCode}</strong>
          </div>,
          {
            toastId: `popup-${category}`,
            containerId: "colored",
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          }
        );
      }
    }
  };

  return (
    <div className="PackageDescription-container">
      <div className="PackageDescription-package-buttons-holder">
        {packageCategories.map((category, index) => (
          <button
            key={category}
            className={`PackageDescription-package-button ${
              index === 0 ? "first" : ""
            } ${index === packageCategories.length - 1 ? "last" : ""} ${
              selectedCategory === category ? "selected" : ""
            } ${["Special", "Events"].includes(category) ? "highlighted" : ""}`}
            onClick={() => handleButtonClick(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="PackageDescription-content-container">
        {selectedCategory && (
          <div className="PackageDescription-content-description">
            {categoryPoints[selectedCategory]?.length > 0 ? (
              categoryPoints[selectedCategory].map((point, idx) => (
                <div
                  key={idx}
                  className="PackageDescription-content-point-holder"
                >
                  <img
                    src={arrow}
                    alt="arrow"
                    className="PackageDescription-pointer-image"
                  />
                  {point}
                </div>
              ))
            ) : (
              <p className="PackageDescription-content-point-holder">
                No description available for this category.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PackageDescription;
