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
