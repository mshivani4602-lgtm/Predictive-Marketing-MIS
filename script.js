// Conservative, realistic benchmarks
const INSTA_REACH_PER_RUPEE = 2;
const INSTA_CTR = 0.01;
const INSTA_CONVERSION = 0.02;

const YT_REACH_PER_RUPEE = 1.5;
const YT_CTR = 0.008;
const YT_CONVERSION = 0.015;


// ---------------- GET ELEMENTS ----------------
const instaAds = document.getElementById("instaAds");
const instaSpend = document.getElementById("instaSpend");
const ytAds = document.getElementById("ytAds");
const ytSpend = document.getElementById("ytSpend");
const price = document.getElementById("price");

const reachEl = document.getElementById("reach");
const buyersEl = document.getElementById("buyers");
const revenueEl = document.getElementById("revenue");
const roiEl = document.getElementById("roi");
const insightText = document.getElementById("insightText");

// ---------------- MAIN CALCULATION ----------------
function calculateMIS() {

  // INPUT VALUES
  const instaAdCount = Number(instaAds.value);
  const instaBudget = Number(instaSpend.value);
  const ytAdCount = Number(ytAds.value);
  const ytBudget = Number(ytSpend.value);
  const productPrice = Number(price.value);

  const totalSpend = instaBudget + ytBudget;

  // INSTAGRAM CALCULATIONS
  const instaReach = instaBudget * INSTA_REACH_PER_RUPEE * instaAdCount;
  const instaClicks = instaReach * INSTA_CTR;
  const instaBuyers = instaClicks * INSTA_CONVERSION;

  // YOUTUBE CALCULATIONS
  const ytReach = ytBudget * YT_REACH_PER_RUPEE * ytAdCount;
  const ytClicks = ytReach * YT_CTR;
  const ytBuyers = ytClicks * YT_CONVERSION;

  // TOTALS
  const totalReach = Math.round(instaReach + ytReach);
  const totalBuyers = Math.round(instaBuyers + ytBuyers);
  const revenue = Math.round(totalBuyers * productPrice);

  // ROI
  const roi =
    totalSpend === 0
      ? 0
      : (((revenue - totalSpend) / totalSpend) * 100).toFixed(1);

  // ---------------- UPDATE UI ----------------
  reachEl.innerText = totalReach.toLocaleString();
  buyersEl.innerText = totalBuyers.toLocaleString();
  revenueEl.innerText = `₹${revenue.toLocaleString()}`;
  roiEl.innerText = `${roi}%`;

  // ---------------- INSIGHTS ENGINE ----------------
  let insight = "";

  if (roi > 60) {
    insight = "🟢 Excellent ROI. Strong campaign performance. Consider increasing ad spend.";
  } else if (roi > 30) {
    insight = "🟡 Profitable campaign. Optimization can further improve results.";
  } else if (roi > 0) {
    insight = "🟠 Low ROI. Review creatives, targeting, or landing page.";
  } else {
    insight = "🔴 Negative ROI. Reduce spend or pause campaigns immediately.";
  }

  insightText.innerText = insight;
}

// ---------------- LIVE UPDATE ----------------
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", calculateMIS);
});

// INITIAL RUN
calculateMIS();
