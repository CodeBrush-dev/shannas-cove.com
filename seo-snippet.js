// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.shannas-cove.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.shannas-cove.com/","title_tag":"Cat Island Bahamas Resort | Shannas Cove Resort","meta_description":"Escape to Shannas Cove Resort on Cat Island, Bahamas. Beachfront bungalows, snorkeling, restaurant and romantic getaways. Book your dream vacation today."},{"page_url":"https://www.shannas-cove.com/contact","title_tag":"Contact & Booking Cat Island | Shannas Cove Resort","meta_description":"Contact Shannas Cove Resort in Cat Island, Bahamas for bookings, flight help and guest inquiries. Call +1 (242) 359-9668 or email shannascove@gmail.com."},{"page_url":"https://www.shannas-cove.com/copy-of-getting-here","title_tag":"Getting to Cat Island Flights | Shannas Cove Resort","meta_description":"Learn how to reach Shannas Cove Resort via Nassau or Fort Lauderdale. Flight options, private pilot details and airport transfers to Cat Island for a seamless arrival."},{"page_url":"https://www.shannas-cove.com/copy-of-covid-19-1","title_tag":"Flight Info Cat Island | Shannas Cove Resort","meta_description":"Western Air and Makers Air schedules to New Bight, private charters and pilot guidance. Get flight tips and guest discounts for travel to Shannas Cove Resort."},{"page_url":"https://www.shannas-cove.com/bungalows","title_tag":"Beachfront Bungalows Cat Island | Shannas Cove Resort","meta_description":"Relax in seaside bungalows at Shannas Cove Resort. King beds, private balconies, open showers, AC and ocean views — book your Cat Island beachfront stay today."},{"page_url":"https://www.shannas-cove.com/restaurant","title_tag":"Restaurant & Dining Cat Island | Shannas Cove Resort","meta_description":"Dine at Shannas Cove Resort: fresh local seafood, Bahamian specialties and international dishes. Gluten-free, vegetarian and vegan options available."},{"page_url":"https://www.shannas-cove.com/things-to-do","title_tag":"Things to Do on Cat Island | Shannas Cove Resort","meta_description":"Explore Cat Island from Shannas Cove Resort: snorkeling, diving, hiking, kayaking, bonefishing and island tours. Adventure and relaxation await."},{"page_url":"https://www.shannas-cove.com/covid-19","title_tag":"COVID-19 & Safety at Resort | Shannas Cove Resort","meta_description":"Shannas Cove Resort follows Clean & Pristine health protocols, offers rapid antigen testing, quarantine and evacuation options to ensure guest safety on Cat Island."}],"keywords":["shannas cove resort","cat island","bahamas","bungalows","beachfront resort","snorkeling","restaurant","flights to cat island","makers air","western air","private pilots","kayaking","diving","bonefishing","island tours"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "Shannas Cove Resort",
  "url": "https://www.shannas-cove.com/",
  "description": "Shannas Cove Resort on Cat Island, Bahamas is a small beachfront resort offering charming bungalows with ocean or garden views, an on-site restaurant serving breakfast, lunch and dinner, and a range of activities including snorkeling, diving, kayaking, paddle boarding, fishing and island touring. The resort assists guests with travel arrangements to Cat Island and provides COVID-19 testing and implemented Clean & Pristine health and safety protocols.",
  "telephone": "+1 (242) 359-9668",
  "email": "shannascove@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Orange Creek",
    "addressRegion": "Cat Island",
    "addressCountry": "BS"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 24.6682,
    "longitude": -75.745476
  },
  "image": [
    "https://static.wixstatic.com/media/f9d34b_80b9c7eca7db49ceb098aafd05ee9333~mv2_d_1600_1200_s_2.jpg",
    "https://static.wixstatic.com/media/41dbe1_5742595a7ec640f1b053ad7c49a891c1~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/41dbe1_95bf1c7e85c847e4bc88a406ecc2dbcc%7Emv2.png",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1 (242) 359-9668",
      "contactType": "reservations",
      "email": "shannascove@gmail.com",
      "url": "https://www.shannas-cove.com/contact"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
