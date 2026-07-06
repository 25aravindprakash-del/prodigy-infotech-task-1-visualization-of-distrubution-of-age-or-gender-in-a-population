import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# Set aesthetics for plots
sns.set_theme(style="whitegrid")
plt.rcParams.update({
    'figure.figsize': (10, 6),
    'axes.titlesize': 14,
    'axes.labelsize': 12,
    'xtick.labelsize': 10,
    'ytick.labelsize': 10,
    'legend.fontsize': 10
})

def load_data():
    """Load the Road Traffic Accident dataset."""
    print("=== Loading Dataset ===")
    data_path = os.path.join("task5", "data", "accident_data.csv")
    if not os.path.exists(data_path):
        raise FileNotFoundError(f"Dataset not found at {data_path}")
    
    df = pd.read_csv(data_path)
    print(f"Dataset Shape: {df.shape}")
    return df

def clean_data(df):
    """Clean the time and condition columns."""
    print("=== Performing Data Cleaning ===")
    
    # 1. Parse hour of day from Time string
    # Time is in H:M:S format. We handle any parsing errors.
    df['Hour'] = pd.to_datetime(df['Time'], format='%H:%M:%S', errors='coerce').dt.hour
    initial_len = len(df)
    df.dropna(subset=['Hour'], inplace=True)
    print(f"-> Parsed 'Hour' from 'Time'. Dropped {initial_len - len(df)} rows with invalid times.")
    df['Hour'] = df['Hour'].astype(int)
    
    # 2. Clean weather and road conditions categories
    df['Weather_conditions'] = df['Weather_conditions'].str.strip()
    df['Road_surface_conditions'] = df['Road_surface_conditions'].str.strip()
    df['Cause_of_accident'] = df['Cause_of_accident'].str.strip()
    df['Accident_severity'] = df['Accident_severity'].str.strip()
    
    # Check duplicate rows
    dupes = df.duplicated().sum()
    df.drop_duplicates(inplace=True)
    print(f"-> Removed {dupes} duplicate rows.")
    
    return df

def analyze_and_plot(df):
    """Perform exploratory analysis and save visualizations."""
    print("=== Analyzing Traffic Accidents & Generating Plots ===")
    plots_dir = os.path.join("task5", "plots")
    os.makedirs(plots_dir, exist_ok=True)
    
    # 1. Accidents by Hour of Day
    plt.figure(figsize=(10, 5))
    hourly_counts = df['Hour'].value_counts().sort_index()
    sns.lineplot(x=hourly_counts.index, y=hourly_counts.values, marker='o', linewidth=2.5, color='#3b82f6')
    plt.title('Accident Frequency by Hour of Day')
    plt.xlabel('Hour of Day (24h)')
    plt.ylabel('Accident Count')
    plt.xticks(range(0, 24))
    plt.savefig(os.path.join(plots_dir, "01_accidents_by_hour.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 2. Accidents by Weather Conditions
    plt.figure(figsize=(10, 5))
    weather_counts = df['Weather_conditions'].value_counts()
    # Filter out categories with extremely low frequencies for clean visual
    weather_counts = weather_counts[weather_counts > 5]
    ax = sns.barplot(x=weather_counts.values, y=weather_counts.index, hue=weather_counts.index, palette="viridis", legend=False)
    plt.title('Accident Count by Weather Conditions')
    plt.xlabel('Accident Count')
    plt.ylabel('Weather Condition')
    for p in ax.patches:
        width = p.get_width()
        if width > 0:
            ax.annotate(f'{int(width)}', (width + 10, p.get_y() + p.get_height() / 2.),
                        ha='left', va='center', fontsize=9, fontweight='bold')
    plt.savefig(os.path.join(plots_dir, "02_accidents_by_weather.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 3. Accidents by Road Surface Conditions
    plt.figure(figsize=(10, 5))
    road_counts = df['Road_surface_conditions'].value_counts()
    road_counts = road_counts[road_counts > 5]
    ax = sns.barplot(x=road_counts.values, y=road_counts.index, hue=road_counts.index, palette="magma", legend=False)
    plt.title('Accident Count by Road Surface Conditions')
    plt.xlabel('Accident Count')
    plt.ylabel('Road Conditions')
    for p in ax.patches:
        width = p.get_width()
        if width > 0:
            ax.annotate(f'{int(width)}', (width + 10, p.get_y() + p.get_height() / 2.),
                        ha='left', va='center', fontsize=9, fontweight='bold')
    plt.savefig(os.path.join(plots_dir, "03_accidents_by_road_conditions.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 4. Top 10 Contributing Factors (Cause of Accident)
    plt.figure(figsize=(12, 6))
    cause_counts = df['Cause_of_accident'].value_counts().head(10)
    ax = sns.barplot(x=cause_counts.values, y=cause_counts.index, hue=cause_counts.index, palette="rocket", legend=False)
    plt.title('Top 10 Causes of Road Accidents')
    plt.xlabel('Accident Count')
    plt.ylabel('Cause of Accident')
    for p in ax.patches:
        width = p.get_width()
        if width > 0:
            ax.annotate(f'{int(width)}', (width + 5, p.get_y() + p.get_height() / 2.),
                        ha='left', va='center', fontsize=9, fontweight='bold')
    plt.savefig(os.path.join(plots_dir, "04_accidents_by_cause.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    print(f"-> Saved 4 plots to {plots_dir}/")
    
    # Compute metrics for console output
    total_accidents = len(df)
    peak_hour = hourly_counts.idxmax()
    peak_count = hourly_counts.max()
    most_common_weather = weather_counts.idxmax()
    most_common_weather_pct = weather_counts.max() / total_accidents * 100
    most_common_road = road_counts.idxmax()
    most_common_road_pct = road_counts.max() / total_accidents * 100
    top_cause = cause_counts.index[0]
    
    print("\n=== Key Traffic Accident Findings ===")
    print(f"Total Accidents Analyzed  : {total_accidents}")
    print(f"Peak Hour of Accidents     : {peak_hour}:00 - {peak_hour}:59 ({peak_count} accidents)")
    print(f"Primary Weather Condition  : {most_common_weather} ({most_common_weather_pct:.2f}%)")
    print(f"Primary Road Surface Type  : {most_common_road} ({most_common_road_pct:.2f}%)")
    print(f"Primary Cause of Accident  : {top_cause}")
    print("======================================\n")

def main():
    df = load_data()
    df_cleaned = clean_data(df)
    analyze_and_plot(df_cleaned)

if __name__ == "__main__":
    main()
