// DIY Muse Charm waitlist — live copy from the Google Sheet.
//
// The sheet is served as JSON by an Apps Script web app. Paste its /exec URL
// below once it is deployed. Until then (or if the fetch fails), the page
// keeps the fallback copy already written into index.html, so it always renders.

const COPY_API_URL = "https://script.google.com/macros/s/AKfycbzxajHD9dwYsQ621F0HF0-Cdh6NSybV_9T0FuV7rL6jqQ9Razgpf51F2KMrlCQAaAc/exec";

async function loadCopy() {
  if (!COPY_API_URL) return;
  try {
    const res = await fetch(COPY_API_URL);
    if (!res.ok) return;
    const data = await res.json();
    document.querySelectorAll("[data-copy]").forEach((el) => {
      const key = el.getAttribute("data-copy");
      if (data[key]) el.textContent = data[key];
    });
  } catch (e) {
    // Sheet unreachable — keep the fallback copy in the HTML.
  }
}

document.addEventListener("DOMContentLoaded", loadCopy);
