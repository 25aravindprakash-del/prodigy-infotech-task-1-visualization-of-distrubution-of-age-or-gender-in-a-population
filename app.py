"""
PRODIGY INFOTECH — Task 1: Interactive Population Dashboard
Run with:  streamlit run app.py
"""

import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go

# ──────────────────────────────────────────────────────────────────────────────
# PAGE CONFIG
# ──────────────────────────────────────────────────────────────────────────────

st.set_page_config(
    page_title="Population Distribution Dashboard",
    page_icon="🌍",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ──────────────────────────────────────────────────────────────────────────────
# CUSTOM CSS
# ──────────────────────────────────────────────────────────────────────────────

st.markdown(
    """
<style>
    /* Main background */
    .stApp {
        background: linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 50%, #16213E 100%);
    }

    /* Sidebar */
    section[data-testid="stSidebar"] {
        background: linear-gradient(180deg, #1A1A2E 0%, #0F0F1A 100%);
        border-right: 1px solid #2A2A3E;
    }

    /* Metric cards */
    [data-testid="stMetric"] {
        background: rgba(108, 99, 255, 0.08);
        border: 1px solid rgba(108, 99, 255, 0.25);
        border-radius: 12px;
        padding: 16px;
        backdrop-filter: blur(10px);
    }
    [data-testid="stMetricValue"] {
        font-size: 1.6rem !important;
        color: #6C63FF !important;
    }

    /* Headers */
    h1, h2, h3 {
        color: #E0E0E0 !important;
    }
    h1 {
        background: linear-gradient(90deg, #6C63FF, #FF6584);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-weight: 800 !important;
    }

    /* Divider */
    hr {
        border-color: #2A2A3E !important;
    }
</style>
""",
    unsafe_allow_html=True,
)

# ──────────────────────────────────────────────────────────────────────────────
# DATA LOADING (cached)
# ──────────────────────────────────────────────────────────────────────────────

DATA_FILE = "API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv"
METADATA_FILE = "Metadata_Country_API_SP.POP.TOTL_DS2_en_csv_v2_38144.csv"


@st.cache_data
def load_data():
    df = pd.read_csv(DATA_FILE, skiprows=4)
    meta = pd.read_csv(METADATA_FILE)
    df = df.merge(
        meta[["Country Code", "Region", "IncomeGroup", "TableName"]],
        on="Country Code",
        how="left",
    )
    countries = df.dropna(subset=["Region"]).copy()
    if "Unnamed: 69" in countries.columns:
        countries = countries.drop(columns=["Unnamed: 69"])
    return countries


df = load_data()

YEAR_COLS = [str(y) for y in range(1960, 2025)]
REGIONS = sorted(df["Region"].dropna().unique().tolist())
INCOME_GROUPS = sorted(df["IncomeGroup"].dropna().unique().tolist())

# ──────────────────────────────────────────────────────────────────────────────
# SIDEBAR
# ──────────────────────────────────────────────────────────────────────────────

with st.sidebar:
    st.markdown("## 🌍 Dashboard Controls")
    st.markdown("---")

    selected_year = st.slider(
        "📅 Select Year",
        min_value=1960,
        max_value=2024,
        value=2024,
        step=1,
    )

    st.markdown("---")

    selected_regions = st.multiselect(
        "🗺️ Filter by Region",
        options=REGIONS,
        default=REGIONS,
    )

    selected_income = st.multiselect(
        "💰 Filter by Income Group",
        options=INCOME_GROUPS,
        default=INCOME_GROUPS,
    )

    st.markdown("---")

    top_n = st.slider("🏆 Top N Countries", min_value=5, max_value=30, value=15)

# ──────────────────────────────────────────────────────────────────────────────
# FILTER DATA
# ──────────────────────────────────────────────────────────────────────────────

year_str = str(selected_year)
filtered = df[
    (df["Region"].isin(selected_regions))
    & (df["IncomeGroup"].isin(selected_income))
].copy()

# ──────────────────────────────────────────────────────────────────────────────
# HEADER
# ──────────────────────────────────────────────────────────────────────────────

st.markdown("# 🌍 World Population Distribution Dashboard")
st.markdown(
    f"*Prodigy InfoTech — Task 1 · Analyzing **{len(filtered)}** countries in **{selected_year}***"
)
st.markdown("---")

# ──────────────────────────────────────────────────────────────────────────────
# KPI CARDS
# ──────────────────────────────────────────────────────────────────────────────

total_pop = filtered[year_str].sum()
avg_pop = filtered[year_str].mean()
max_pop_country = filtered.loc[filtered[year_str].idxmax(), "Country Name"] if len(filtered) > 0 else "N/A"
max_pop_val = filtered[year_str].max() if len(filtered) > 0 else 0

col1, col2, col3, col4 = st.columns(4)

with col1:
    st.metric("🌐 Total Population", f"{total_pop / 1e9:.2f}B")
with col2:
    st.metric("📊 Average Population", f"{avg_pop / 1e6:.1f}M")
with col3:
    st.metric("🏆 Most Populated", max_pop_country)
with col4:
    st.metric("👥 Largest Population", f"{max_pop_val / 1e9:.2f}B")

st.markdown("---")

# ──────────────────────────────────────────────────────────────────────────────
# CHARTS ROW 1
# ──────────────────────────────────────────────────────────────────────────────

left, right = st.columns(2)

# -- Chart 1: Countries by Region (Bar Chart) --
with left:
    st.markdown("### 📊 Countries by Region")
    region_counts = filtered["Region"].value_counts().reset_index()
    region_counts.columns = ["Region", "Count"]

    fig1 = px.bar(
        region_counts,
        x="Count",
        y="Region",
        orientation="h",
        color="Region",
        color_discrete_sequence=px.colors.qualitative.Set2,
        text="Count",
    )
    fig1.update_layout(
        plot_bgcolor="rgba(26,26,46,0.8)",
        paper_bgcolor="rgba(0,0,0,0)",
        font_color="#E0E0E0",
        showlegend=False,
        height=400,
        margin=dict(l=20, r=20, t=10, b=20),
        xaxis=dict(gridcolor="#2A2A3E"),
        yaxis=dict(gridcolor="#2A2A3E"),
    )
    fig1.update_traces(textposition="outside")
    st.plotly_chart(fig1, use_container_width=True)

# -- Chart 2: Population Histogram --
with right:
    st.markdown(f"### 📈 Population Distribution ({selected_year})")
    pop_data = filtered[year_str].dropna()
    log_pop = np.log10(pop_data.replace(0, np.nan).dropna())

    fig2 = px.histogram(
        x=log_pop,
        nbins=25,
        color_discrete_sequence=["#6C63FF"],
        labels={"x": "Population (log₁₀ scale)", "count": "Countries"},
    )
    fig2.update_layout(
        plot_bgcolor="rgba(26,26,46,0.8)",
        paper_bgcolor="rgba(0,0,0,0)",
        font_color="#E0E0E0",
        height=400,
        margin=dict(l=20, r=20, t=10, b=20),
        xaxis=dict(gridcolor="#2A2A3E"),
        yaxis=dict(gridcolor="#2A2A3E"),
        bargap=0.05,
    )
    st.plotly_chart(fig2, use_container_width=True)

# ──────────────────────────────────────────────────────────────────────────────
# CHARTS ROW 2
# ──────────────────────────────────────────────────────────────────────────────

left2, right2 = st.columns(2)

# -- Chart 3: Top N Countries --
with left2:
    st.markdown(f"### 🏆 Top {top_n} Most Populated Countries ({selected_year})")
    top = filtered.nlargest(top_n, year_str)[["Country Name", year_str, "Region"]].copy()
    top = top.sort_values(year_str, ascending=True)

    fig3 = px.bar(
        top,
        x=year_str,
        y="Country Name",
        orientation="h",
        color="Region",
        color_discrete_sequence=px.colors.qualitative.Set2,
    )
    fig3.update_layout(
        plot_bgcolor="rgba(26,26,46,0.8)",
        paper_bgcolor="rgba(0,0,0,0)",
        font_color="#E0E0E0",
        height=500,
        margin=dict(l=20, r=20, t=10, b=20),
        xaxis=dict(gridcolor="#2A2A3E", title="Population"),
        yaxis=dict(gridcolor="#2A2A3E"),
        legend=dict(bgcolor="rgba(0,0,0,0)", font=dict(size=10)),
    )
    st.plotly_chart(fig3, use_container_width=True)

# -- Chart 4: Population by Income Group --
with right2:
    st.markdown(f"### 💰 Population by Income Group ({selected_year})")
    income_pop = (
        filtered.dropna(subset=["IncomeGroup"])
        .groupby("IncomeGroup")[year_str]
        .sum()
        .reset_index()
    )

    fig4 = px.pie(
        income_pop,
        values=year_str,
        names="IncomeGroup",
        color_discrete_sequence=["#43E97B", "#FFD93D", "#4FC3F7", "#FF6584"],
        hole=0.45,
    )
    fig4.update_layout(
        plot_bgcolor="rgba(26,26,46,0.8)",
        paper_bgcolor="rgba(0,0,0,0)",
        font_color="#E0E0E0",
        height=500,
        margin=dict(l=20, r=20, t=10, b=20),
        legend=dict(bgcolor="rgba(0,0,0,0)"),
    )
    fig4.update_traces(textinfo="label+percent", textfont_size=12)
    st.plotly_chart(fig4, use_container_width=True)

# ──────────────────────────────────────────────────────────────────────────────
# CHART: World Population Growth Timeline
# ──────────────────────────────────────────────────────────────────────────────

st.markdown("---")
st.markdown("### 📈 World Population Growth Over Time (1960 – 2024)")

world_pop = filtered[YEAR_COLS].sum()
years = list(range(1960, 2025))

fig5 = go.Figure()
fig5.add_trace(
    go.Scatter(
        x=years,
        y=world_pop.values,
        fill="tozeroy",
        fillcolor="rgba(108, 99, 255, 0.15)",
        line=dict(color="#6C63FF", width=3),
        mode="lines",
        name="Population",
    )
)
# Highlight selected year
idx = selected_year - 1960
fig5.add_trace(
    go.Scatter(
        x=[selected_year],
        y=[world_pop.iloc[idx]],
        mode="markers+text",
        marker=dict(size=12, color="#FF6584", symbol="circle"),
        text=[f"{world_pop.iloc[idx] / 1e9:.2f}B"],
        textposition="top center",
        textfont=dict(color="#FF6584", size=14),
        name=f"Selected: {selected_year}",
    )
)

fig5.update_layout(
    plot_bgcolor="rgba(26,26,46,0.8)",
    paper_bgcolor="rgba(0,0,0,0)",
    font_color="#E0E0E0",
    height=450,
    margin=dict(l=40, r=20, t=10, b=40),
    xaxis=dict(gridcolor="#2A2A3E", title="Year"),
    yaxis=dict(gridcolor="#2A2A3E", title="Total Population"),
    legend=dict(bgcolor="rgba(0,0,0,0)"),
    hovermode="x unified",
)
st.plotly_chart(fig5, use_container_width=True)

# ──────────────────────────────────────────────────────────────────────────────
# FOOTER
# ──────────────────────────────────────────────────────────────────────────────

st.markdown("---")
st.markdown(
    """
<div style='text-align: center; color: #888; font-size: 0.85rem; padding: 1rem 0;'>
    <strong>Prodigy InfoTech</strong> — Data Science Internship · Task 1<br>
    Dataset: <a href='https://data.worldbank.org/indicator/SP.POP.TOTL'
    style='color: #6C63FF;'>World Bank Population Total (SP.POP.TOTL)</a>
</div>
""",
    unsafe_allow_html=True,
)
