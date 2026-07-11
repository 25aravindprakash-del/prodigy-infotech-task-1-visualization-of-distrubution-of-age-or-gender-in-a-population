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

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeLightbox();
    }
});

// ==========================================
// GLOBAL POPULATION EXPLORER SYSTEM
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const regionSelect = document.getElementById("region-select");
    const countrySelect = document.getElementById("country-select");

    if (!regionSelect || !countrySelect) return;

    // Populate country selector based on selected region
    function populateCountries() {
        const selectedRegion = regionSelect.value;
        countrySelect.innerHTML = "";

        // Filter population data
        const filtered = POPULATION_DATA.filter(item => {
            return selectedRegion === "All" || item.region === selectedRegion;
        });

        // Add options
        filtered.forEach(country => {
            const option = document.createElement("option");
            option.value = country.code;
            option.textContent = country.name;
            countrySelect.appendChild(option);
        });

        // Trigger update for first country
        updateExplorer();
    }

    // Update the layout with selected country details
    function updateExplorer() {
        const countryCode = countrySelect.value;
        const country = POPULATION_DATA.find(item => item.code === countryCode);

        if (!country) return;

        // Largest population reference (India in 2024: ~1.44 Billion)
        const maxPopulation = 1440000000;

        // Format population helper
        const formatPop = (num) => {
            if (num === null || num === undefined) return "N/A";
            if (num >= 1000000000) return (num / 1000000000).toFixed(3) + " Billion";
            if (num >= 1000000) return (num / 1000000).toFixed(2) + " Million";
            return num.toLocaleString();
        };

        // Update HTML elements
        document.getElementById("info-income").textContent = country.income;
        document.getElementById("info-region").textContent = country.region;
        document.getElementById("pop-1960").textContent = formatPop(country.pop1960);
        document.getElementById("pop-2024").textContent = formatPop(country.pop2024);
        
        // Growth Rate
        const growthEl = document.getElementById("info-growth");
        if (country.growth !== null) {
            const prefix = country.growth >= 0 ? "+" : "";
            growthEl.textContent = prefix + country.growth.toFixed(2) + "%";
            growthEl.className = country.growth >= 0 ? "text-green" : "text-red";
        } else {
            growthEl.textContent = "N/A";
            growthEl.className = "";
        }

        // Share of Max Country
        const sharePct = country.pop2024 ? ((country.pop2024 / maxPopulation) * 100).toFixed(2) : 0;
        document.getElementById("info-share").textContent = `${sharePct}%`;

        // Update Gauge Bar
        const gaugeBar = document.getElementById("pop-gauge-bar");
        // Use a logarithmic or relative scale for visual appeal (relative to max country)
        const fillPercent = country.pop2024 ? Math.max(2, Math.min(100, (country.pop2024 / maxPopulation) * 100)) : 0;
        gaugeBar.style.width = `${fillPercent}%`;
    }

    // Attach Event Listeners
    regionSelect.addEventListener("change", populateCountries);
    countrySelect.addEventListener("change", updateExplorer);

    // Initial load
    populateCountries();
});
