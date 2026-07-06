"""
PRODIGY INFOTECH - Data Science Internship
Task 1: Visualization of Distribution of Age or Gender in a Population

This script loads the World Bank Population dataset, cleans it,
and generates bar charts and histograms to visualize the distribution
of population across countries and regions.

Dataset Source: https://data.worldbank.org/indicator/SP.POP.TOTL
"""

import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.ticker as ticker
import seaborn as sns
import numpy as np
import os

# ──────────────────────────────────────────────────────────────────────────────
# CONFIGURATION
# ──────────────────────────────────────────────────────────────────────────────

DATA_FILE = "API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv"
METADATA_FILE = "Metadata_Country_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv"
OUTPUT_DIR = "plots"
YEAR = "2024"  # Most recent year with data

# Premium color palette
COLORS = {
    "primary": "#6C63FF",
    "secondary": "#FF6584",
    "accent": "#43E97B",
    "dark_bg": "#0F0F1A",
    "card_bg": "#1A1A2E",
    "text": "#E0E0E0",
    "grid": "#2A2A3E",
    "palette": ["#6C63FF", "#FF6584", "#43E97B", "#FFD93D", "#4FC3F7",
                "#FF8A65", "#CE93D8", "#80CBC4"],
}

# Set global plot style
plt.rcParams.update({
    "figure.facecolor": COLORS["dark_bg"],
    "axes.facecolor": COLORS["card_bg"],
    "axes.edgecolor": COLORS["grid"],
    "axes.labelcolor": COLORS["text"],
    "text.color": COLORS["text"],
    "xtick.color": COLORS["text"],
    "ytick.color": COLORS["text"],
    "grid.color": COLORS["grid"],
    "grid.alpha": 0.4,
    "font.family": "sans-serif",
    "font.size": 11,
})

# ──────────────────────────────────────────────────────────────────────────────
# DATA LOADING & CLEANING
# ──────────────────────────────────────────────────────────────────────────────


def load_and_clean_data():
    """Load the World Bank population data and metadata, merge, and clean."""

    # Load main population data (first 4 rows are headers/metadata)
    df = pd.read_csv(DATA_FILE, skiprows=4)

    # Load country metadata (contains Region and IncomeGroup)
    meta = pd.read_csv(METADATA_FILE)

    # Merge on Country Code
    df = df.merge(
        meta[["Country Code", "Region", "IncomeGroup", "TableName"]],
        on="Country Code",
        how="left",
    )

    # Filter to only actual countries (drop regional aggregates)
    # Regional aggregates have NaN in the 'Region' column
    countries = df.dropna(subset=["Region"]).copy()

    # Drop the trailing empty column
    if "Unnamed: 69" in countries.columns:
        countries = countries.drop(columns=["Unnamed: 69"])

    print(f"[OK] Loaded {len(countries)} countries with population data.")
    print(f"     Regions: {countries['Region'].nunique()}")
    print(f"     Income Groups: {countries['IncomeGroup'].nunique()}")

    return countries


# ──────────────────────────────────────────────────────────────────────────────
# PLOT 1: BAR CHART — Distribution of Countries by Region
# ──────────────────────────────────────────────────────────────────────────────


def plot_countries_by_region(df):
    """
    Bar chart showing the count of countries in each World Bank region.
    This visualizes the distribution of a categorical variable (Region).
    """
    region_counts = df["Region"].value_counts().sort_values(ascending=True)

    fig, ax = plt.subplots(figsize=(12, 7))

    bars = ax.barh(
        region_counts.index,
        region_counts.values,
        color=COLORS["palette"][: len(region_counts)],
        edgecolor="none",
        height=0.65,
        zorder=3,
    )

    # Add count labels on bars
    for bar, count in zip(bars, region_counts.values):
        ax.text(
            bar.get_width() + 0.5,
            bar.get_y() + bar.get_height() / 2,
            str(count),
            va="center",
            ha="left",
            fontsize=13,
            fontweight="bold",
            color=COLORS["text"],
        )

    ax.set_xlabel("Number of Countries", fontsize=13, labelpad=10)
    ax.set_title(
        "Distribution of Countries by World Bank Region",
        fontsize=17,
        fontweight="bold",
        pad=20,
        color="white",
    )
    ax.grid(axis="x", linestyle="--", alpha=0.3)
    ax.set_xlim(0, region_counts.max() * 1.15)
    ax.tick_params(axis="y", labelsize=11)

    plt.tight_layout()
    filepath = os.path.join(OUTPUT_DIR, "01_countries_by_region.png")
    fig.savefig(filepath, dpi=200, bbox_inches="tight")
    print(f"[SAVED] {filepath}")
    plt.close(fig)


# ──────────────────────────────────────────────────────────────────────────────
# PLOT 2: HISTOGRAM — Distribution of Population (2024)
# ──────────────────────────────────────────────────────────────────────────────


def plot_population_histogram(df):
    """
    Histogram + KDE showing the distribution of country populations.
    Uses log scale because population sizes span several orders of magnitude.
    """
    pop = df[YEAR].dropna()

    fig, ax = plt.subplots(figsize=(12, 7))

    # Log-transform for better visualization
    log_pop = np.log10(pop)

    ax.hist(
        log_pop,
        bins=30,
        color=COLORS["primary"],
        edgecolor=COLORS["dark_bg"],
        alpha=0.85,
        zorder=3,
        label="Count",
    )

    # Overlay KDE
    kde_x = np.linspace(log_pop.min(), log_pop.max(), 300)
    from scipy.stats import gaussian_kde
    kde = gaussian_kde(log_pop)
    kde_y = kde(kde_x)
    # Scale KDE to histogram height
    bin_width = (log_pop.max() - log_pop.min()) / 30
    kde_y_scaled = kde_y * len(log_pop) * bin_width

    ax.plot(kde_x, kde_y_scaled, color=COLORS["secondary"], linewidth=2.5,
            label="Density Estimate", zorder=4)
    ax.fill_between(kde_x, kde_y_scaled, alpha=0.15,
                     color=COLORS["secondary"], zorder=2)

    # Format x-axis to show actual population values
    def fmt_pop(x, _):
        val = 10 ** x
        if val >= 1e9:
            return f"{val / 1e9:.0f}B"
        elif val >= 1e6:
            return f"{val / 1e6:.0f}M"
        elif val >= 1e3:
            return f"{val / 1e3:.0f}K"
        else:
            return f"{val:.0f}"

    ax.xaxis.set_major_formatter(ticker.FuncFormatter(fmt_pop))

    ax.set_xlabel("Population (log scale)", fontsize=13, labelpad=10)
    ax.set_ylabel("Number of Countries", fontsize=13, labelpad=10)
    ax.set_title(
        f"Distribution of Country Populations ({YEAR})",
        fontsize=17,
        fontweight="bold",
        pad=20,
        color="white",
    )
    ax.legend(fontsize=11, framealpha=0.3, edgecolor=COLORS["grid"])
    ax.grid(axis="y", linestyle="--", alpha=0.3)

    plt.tight_layout()
    filepath = os.path.join(OUTPUT_DIR, "02_population_histogram.png")
    fig.savefig(filepath, dpi=200, bbox_inches="tight")
    print(f"[SAVED] {filepath}")
    plt.close(fig)


# ──────────────────────────────────────────────────────────────────────────────
# PLOT 3: BAR CHART — Top 15 Most Populated Countries
# ──────────────────────────────────────────────────────────────────────────────


def plot_top_countries(df, n=15):
    """
    Horizontal bar chart of the top N most populated countries.
    """
    top = df.nlargest(n, YEAR)[["Country Name", YEAR]].sort_values(
        YEAR, ascending=True
    )

    fig, ax = plt.subplots(figsize=(12, 8))

    import matplotlib
    cmap = matplotlib.colormaps["cool"]
    colors = [cmap(i / n) for i in range(n)]

    bars = ax.barh(
        top["Country Name"],
        top[YEAR],
        color=colors,
        edgecolor="none",
        height=0.7,
        zorder=3,
    )

    # Add population labels
    for bar, val in zip(bars, top[YEAR]):
        label = f"{val / 1e9:.2f}B" if val >= 1e9 else f"{val / 1e6:.0f}M"
        ax.text(
            bar.get_width() + top[YEAR].max() * 0.01,
            bar.get_y() + bar.get_height() / 2,
            label,
            va="center",
            ha="left",
            fontsize=11,
            fontweight="bold",
            color=COLORS["text"],
        )

    ax.set_xlabel("Population", fontsize=13, labelpad=10)
    ax.set_title(
        f"Top {n} Most Populated Countries ({YEAR})",
        fontsize=17,
        fontweight="bold",
        pad=20,
        color="white",
    )
    ax.xaxis.set_major_formatter(
        ticker.FuncFormatter(lambda x, _: f"{x / 1e9:.1f}B" if x >= 1e9 else f"{x / 1e6:.0f}M")
    )
    ax.grid(axis="x", linestyle="--", alpha=0.3)
    ax.set_xlim(0, top[YEAR].max() * 1.18)

    plt.tight_layout()
    filepath = os.path.join(OUTPUT_DIR, "03_top_countries.png")
    fig.savefig(filepath, dpi=200, bbox_inches="tight")
    print(f"[SAVED] {filepath}")
    plt.close(fig)


# ──────────────────────────────────────────────────────────────────────────────
# PLOT 4: BAR CHART — Distribution of Countries by Income Group
# ──────────────────────────────────────────────────────────────────────────────


def plot_income_group_distribution(df):
    """
    Bar chart showing population distribution across World Bank income groups.
    """
    income = (
        df.dropna(subset=["IncomeGroup"])
        .groupby("IncomeGroup")[YEAR]
        .sum()
        .sort_values(ascending=True)
    )

    fig, ax = plt.subplots(figsize=(12, 6))

    palette = [COLORS["accent"], COLORS["palette"][3],
               COLORS["palette"][4], COLORS["secondary"]]

    bars = ax.barh(
        income.index,
        income.values,
        color=palette[: len(income)],
        edgecolor="none",
        height=0.55,
        zorder=3,
    )

    for bar, val in zip(bars, income.values):
        label = f"{val / 1e9:.2f}B"
        ax.text(
            bar.get_width() + income.max() * 0.01,
            bar.get_y() + bar.get_height() / 2,
            label,
            va="center",
            ha="left",
            fontsize=12,
            fontweight="bold",
            color=COLORS["text"],
        )

    ax.set_xlabel("Total Population", fontsize=13, labelpad=10)
    ax.set_title(
        f"Total Population by Income Group ({YEAR})",
        fontsize=17,
        fontweight="bold",
        pad=20,
        color="white",
    )
    ax.xaxis.set_major_formatter(
        ticker.FuncFormatter(lambda x, _: f"{x / 1e9:.1f}B")
    )
    ax.grid(axis="x", linestyle="--", alpha=0.3)
    ax.set_xlim(0, income.max() * 1.18)

    plt.tight_layout()
    filepath = os.path.join(OUTPUT_DIR, "04_income_group_population.png")
    fig.savefig(filepath, dpi=200, bbox_inches="tight")
    print(f"[SAVED] {filepath}")
    plt.close(fig)


# ──────────────────────────────────────────────────────────────────────────────
# PLOT 5: LINE CHART — World Population Growth Over Time
# ──────────────────────────────────────────────────────────────────────────────


def plot_world_population_growth(df):
    """
    Line chart showing world population growth from 1960 to 2024.
    """
    year_cols = [str(y) for y in range(1960, 2025)]
    world_pop = df[year_cols].sum()

    fig, ax = plt.subplots(figsize=(14, 7))

    years = [int(y) for y in year_cols]

    # Gradient fill under line
    ax.fill_between(
        years,
        world_pop.values,
        alpha=0.15,
        color=COLORS["primary"],
        zorder=2,
    )
    ax.plot(
        years,
        world_pop.values,
        color=COLORS["primary"],
        linewidth=2.5,
        zorder=3,
    )

    # Highlight key milestones
    milestones = {
        1960: "3.03B",
        1975: "4.09B",
        1987: "5.05B",
        1999: "6.01B",
        2011: "7.00B",
        2022: "7.95B",
        2024: f"{world_pop.iloc[-1] / 1e9:.2f}B",
    }
    for yr, label in milestones.items():
        idx = yr - 1960
        if idx < len(world_pop):
            ax.plot(yr, world_pop.iloc[idx], "o", color=COLORS["secondary"],
                    markersize=7, zorder=5)
            offset_y = world_pop.iloc[idx] * 0.03
            ax.annotate(
                label,
                (yr, world_pop.iloc[idx]),
                textcoords="offset points",
                xytext=(0, 14),
                ha="center",
                fontsize=9,
                fontweight="bold",
                color=COLORS["secondary"],
            )

    ax.set_xlabel("Year", fontsize=13, labelpad=10)
    ax.set_ylabel("World Population", fontsize=13, labelpad=10)
    ax.set_title(
        "World Population Growth (1960 – 2024)",
        fontsize=17,
        fontweight="bold",
        pad=20,
        color="white",
    )
    ax.yaxis.set_major_formatter(
        ticker.FuncFormatter(lambda x, _: f"{x / 1e9:.1f}B")
    )
    ax.grid(axis="both", linestyle="--", alpha=0.3)

    plt.tight_layout()
    filepath = os.path.join(OUTPUT_DIR, "05_world_population_growth.png")
    fig.savefig(filepath, dpi=200, bbox_inches="tight")
    print(f"[SAVED] {filepath}")
    plt.close(fig)


# ──────────────────────────────────────────────────────────────────────────────
# MAIN
# ──────────────────────────────────────────────────────────────────────────────


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    print("=" * 60)
    print("  PRODIGY INFOTECH - Task 1: Population Visualization")
    print("=" * 60)
    print()

    df = load_and_clean_data()
    print()

    plot_countries_by_region(df)
    plot_population_histogram(df)
    plot_top_countries(df)
    plot_income_group_distribution(df)
    plot_world_population_growth(df)

    print()
    print("=" * 60)
    print("  [DONE] All plots saved to the 'plots/' directory!")
    print("=" * 60)


if __name__ == "__main__":
    main()
