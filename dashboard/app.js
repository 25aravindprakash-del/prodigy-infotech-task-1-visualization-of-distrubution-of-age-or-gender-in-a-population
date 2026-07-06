// ==========================================
// TABS NAVIGATION SYSTEM
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            // Add active classes to current tab and content
            btn.classList.add("active");
            const targetId = btn.getAttribute("data-target");
            const targetContent = document.getElementById(targetId);
            
            if (targetContent) {
                targetContent.classList.add("active");
            }
        });
    });

    // Initialize the interactive survival calculator
    initSurvivalCalculator();
    
    // Initialize the interactive bank classifier predictor
    initTreeCalculator();
    
    // Initialize the interactive brand sentiment explorer
    initSentimentExplorer();
    
    // Initialize the interactive traffic risk assessor
    initRiskAssessor();
});

// ==========================================
// LIGHTBOX MODAL FUNCTIONALITY
// ==========================================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxText = document.getElementById("lightbox-text");

function openLightbox(imgSrc, title, description) {
    if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxText) return;
    
    lightboxImg.src = imgSrc;
    lightboxTitle.textContent = title;
    lightboxText.textContent = description;
    
    lightbox.style.display = "flex";
    // Small delay to trigger CSS transition
    setTimeout(() => {
        lightbox.classList.add("active");
    }, 10);
}

function closeLightbox() {
    if (!lightbox) return;
    
    lightbox.classList.remove("active");
    setTimeout(() => {
        lightbox.style.display = "none";
    }, 300);
}

// Close lightbox on escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeLightbox();
    }
});

// ==========================================
// INTERACTIVE TITANIC SURVIVAL ESTIMATOR
// ==========================================
const survivalRates = {
    female: {
        1: { child: 100.0, adult: 97.2, elderly: 100.0 },
        2: { child: 100.0, adult: 90.5, elderly: 100.0 },
        3: { child: 53.1, adult: 48.2, elderly: 25.0 }
    },
    male: {
        1: { child: 100.0, adult: 35.2, elderly: 11.8 },
        2: { child: 100.0, adult: 8.5, elderly: 0.0 },
        3: { child: 22.9, adult: 11.2, elderly: 3.1 }
    }
};

function initSurvivalCalculator() {
    const pclassSelect = document.getElementById("pclass-select");
    const genderSelect = document.getElementById("gender-select");
    const ageSelect = document.getElementById("age-select");
    
    if (!pclassSelect || !genderSelect || !ageSelect) return;

    // Attach event listeners
    pclassSelect.addEventListener("change", calculateSurvival);
    genderSelect.addEventListener("change", calculateSurvival);
    ageSelect.addEventListener("change", calculateSurvival);

    // Initial calculation
    calculateSurvival();
}

function calculateSurvival() {
    const pclass = document.getElementById("pclass-select").value;
    const gender = document.getElementById("gender-select").value;
    const age = document.getElementById("age-select").value;

    const rate = survivalRates[gender][pclass][age];
    
    // Update visual elements
    const gaugeBar = document.getElementById("gauge-bar");
    const rateText = document.getElementById("result-rate-text");
    const descText = document.getElementById("result-desc-text");

    if (gaugeBar && rateText && descText) {
        // Animate gauge bar width
        gaugeBar.style.width = `${rate}%`;
        
        // Update text representation
        rateText.textContent = `${rate.toFixed(2)}%`;
        
        // Update helper description based on percentage thresholds
        let status = "";
        let colorClass = "";
        
        if (rate >= 80) {
            status = "Extremely High Chance of Survival";
            gaugeBar.style.background = "linear-gradient(to right, #10b981, #059669)";
            rateText.style.color = "#10b981";
        } else if (rate >= 50) {
            status = "Moderate/High Chance of Survival";
            gaugeBar.style.background = "linear-gradient(to right, #3b82f6, #2563eb)";
            rateText.style.color = "#3b82f6";
        } else if (rate >= 20) {
            status = "Low/Moderate Chance of Survival";
            gaugeBar.style.background = "linear-gradient(to right, #f59e0b, #d97706)";
            rateText.style.color = "#f59e0b";
        } else {
            status = "Very Low Chance of Survival";
            gaugeBar.style.background = "linear-gradient(to right, #ef4444, #dc2626)";
            rateText.style.color = "#ef4444";
        }

        const classLabel = pclass === "1" ? "1st Class" : pclass === "2" ? "2nd Class" : "3rd Class";
        const genderLabel = gender === "female" ? "Female" : "Male";
        const ageLabel = age === "child" ? "Child" : age === "Adult" ? "Adult" : "Elderly";

        descText.textContent = `A ${genderLabel} ${ageLabel} passenger in ${classLabel} has a ${status} (${rate.toFixed(2)}%).`;
    }
}

// ==========================================
// INTERACTIVE BANK MARKETING PREDICTOR
// ==========================================
const marketingRates = {
    short: {
        stable: { nonexistent: 5.2, failure: 7.8, success: 62.4 },
        uncertain: { nonexistent: 12.1, failure: 18.3, success: 68.9 }
    },
    medium: {
        stable: { nonexistent: 28.5, failure: 34.2, success: 72.8 },
        uncertain: { nonexistent: 42.6, failure: 49.8, success: 79.2 }
    },
    long: {
        stable: { nonexistent: 48.9, failure: 58.1, success: 82.5 },
        uncertain: { nonexistent: 64.3, failure: 71.6, success: 88.4 }
    }
};

function initTreeCalculator() {
    const durationSelect = document.getElementById("duration-select");
    const econSelect = document.getElementById("econ-select");
    const poutcomeSelect = document.getElementById("poutcome-select");
    
    if (!durationSelect || !econSelect || !poutcomeSelect) return;

    // Attach event listeners
    durationSelect.addEventListener("change", calculateTreePrediction);
    econSelect.addEventListener("change", calculateTreePrediction);
    poutcomeSelect.addEventListener("change", calculateTreePrediction);

    // Initial calculation
    calculateTreePrediction();
}

function calculateTreePrediction() {
    const duration = document.getElementById("duration-select").value;
    const econ = document.getElementById("econ-select").value;
    const poutcome = document.getElementById("poutcome-select").value;

    const rate = marketingRates[duration][econ][poutcome];
    
    // Update visual elements
    const gaugeBar = document.getElementById("tree-gauge-bar");
    const rateText = document.getElementById("tree-result-rate-text");
    const descText = document.getElementById("tree-result-desc-text");

    if (gaugeBar && rateText && descText) {
        // Animate gauge bar width
        gaugeBar.style.width = `${rate}%`;
        
        // Update text representation
        rateText.textContent = `${rate.toFixed(2)}%`;
        
        // Update helper description based on percentage thresholds
        let status = "";
        let color = "";
        
        if (rate >= 70) {
            status = "Highly Likely to Subscribe";
            gaugeBar.style.background = "linear-gradient(to right, #10b981, #059669)";
            rateText.style.color = "#10b981";
        } else if (rate >= 40) {
            status = "Moderate Probability of Subscribing";
            gaugeBar.style.background = "linear-gradient(to right, #3b82f6, #2563eb)";
            rateText.style.color = "#3b82f6";
        } else if (rate >= 15) {
            status = "Low Probability of Subscribing";
            gaugeBar.style.background = "linear-gradient(to right, #f59e0b, #d97706)";
            rateText.style.color = "#f59e0b";
        } else {
            status = "Very Low Probability of Subscribing";
            gaugeBar.style.background = "linear-gradient(to right, #ef4444, #dc2626)";
            rateText.style.color = "#ef4444";
        }

        const durationLabel = duration === "short" ? "short phone conversation (<= 3 mins)" : duration === "medium" ? "moderate conversation (3-8 mins)" : "long conversation (> 8 mins)";
        const econLabel = econ === "stable" ? "stable economic conditions" : "uncertain economic conditions";
        const poutcomeLabel = poutcome === "success" ? "previously subscribed" : poutcome === "failure" ? "previously declined contact" : "had no prior campaign contact";

        descText.textContent = `A customer with a ${durationLabel} during ${econLabel} who ${poutcomeLabel} has a ${status} (${rate.toFixed(2)}%).`;
    }
}

// ==========================================
// INTERACTIVE BRAND SENTIMENT EXPLORER
// ==========================================
const brandSentimentData = {
    Microsoft: {
        rates: { positive: 30.2, negative: 38.5, neutral: 31.3 },
        tweets: {
            Positive: "Really excited about the new Microsoft Surface Laptop. The performance looks incredible!",
            Negative: "Windows update crashed my PC in the middle of my work. So frustrating.",
            Neutral: "Microsoft is hosting their annual developer conference next week."
        }
    },
    Google: {
        rates: { positive: 28.1, negative: 34.2, neutral: 37.7 },
        tweets: {
            Positive: "Google Translate is a lifesaver when traveling abroad. Extremely accurate!",
            Negative: "Google search results have been filled with so many sponsored ads lately, it's hard to find organic content.",
            Neutral: "Google announced a new update for Android systems today."
        }
    },
    "PlayStation5(PS5)": {
        rates: { positive: 45.4, negative: 24.8, neutral: 29.8 },
        tweets: {
            Positive: "Just played Spider-Man 2 on PS5 and the loading speeds are absolutely mindblowing!",
            Negative: "PS5 console has been overheating during long sessions. Wish the cooling was better.",
            Neutral: "Sony released a new system software update for the PlayStation 5."
        }
    },
    Fortnite: {
        rates: { positive: 36.5, negative: 39.8, neutral: 23.7 },
        tweets: {
            Positive: "The new Fortnite season is amazing! Love the new map additions and crossovers.",
            Negative: "The weapon balancing in Fortnite right now is completely broken. Unplayable.",
            Neutral: "Fortnite servers are undergoing scheduled maintenance for the next few hours."
        }
    },
    AssassinsCreed: {
        rates: { positive: 64.10, negative: 12.0, neutral: 23.9 },
        tweets: {
            Positive: "Assassins Creed Valhalla has one of the most beautiful open worlds I have ever explored.",
            Negative: "So many bugs in the new Assassin's Creed game. It ruined my immersion completely.",
            Neutral: "Ubisoft shared new concept art for the upcoming Assassin's Creed title."
        }
    },
    MaddenNFL: {
        rates: { positive: 12.08, negative: 71.92, neutral: 16.0 },
        tweets: {
            Positive: "Madden NFL graphics this year look more realistic than ever before.",
            Negative: "Madden NFL is literally the same game copy-pasted every single year with the same bugs. What a scam.",
            Neutral: "EA released the official player ratings for Madden NFL this week."
        }
    }
};

function initSentimentExplorer() {
    const brandSelect = document.getElementById("brand-select");
    const sentimentFilter = document.getElementById("sentiment-filter");
    
    if (!brandSelect || !sentimentFilter) return;

    // Attach event listeners
    brandSelect.addEventListener("change", updateSentimentExplorer);
    sentimentFilter.addEventListener("change", updateSentimentExplorer);

    // Initial calculation
    updateSentimentExplorer();
}

function updateSentimentExplorer() {
    const brand = document.getElementById("brand-select").value;
    const sentiment = document.getElementById("sentiment-filter").value;

    const brandData = brandSentimentData[brand];
    if (!brandData) return;

    // Update progress bars
    const posValText = document.getElementById("brand-pos-val");
    const posFill = document.getElementById("brand-pos-fill");
    const negValText = document.getElementById("brand-neg-val");
    const negFill = document.getElementById("brand-neg-fill");
    const neuValText = document.getElementById("brand-neu-val");
    const neuFill = document.getElementById("brand-neu-fill");

    if (posValText && posFill && negValText && negFill && neuValText && neuFill) {
        posValText.textContent = `${brandData.rates.positive.toFixed(1)}%`;
        posFill.style.width = `${brandData.rates.positive}%`;

        negValText.textContent = `${brandData.rates.negative.toFixed(1)}%`;
        negFill.style.width = `${brandData.rates.negative}%`;

        neuValText.textContent = `${brandData.rates.neutral.toFixed(1)}%`;
        neuFill.style.width = `${brandData.rates.neutral}%`;
    }

    // Update tweet box
    const tweetText = document.getElementById("sample-tweet-text");
    const tweetIndicator = document.getElementById("tweet-status-indicator");
    const tweetLabel = document.getElementById("tweet-status-label");

    if (tweetText && tweetIndicator && tweetLabel) {
        // Update tweet description text
        tweetText.textContent = `"${brandData.tweets[sentiment]}"`;

        // Update indicator styles
        tweetLabel.textContent = `${sentiment} Tweet`;
        if (sentiment === "Positive") {
            tweetIndicator.style.background = "#2ecc71";
            tweetLabel.style.color = "#2ecc71";
        } else if (sentiment === "Negative") {
            tweetIndicator.style.background = "#e74c3c";
            tweetLabel.style.color = "#e74c3c";
        } else {
            tweetIndicator.style.background = "#3498db";
            tweetLabel.style.color = "#3498db";
        }
    }
}

// ==========================================
// INTERACTIVE TRAFFIC RISK ASSESSOR
// ==========================================
function initRiskAssessor() {
    const weatherSelect = document.getElementById("weather-select");
    const roadSelect = document.getElementById("road-select");
    const timeSelect = document.getElementById("time-select");

    if (!weatherSelect || !roadSelect || !timeSelect) return;

    // Attach event listeners
    weatherSelect.addEventListener("change", calculateRisk);
    roadSelect.addEventListener("change", calculateRisk);
    timeSelect.addEventListener("change", calculateRisk);

    // Initial calculation
    calculateRisk();
}

function calculateRisk() {
    const weather = document.getElementById("weather-select").value;
    const road = document.getElementById("road-select").value;
    const time = document.getElementById("time-select").value;

    // Base values based on weather
    let base = 10;
    if (weather === "Raining") base = 30;
    else if (weather === "Snowing") base = 50;
    else if (weather === "Fog") base = 40;

    // Multipliers for road surface conditions
    let roadMod = 1.0;
    if (road === "Wet") roadMod = 1.3;
    else if (road === "Snow") roadMod = 1.7;

    // Multipliers for time of day
    let timeMod = 1.0;
    if (time === "morning") timeMod = 1.1;
    else if (time === "rush") timeMod = 1.8; // evening rush hour has massive traffic
    else if (time === "night") timeMod = 1.4; // night has higher accident hazard

    // Calculate risk percentage
    const finalRisk = Math.min((base + 10) * roadMod * timeMod, 100.0);

    const gaugeBar = document.getElementById("risk-gauge-bar");
    const rateText = document.getElementById("risk-rate-text");
    const descText = document.getElementById("risk-desc-text");

    if (gaugeBar && rateText && descText) {
        // Animate gauge bar width
        gaugeBar.style.width = `${finalRisk}%`;

        // Update labels and colors based on calculated risk
        let status = "";
        let color = "";

        if (finalRisk < 25) {
            status = "Low Risk";
            color = "#2ecc71"; // Green
            gaugeBar.style.background = "#2ecc71";
            descText.textContent = "Normal conditions with dry asphalt present standard driving environments. Probability of incident is historically low.";
        } else if (finalRisk < 50) {
            status = "Moderate Risk";
            color = "#3b82f6"; // Blue
            gaugeBar.style.background = "#3b82f6";
            descText.textContent = "Increased traffic volumes or damp road surfaces require alert driving. Exercise standard caution.";
        } else if (finalRisk < 75) {
            status = "High Risk";
            color = "#f59e0b"; // Orange
            gaugeBar.style.background = "#f59e0b";
            descText.textContent = "Raining or night visibility combined with wet roads presents elevated hazards. Reduce speed and maintain safe distance.";
        } else {
            status = "Critical Risk";
            color = "#f43f5e"; // Red
            gaugeBar.style.background = "#f43f5e";
            descText.textContent = "Active snow/ice and heavy rush hour traffic present critical risk factors. Avoid unnecessary travel or exercise extreme caution.";
        }

        rateText.textContent = status;
        rateText.style.color = color;
    }
}
