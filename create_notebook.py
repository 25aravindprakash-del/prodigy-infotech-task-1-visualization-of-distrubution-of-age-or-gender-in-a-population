"""
Script to generate the Jupyter notebook for Task 1.
Run:  py create_notebook.py
"""

import json

cells = []


def md(source):
    cells.append({
        "cell_type": "markdown",
        "metadata": {},
        "source": source if isinstance(source, list) else [source],
    })


def code(source, outputs=None):
    cells.append({
        "cell_type": "code",
        "metadata": {},
        "source": source if isinstance(source, list) else [source],
        "outputs": outputs or [],
        "execution_count": None,
    })


# ─── Build notebook ──────────────────────────────────────────────────────────

md([
    "# Task 1 - Visualization of Distribution of Population\n",
    "\n",
    "**Prodigy InfoTech - Data Science Internship**\n",
    "\n",
    "**Objective:** Create bar charts and histograms to visualize the distribution of a categorical or continuous variable, such as the distribution of ages or genders in a population.\n",
    "\n",
    "**Dataset:** World Bank - Population, Total (SP.POP.TOTL)  \n",
    "**Source:** https://data.worldbank.org/indicator/SP.POP.TOTL"
])

md("## 1. Import Libraries")

code([
    "import pandas as pd\n",
    "import numpy as np\n",
    "import matplotlib.pyplot as plt\n",
    "import matplotlib.ticker as ticker\n",
    "import seaborn as sns\n",
    "from scipy.stats import gaussian_kde\n",
    "\n",
    "# Set seaborn dark style\n",
    "sns.set_theme(style='darkgrid', palette='Set2')\n",
    "plt.rcParams['figure.figsize'] = (12, 7)\n",
    "plt.rcParams['figure.dpi'] = 100\n",
    "\n",
    "print('Libraries loaded successfully!')"
])

md("## 2. Load the Dataset")

code([
    "# Load the main population data (skip the first 4 header rows)\n",
    "df = pd.read_csv('API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv', skiprows=4)\n",
    "\n",
    "# Load the country metadata (contains Region and Income Group)\n",
    "meta = pd.read_csv('Metadata_Country_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv')\n",
    "\n",
    "print(f'Population data shape: {df.shape}')\n",
    "print(f'Metadata shape: {meta.shape}')\n",
    "df.head()"
])

md("## 3. Data Cleaning & Preparation")

code([
    "# Merge population data with metadata to get Region & Income Group\n",
    "df = df.merge(\n",
    "    meta[['Country Code', 'Region', 'IncomeGroup', 'TableName']],\n",
    "    on='Country Code',\n",
    "    how='left'\n",
    ")\n",
    "\n",
    "# Filter: keep only actual countries (regional aggregates have NaN in 'Region')\n",
    "countries = df.dropna(subset=['Region']).copy()\n",
    "\n",
    "# Drop the trailing empty column\n",
    "if 'Unnamed: 69' in countries.columns:\n",
    "    countries = countries.drop(columns=['Unnamed: 69'])\n",
    "\n",
    "print(f'Total countries: {len(countries)}')\n",
    "print(f'Regions: {countries[\"Region\"].nunique()}')\n",
    "print(f'Income Groups: {countries[\"IncomeGroup\"].nunique()}')\n",
    "print()\n",
    "countries[['Country Name', 'Country Code', 'Region', 'IncomeGroup', '2024']].head(10)"
])

md([
    "## 4. Visualization\n",
    "\n",
    "### 4.1 Bar Chart: Distribution of Countries by Region\n",
    "\n",
    "This is a **bar chart** showing the count of countries in each World Bank region.  \n",
    "This visualizes the distribution of a **categorical variable** (Region)."
])

code([
    "region_counts = countries['Region'].value_counts().sort_values(ascending=True)\n",
    "\n",
    "fig, ax = plt.subplots(figsize=(12, 7))\n",
    "colors = sns.color_palette('Set2', n_colors=len(region_counts))\n",
    "\n",
    "bars = ax.barh(region_counts.index, region_counts.values, color=colors, height=0.65)\n",
    "\n",
    "# Add count labels\n",
    "for bar, count in zip(bars, region_counts.values):\n",
    "    ax.text(bar.get_width() + 0.5, bar.get_y() + bar.get_height()/2,\n",
    "            str(count), va='center', ha='left', fontsize=13, fontweight='bold')\n",
    "\n",
    "ax.set_xlabel('Number of Countries', fontsize=13)\n",
    "ax.set_title('Distribution of Countries by World Bank Region', fontsize=16, fontweight='bold')\n",
    "ax.set_xlim(0, region_counts.max() * 1.15)\n",
    "\n",
    "plt.tight_layout()\n",
    "plt.show()"
])

md([
    "### 4.2 Histogram: Distribution of Country Populations (2024)\n",
    "\n",
    "This is a **histogram with KDE overlay** showing the distribution of population sizes across countries.  \n",
    "A **log scale** is used because populations range from thousands (e.g., Tuvalu) to over a billion (India, China)."
])

code([
    "pop_2024 = countries['2024'].dropna()\n",
    "log_pop = np.log10(pop_2024)\n",
    "\n",
    "fig, ax = plt.subplots(figsize=(12, 7))\n",
    "\n",
    "# Histogram\n",
    "ax.hist(log_pop, bins=30, color='#6C63FF', edgecolor='white', alpha=0.85, label='Count')\n",
    "\n",
    "# KDE overlay\n",
    "kde_x = np.linspace(log_pop.min(), log_pop.max(), 300)\n",
    "kde = gaussian_kde(log_pop)\n",
    "kde_y = kde(kde_x)\n",
    "bin_width = (log_pop.max() - log_pop.min()) / 30\n",
    "kde_y_scaled = kde_y * len(log_pop) * bin_width\n",
    "ax.plot(kde_x, kde_y_scaled, color='#FF6584', linewidth=2.5, label='Density Estimate')\n",
    "ax.fill_between(kde_x, kde_y_scaled, alpha=0.15, color='#FF6584')\n",
    "\n",
    "# Format x-axis\n",
    "def fmt_pop(x, _):\n",
    "    val = 10 ** x\n",
    "    if val >= 1e9: return f'{val/1e9:.0f}B'\n",
    "    elif val >= 1e6: return f'{val/1e6:.0f}M'\n",
    "    elif val >= 1e3: return f'{val/1e3:.0f}K'\n",
    "    else: return f'{val:.0f}'\n",
    "\n",
    "ax.xaxis.set_major_formatter(ticker.FuncFormatter(fmt_pop))\n",
    "ax.set_xlabel('Population (log scale)', fontsize=13)\n",
    "ax.set_ylabel('Number of Countries', fontsize=13)\n",
    "ax.set_title('Distribution of Country Populations (2024)', fontsize=16, fontweight='bold')\n",
    "ax.legend(fontsize=11)\n",
    "\n",
    "plt.tight_layout()\n",
    "plt.show()"
])

md("### 4.3 Bar Chart: Top 15 Most Populated Countries (2024)")

code([
    "top15 = countries.nlargest(15, '2024')[['Country Name', '2024', 'Region']].sort_values('2024', ascending=True)\n",
    "\n",
    "fig, ax = plt.subplots(figsize=(12, 8))\n",
    "colors = [plt.cm.cool(i/15) for i in range(15)]\n",
    "\n",
    "bars = ax.barh(top15['Country Name'], top15['2024'], color=colors, height=0.7)\n",
    "\n",
    "for bar, val in zip(bars, top15['2024']):\n",
    "    label = f'{val/1e9:.2f}B' if val >= 1e9 else f'{val/1e6:.0f}M'\n",
    "    ax.text(bar.get_width() + top15['2024'].max()*0.01,\n",
    "            bar.get_y() + bar.get_height()/2,\n",
    "            label, va='center', ha='left', fontsize=11, fontweight='bold')\n",
    "\n",
    "ax.set_xlabel('Population', fontsize=13)\n",
    "ax.set_title('Top 15 Most Populated Countries (2024)', fontsize=16, fontweight='bold')\n",
    "ax.xaxis.set_major_formatter(ticker.FuncFormatter(\n",
    "    lambda x, _: f'{x/1e9:.1f}B' if x >= 1e9 else f'{x/1e6:.0f}M'\n",
    "))\n",
    "ax.set_xlim(0, top15['2024'].max() * 1.18)\n",
    "\n",
    "plt.tight_layout()\n",
    "plt.show()"
])

md("### 4.4 Bar Chart: Total Population by Income Group (2024)")

code([
    "income_pop = (\n",
    "    countries.dropna(subset=['IncomeGroup'])\n",
    "    .groupby('IncomeGroup')['2024']\n",
    "    .sum()\n",
    "    .sort_values(ascending=True)\n",
    ")\n",
    "\n",
    "fig, ax = plt.subplots(figsize=(12, 6))\n",
    "palette = ['#43E97B', '#FFD93D', '#4FC3F7', '#FF6584']\n",
    "\n",
    "bars = ax.barh(income_pop.index, income_pop.values, color=palette[:len(income_pop)], height=0.55)\n",
    "\n",
    "for bar, val in zip(bars, income_pop.values):\n",
    "    ax.text(bar.get_width() + income_pop.max()*0.01,\n",
    "            bar.get_y() + bar.get_height()/2,\n",
    "            f'{val/1e9:.2f}B', va='center', ha='left', fontsize=12, fontweight='bold')\n",
    "\n",
    "ax.set_xlabel('Total Population', fontsize=13)\n",
    "ax.set_title('Total Population by Income Group (2024)', fontsize=16, fontweight='bold')\n",
    "ax.xaxis.set_major_formatter(ticker.FuncFormatter(lambda x, _: f'{x/1e9:.1f}B'))\n",
    "ax.set_xlim(0, income_pop.max() * 1.18)\n",
    "\n",
    "plt.tight_layout()\n",
    "plt.show()"
])

md("### 4.5 Line Chart: World Population Growth (1960 - 2024)")

code([
    "year_cols = [str(y) for y in range(1960, 2025)]\n",
    "world_pop = countries[year_cols].sum()\n",
    "years = list(range(1960, 2025))\n",
    "\n",
    "fig, ax = plt.subplots(figsize=(14, 7))\n",
    "\n",
    "ax.fill_between(years, world_pop.values, alpha=0.2, color='#6C63FF')\n",
    "ax.plot(years, world_pop.values, color='#6C63FF', linewidth=2.5)\n",
    "\n",
    "# Mark key milestones\n",
    "milestones = {1960: '3.03B', 1975: '4.09B', 1987: '5.05B',\n",
    "              1999: '6.01B', 2011: '7.00B', 2024: f'{world_pop.iloc[-1]/1e9:.2f}B'}\n",
    "\n",
    "for yr, label in milestones.items():\n",
    "    idx = yr - 1960\n",
    "    ax.plot(yr, world_pop.iloc[idx], 'o', color='#FF6584', markersize=7)\n",
    "    ax.annotate(label, (yr, world_pop.iloc[idx]),\n",
    "                textcoords='offset points', xytext=(0, 14),\n",
    "                ha='center', fontsize=9, fontweight='bold', color='#FF6584')\n",
    "\n",
    "ax.set_xlabel('Year', fontsize=13)\n",
    "ax.set_ylabel('World Population', fontsize=13)\n",
    "ax.set_title('World Population Growth (1960 - 2024)', fontsize=16, fontweight='bold')\n",
    "ax.yaxis.set_major_formatter(ticker.FuncFormatter(lambda x, _: f'{x/1e9:.1f}B'))\n",
    "\n",
    "plt.tight_layout()\n",
    "plt.show()"
])

md([
    "## 5. Key Findings\n",
    "\n",
    "1. **Sub-Saharan Africa** has the highest number of countries among all World Bank regions, while **North America** has the fewest.\n",
    "\n",
    "2. **Population sizes are highly skewed** - most countries have relatively small populations (under 50M), while a handful of giants (India, China, USA) dominate globally.\n",
    "\n",
    "3. **India** has surpassed **China** as the world's most populated country as of 2024.\n",
    "\n",
    "4. **Lower-middle-income** countries hold the largest share of the world's population, followed by upper-middle-income countries.\n",
    "\n",
    "5. The world population has more than **doubled** since 1960 (from ~3B to ~8B).\n",
    "\n",
    "---\n",
    "*Dataset Source: World Bank - SP.POP.TOTL*"
])

# ─── Write notebook ──────────────────────────────────────────────────────────

notebook = {
    "nbformat": 4,
    "nbformat_minor": 5,
    "metadata": {
        "kernelspec": {
            "display_name": "Python 3",
            "language": "python",
            "name": "python3",
        },
        "language_info": {
            "name": "python",
            "version": "3.14.0",
        },
    },
    "cells": cells,
}

with open("task1_visualization.ipynb", "w", encoding="utf-8") as f:
    json.dump(notebook, f, indent=1, ensure_ascii=False)

print("Notebook created: task1_visualization.ipynb")
