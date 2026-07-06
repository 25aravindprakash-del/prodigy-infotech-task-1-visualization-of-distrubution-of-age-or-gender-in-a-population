# PRODIGY_DS_01 - Population Distribution Visualization

> **Prodigy InfoTech - Data Science Internship**
> Task 1: Create a bar chart or histogram to visualize the distribution of a categorical or continuous variable, such as the distribution of ages or genders in a population.

---

## Overview

This project analyzes the **World Bank Population Total (SP.POP.TOTL)** dataset spanning 1960-2024 across 217 countries. It generates publication-quality visualizations showing population distributions by region, income group, and country — along with an interactive Streamlit dashboard.

## Dataset

| File | Description |
|------|-------------|
| `API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv` | Population data for 266 entities (1960-2024) |
| `Metadata_Country_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv` | Country metadata (Region, Income Group) |
| `Metadata_Indicator_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv` | Indicator metadata |

**Source:** [World Bank - Population, Total](https://data.worldbank.org/indicator/SP.POP.TOTL)

## Visualizations

### 1. Distribution of Countries by Region (Bar Chart)
![Countries by Region](plots/01_countries_by_region.png)

### 2. Distribution of Country Populations (Histogram + KDE)
![Population Histogram](plots/02_population_histogram.png)

### 3. Top 15 Most Populated Countries (Bar Chart)
![Top 15 Countries](plots/03_top_countries.png)

### 4. Total Population by Income Group (Bar Chart)
![Income Group Population](plots/04_income_group_population.png)

### 5. World Population Growth (Line Chart)
![World Population Growth](plots/05_world_population_growth.png)

## Key Findings

1. **Europe & Central Asia** has the most countries (58), while **North America** has the fewest (3).
2. **Population sizes are highly skewed** — most countries have populations under 50M, while India and China exceed 1.4 billion each.
3. **India surpassed China** as the world's most populated country by 2024.
4. **Lower-middle-income countries** hold the largest share of the global population.
5. World population has more than **doubled since 1960** (from ~3B to ~8B).

## Project Structure

```
.
├── API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv           # Main dataset
├── Metadata_Country_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv  # Country metadata
├── Metadata_Indicator_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv # Indicator metadata
├── task1_visualization.py        # Python script to generate all plots
├── task1_visualization.ipynb     # Jupyter Notebook with step-by-step analysis
├── app.py                        # Interactive Streamlit dashboard
├── plots/                        # Generated visualization images
│   ├── 01_countries_by_region.png
│   ├── 02_population_histogram.png
│   ├── 03_top_countries.png
│   ├── 04_income_group_population.png
│   └── 05_world_population_growth.png
├── .gitignore
└── README.md
```

## Setup & Installation

### Prerequisites
- Python 3.10+

### Install Dependencies

```bash
pip install pandas matplotlib seaborn numpy scipy plotly streamlit
```

### Run the Visualization Script

```bash
python task1_visualization.py
```

This will generate all 5 plots in the `plots/` directory.

### Run the Jupyter Notebook

```bash
jupyter notebook task1_visualization.ipynb
```

### Run the Interactive Dashboard

```bash
streamlit run app.py
```

## Technologies Used

- **Python 3** — Core language
- **Pandas** — Data manipulation
- **Matplotlib / Seaborn** — Static visualizations
- **Plotly** — Interactive charts
- **Streamlit** — Web dashboard
- **SciPy** — Kernel density estimation

## Pushing to GitHub

```bash
# 1. Create a new repository on GitHub (do NOT initialize with README)
# 2. Then run these commands:

git init
git add .
git commit -m "Task 1: Population distribution visualization"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/PRODIGY_DS_01.git
git push -u origin main
```

> Replace `YOUR_USERNAME` with your actual GitHub username.

---

**Prodigy InfoTech** — Data Science Internship Task 1
