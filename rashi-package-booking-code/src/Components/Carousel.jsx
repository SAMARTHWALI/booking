import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import "../Styles/Carousel.css";

const AUTOPLAY_INTERVAL = 2500;
const RESUME_AFTER = 2500;
const START_RETRY_DELAY = 50;
const MAX_RETRY_ATTEMPTS = 10;

const Carousel = ({ resort }) => {
  const [packages, setPackages] = useState([]);

  const holderRef = useRef(null);
  const itemRefs = useRef([]);                 // can hold DOM nodes or fallback nodes from querySelectorAll
  const autoplayIntervalRef = useRef(null);
  const resumeTimeoutRef = useRef(null);
  const userInteractingRef = useRef(false);
  const retryCountRef = useRef(0);

  const packagesRef = useRef([]);              // avoid stale closures
  const imagesLoadedRef = useRef(0);
  const loadedImagesSet = useRef(new WeakSet());

  const [isHorizontal, setIsHorizontal] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  // ---------- fetch packages ----------
  useEffect(() => {
    const requestData = {
      call: 3167,
      resort: resort === "shilhaandara" ? 2 : 1,
    };

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://rashiecotourism.com/bookings/ajax.php", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const responseJson = JSON.parse(xhr.responseText);
          const filteredPackages = responseJson.filter((pkg) => pkg.carousel_display === 1);
          // console.log("✅ Packages loaded:", filteredPackages.length);
          setPackages(filteredPackages);
        } catch (parseError) {
          console.error("❌ Failed to parse JSON response:", parseError);
        }
      } else {
        console.error("❌ Request failed with status", xhr.status);
      }
    };

    xhr.onerror = function () {
      console.error("❌ Network error occurred.");
    };

    xhr.send(JSON.stringify(requestData));
  }, [resort]);

  // keep packagesRef up-to-date to avoid stale closures
  useEffect(() => {
    packagesRef.current = packages;
  }, [packages]);

  // ---------- media queries ----------
  useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 480px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    setIsHorizontal(!!mqMobile.matches);
    setReduceMotion(!!mqReduce.matches);

    const onMobileChange = (e) => {
      // console.log("📱 Orientation changed:", e.matches ? "horizontal" : "vertical");
      setIsHorizontal(!!e.matches);
    };
    const onReduceChange = (e) => setReduceMotion(!!e.matches);

    mqMobile.addEventListener("change", onMobileChange);
    mqReduce.addEventListener("change", onReduceChange);
    return () => {
      mqMobile.removeEventListener("change", onMobileChange);
      mqReduce.removeEventListener("change", onReduceChange);
    };
  }, []);

  // ---------- helpers ----------
  const clearAutoplay = () => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current);
      autoplayIntervalRef.current = null;
      // console.log("⏹️ Clearing autoplay interval");
    }
  };
  const clearResumeTimeout = () => {
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
      // console.log("⏹️ Clearing resume timeout");
    }
  };

  const populateRefsFromDOM = () => {
    const holder = holderRef.current;
    if (!holder) return [];
    const nodes = Array.from(holder.querySelectorAll(".carousel-link"));
    if (nodes.length > 0) {
      itemRefs.current = nodes;
      // recompute loaded images count
      imagesLoadedRef.current = nodes.reduce((acc, el) => {
        const img = el.querySelector("img");
        if (img && img.complete && !loadedImagesSet.current.has(img)) {
          loadedImagesSet.current.add(img);
          return acc + 1;
        }
        return acc;
      }, 0);
      // console.log("🔁 populateRefsFromDOM -> found nodes:", nodes.length, "imagesLoaded:", imagesLoadedRef.current);
    }
    return nodes;
  };

  const debugItemRefs = () => {
    // if array empty attempt DOM fallback
    if (!itemRefs.current || itemRefs.current.length === 0) {
      populateRefsFromDOM();
    }

    const validRefs = (itemRefs.current || []).filter(Boolean);
    // console.log("🔍 ItemRefs debug:", {
    //   total: (itemRefs.current || []).length,
    //   valid: validRefs.length,
    //   packageCount: packagesRef.current.length,
    // });

    // (itemRefs.current || []).forEach((ref, i) => {
    //   if (ref) console.log(`🔍 Ref[${i}]:`, ref.tagName, ref.className);
    //   else console.log(`🔍 Ref[${i}]: NULL`);
    // });

    return validRefs;
  };

  // ---------- active index & scrolling ----------
  const findActiveIndex = (container, items) => {
    if (!container || items.length === 0) return 0;
    const containerRect = container.getBoundingClientRect();
    let activeIndex = 0;
    let minDelta = Infinity;

    items.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const delta = isHorizontal ? Math.abs(r.left - containerRect.left) : Math.abs(r.top - containerRect.top);
      if (delta < minDelta) {
        minDelta = delta;
        activeIndex = i;
      }
    });

    return activeIndex;
  };

  const scrollToPosition = (container, left, top) => {
    container.scrollTo({
      left: left ?? container.scrollLeft,
      top: top ?? container.scrollTop,
      behavior: "smooth",
    });
  };

  const scrollToNext = () => {
    const container = holderRef.current;
    const items = (itemRefs.current || []).filter(Boolean);
    if (!container || items.length === 0) {
      // console.log("⚠️ scrollToNext: no container or items");
      debugItemRefs();
      return;
    }

    const activeIndex = findActiveIndex(container, items);
    const nextIndex = activeIndex + 1;

    if (nextIndex >= items.length) {
      if (isHorizontal) scrollToPosition(container, 0, null);
      else scrollToPosition(container, null, 0);
      return;
    }

    const nextEl = items[nextIndex];
    if (!nextEl) return;
    const containerRect = container.getBoundingClientRect();
    const nextRect = nextEl.getBoundingClientRect();

    if (isHorizontal) {
      const targetLeft = nextRect.left - containerRect.left + container.scrollLeft;
      scrollToPosition(container, targetLeft, null);
    } else {
      const targetTop = nextRect.top - containerRect.top + container.scrollTop;
      scrollToPosition(container, null, targetTop);
    }
  };

  // ---------- ensureAutoplay (robust) ----------
  const ensureAutoplay = () => {
    // console.log("🎬 ensureAutoplay called, attempt:", retryCountRef.current + 1);
    clearAutoplay();
    clearResumeTimeout();

    if (reduceMotion) {
      // console.log("🚫 Autoplay disabled due to prefers-reduced-motion");
      return;
    }
    if (userInteractingRef.current) {
      // console.log("🚫 Autoplay blocked: user interacting");
      return;
    }

    const packCount = packagesRef.current.length;
    if (packCount <= 1) {
      // console.log("🚫 Autoplay skipped: not enough packages:", packCount);
      return;
    }

    let validItems = (itemRefs.current || []).filter(Boolean);
    if (validItems.length === 0) {
      // fallback to DOM query
      validItems = populateRefsFromDOM();
    }

    if (!validItems || validItems.length === 0) {
      retryCountRef.current++;
      if (retryCountRef.current <= MAX_RETRY_ATTEMPTS) {
        // console.log(`⚠️ Items not ready yet, retrying in ${START_RETRY_DELAY * retryCountRef.current}ms (attempt ${retryCountRef.current}/${MAX_RETRY_ATTEMPTS})`);
        setTimeout(() => {
          if (!userInteractingRef.current) ensureAutoplay();
        }, START_RETRY_DELAY * retryCountRef.current);
      } else {
        // console.log("❗ Items still missing after retries — will wait for DOM mutation/resize to trigger autoplay.");
      }
      return;
    }

    if (autoplayIntervalRef.current) {
      // console.log("⚠️ Autoplay already running");
      return;
    }

    // console.log("▶️ Starting autoplay with", validItems.length, "items");
    retryCountRef.current = 0;
    autoplayIntervalRef.current = setInterval(() => {
      scrollToNext();
    }, AUTOPLAY_INTERVAL);
  };

  // ---------- user interaction handling ----------
  const handleUserInteraction = () => {
    // console.log("🖐️ User interaction detected");
    userInteractingRef.current = true;
    clearAutoplay();

    clearResumeTimeout();
    resumeTimeoutRef.current = setTimeout(() => {
      // console.log("⏯️ Resuming autoplay after idle");
      userInteractingRef.current = false;
      resumeTimeoutRef.current = null;
      ensureAutoplay();
    }, RESUME_AFTER);
  };

  // attach interaction listeners
  useEffect(() => {
    const el = holderRef.current;
    if (!el) return;

    const wheelHandler = () => handleUserInteraction();
    const touchHandler = () => handleUserInteraction();
    const pointerHandler = () => handleUserInteraction();
    const keyHandler = (e) => {
      const keys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", " "];
      if (keys.includes(e.key)) handleUserInteraction();
    };

    el.addEventListener("wheel", wheelHandler, { passive: true });
    el.addEventListener("touchstart", touchHandler, { passive: true });
    el.addEventListener("pointerdown", pointerHandler, { passive: true });
    window.addEventListener("keydown", keyHandler);

    return () => {
      el.removeEventListener("wheel", wheelHandler);
      el.removeEventListener("touchstart", touchHandler);
      el.removeEventListener("pointerdown", pointerHandler);
      window.removeEventListener("keydown", keyHandler);
    };
  }, []);

  // ---------- ref assignment helper ----------
  const setItemRef = (el, idx) => {
    // keep the index slot even if null (clean)
    itemRefs.current[idx] = el || null;

    if (el) {
      const img = el.querySelector("img");
      if (img && img.complete && !loadedImagesSet.current.has(img)) {
        loadedImagesSet.current.add(img);
        imagesLoadedRef.current += 1;
      }
    }

    // If refs + images ready -> start
    const validCount = (itemRefs.current || []).filter(Boolean).length;
    if (validCount === packagesRef.current.length && imagesLoadedRef.current >= packagesRef.current.length) {
      // console.log("🎯 All refs + images ready (via setItemRef), starting autoplay");
      ensureAutoplay();
    }
  };

  // image onLoad handler
  const handleImageLoad = (e) => {
    const img = e.target;
    if (!loadedImagesSet.current.has(img)) {
      loadedImagesSet.current.add(img);
      imagesLoadedRef.current += 1;
    }

    const validCount = (itemRefs.current || []).filter(Boolean).length;
    if (validCount === packagesRef.current.length && imagesLoadedRef.current >= packagesRef.current.length) {
      // console.log("🎯 All images loaded (via onLoad), starting autoplay");
      ensureAutoplay();
    }
  };

  // ---------- layout-time sync: populate refs after DOM commit ----------
  useLayoutEffect(() => {
    if (!holderRef.current || packagesRef.current.length === 0) return;
    const nodes = populateRefsFromDOM();
    if (nodes.length === packagesRef.current.length && imagesLoadedRef.current >= packagesRef.current.length) {
      ensureAutoplay();
    }
    // note: we intentionally do not clear autoplay here - manage via ensureAutoplay
  }, [packages, isHorizontal]);

  // ---------- DOM mutation / resize observer fallback ----------
  useEffect(() => {
    const el = holderRef.current;
    if (!el) return;

    const ro = new ResizeObserver(() => {
      // population + start autoplay if possible
      const nodes = populateRefsFromDOM();
      if (nodes.length === packagesRef.current.length && !autoplayIntervalRef.current && !userInteractingRef.current) {
        ensureAutoplay();
      }
    });
    ro.observe(el);

    const mo = new MutationObserver(() => {
      const nodes = populateRefsFromDOM();
      if (nodes.length === packagesRef.current.length && !autoplayIntervalRef.current && !userInteractingRef.current) {
        ensureAutoplay();
      }
    });
    mo.observe(el, { childList: true, subtree: true });

    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [packages]);

  // ---------- start/restart autoplay when packages/orientation changes ----------
  useEffect(() => {
  clearAutoplay();
  clearResumeTimeout();
  retryCountRef.current = 0;

  if (packages.length > 0) {
    const timer = setTimeout(() => {
      if (!userInteractingRef.current) {
        ensureAutoplay();
      }
    }, START_RETRY_DELAY);

    return () => {
      clearTimeout(timer);
      clearAutoplay();
      clearResumeTimeout();
    };
  }
}, [packages, isHorizontal, reduceMotion]);

  // visibility handling
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        // console.log("👀 Page hidden, stopping autoplay");
        clearAutoplay();
      } else {
        // console.log("👀 Page visible, restarting autoplay");
        if (!userInteractingRef.current) {
          setTimeout(() => ensureAutoplay(), 100);
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // cleanup
  useEffect(() => {
    return () => {
      clearAutoplay();
      clearResumeTimeout();
    };
  }, []);

  // ---------- UI ----------
  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="carousel-container">
      <h1 className="carousel-header">Special Packages & Events</h1>

      <div className="carousel-items-holder" ref={holderRef}>
        {packages.map((pkg, idx) => (
          <a
            href={pkg.dir_url}
            target="_blank"
            rel="noopener noreferrer"
            key={pkg.pid}
            className="carousel-link"
            ref={(el) => setItemRef(el, idx)}
          >
            <div className="carousel-item">
              <img
                src={`https://rashiecotourism.com/bookings/PackageBanners/${resort}/image${pkg.pid}.webp`}
                alt={pkg.package_name}
                className="carousel-image"
                // optional: remove lazy for autoplay reliability; keep if you want lazy
                // loading="lazy"
                onLoad={handleImageLoad}
              />
              <div className="carousel-text-holder">
                <div className="carousel-text-package-name">{pkg.package_name}</div>
                <div className="carousel-text-holder-bottom">
                  <div className="carousel-text-date">{formatDate(pkg.package_valid_from)}</div>
                  <div className="carousel-text-price">Rs. {pkg.package_price}</div>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
