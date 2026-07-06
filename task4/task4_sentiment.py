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

# Custom premium palette for sentiments
colors_sentiment = {
    'Positive': '#2ecc71', # Green
    'Negative': '#e74c3c', # Red
    'Neutral': '#3498db',  # Blue
    'Irrelevant': '#95a5a6' # Grey
}

def load_data():
    """Load the Twitter Entity Sentiment dataset."""
    print("=== Loading Dataset ===")
    data_path = os.path.join("task4", "data", "twitter_training.csv")
    if not os.path.exists(data_path):
        raise FileNotFoundError(f"Dataset not found at {data_path}")
    
    # Dataset has no headers
    df = pd.read_csv(data_path, header=None, names=['id', 'entity', 'sentiment', 'text'])
    print(f"Dataset Shape: {df.shape}")
    return df

def clean_data(df):
    """Clean the text column and sentiment labels."""
    print("=== Performing Data Cleaning ===")
    
    # 1. Drop rows with null text
    initial_len = len(df)
    df.dropna(subset=['text'], inplace=True)
    print(f"-> Dropped {initial_len - len(df)} rows with missing text.")
    
    # 2. Clean sentiment values (strip whitespace and correct capitalization)
    df['sentiment'] = df['sentiment'].str.strip()
    
    # Check duplicate rows
    dupes = df.duplicated().sum()
    df.drop_duplicates(inplace=True)
    print(f"-> Removed {dupes} duplicate rows.")
    
    return df

def analyze_and_plot(df):
    """Perform sentiment analysis and save plots."""
    print("=== Analyzing Sentiment & Generating Plots ===")
    plots_dir = os.path.join("task4", "plots")
    os.makedirs(plots_dir, exist_ok=True)
    
    # 1. Overall Sentiment Distribution
    plt.figure(figsize=(8, 5))
    sentiment_counts = df['sentiment'].value_counts()
    ax = sns.countplot(
        x='sentiment', 
        data=df, 
        order=sentiment_counts.index, 
        palette=[colors_sentiment[cat] for cat in sentiment_counts.index],
        hue='sentiment',
        legend=False
    )
    plt.title('Overall Twitter Sentiment Distribution')
    plt.xlabel('Sentiment Category')
    plt.ylabel('Count')
    
    for p in ax.patches:
        height = p.get_height()
        ax.annotate(f'{int(height)}', (p.get_x() + p.get_width() / 2., height + 300),
                    ha='center', va='center', xytext=(0, 5), textcoords='offset points', fontsize=11, fontweight='bold')
    
    plt.savefig(os.path.join(plots_dir, "01_overall_sentiment.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 2. Sentiment Breakdown for Top 5 Entities
    top_entities = df['entity'].value_counts().head(5).index.tolist()
    df_top = df[df['entity'].isin(top_entities)]
    
    plt.figure(figsize=(12, 7))
    # Pivot for stacked bar plot
    pivot_df = df_top.groupby(['entity', 'sentiment']).size().unstack(fill_value=0)
    # Reorder columns to align with colors
    pivot_df = pivot_df[['Positive', 'Negative', 'Neutral', 'Irrelevant']]
    
    pivot_df.plot(kind='bar', stacked=True, color=[colors_sentiment[c] for c in pivot_df.columns], width=0.7, ax=plt.gca())
    plt.title('Sentiment Distribution for Top 5 Most Mentioned Entities')
    plt.xlabel('Brand / Entity')
    plt.ylabel('Tweet Count')
    plt.xticks(rotation=45)
    plt.legend(title='Sentiment')
    
    plt.savefig(os.path.join(plots_dir, "02_entity_sentiment_breakdown.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 3. Sentiment Comparison for Specific Tech & Gaming Brands
    selected_brands = ['Microsoft', 'Google', 'PlayStation5(PS5)', 'Fortnite']
    df_brands = df[df['entity'].isin(selected_brands)]
    
    plt.figure(figsize=(14, 7))
    ax = sns.countplot(
        x='entity', 
        hue='sentiment', 
        data=df_brands, 
        palette=[colors_sentiment[c] for c in ['Positive', 'Negative', 'Neutral', 'Irrelevant']],
        hue_order=['Positive', 'Negative', 'Neutral', 'Irrelevant']
    )
    plt.title('Sentiment Comparison Across Selected Tech & Gaming Brands')
    plt.xlabel('Brand')
    plt.ylabel('Tweet Count')
    plt.xticks(rotation=0)
    plt.legend(title='Sentiment', loc='upper right')
    
    # Annotate counts
    for p in ax.patches:
        height = p.get_height()
        if height > 0:
            ax.annotate(f'{int(height)}', (p.get_x() + p.get_width() / 2., height + 15),
                        ha='center', va='center', xytext=(0, 5), textcoords='offset points', fontsize=9, fontweight='bold')
            
    plt.savefig(os.path.join(plots_dir, "03_brand_sentiment_comparison.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    print(f"-> Saved 3 plots to {plots_dir}/")
    
    # Compute stats for website integration
    total_tweets = len(df)
    pos_pct = (df['sentiment'] == 'Positive').sum() / total_tweets * 100
    neg_pct = (df['sentiment'] == 'Negative').sum() / total_tweets * 100
    neu_pct = (df['sentiment'] == 'Neutral').sum() / total_tweets * 100
    irr_pct = (df['sentiment'] == 'Irrelevant').sum() / total_tweets * 100
    
    print("\n=== Key Sentiment Analysis Findings ===")
    print(f"Total Cleaned Tweets: {total_tweets}")
    print(f"Positive Sentiment  : {pos_pct:.2f}%")
    print(f"Negative Sentiment  : {neg_pct:.2f}%")
    print(f"Neutral Sentiment   : {neu_pct:.2f}%")
    print(f"Irrelevant Sentiment: {irr_pct:.2f}%")
    
    # Identify most positive and negative brands
    brand_stats = df.groupby(['entity', 'sentiment']).size().unstack(fill_value=0)
    brand_stats['Total'] = brand_stats.sum(axis=1)
    # Filter brands with at least 500 tweets to avoid small sample sizes
    brand_stats_filtered = brand_stats[brand_stats['Total'] >= 500].copy()
    brand_stats_filtered['Positive_Pct'] = brand_stats_filtered['Positive'] / brand_stats_filtered['Total'] * 100
    brand_stats_filtered['Negative_Pct'] = brand_stats_filtered['Negative'] / brand_stats_filtered['Total'] * 100
    
    most_pos = brand_stats_filtered['Positive_Pct'].idxmax()
    most_pos_val = brand_stats_filtered['Positive_Pct'].max()
    most_neg = brand_stats_filtered['Negative_Pct'].idxmax()
    most_neg_val = brand_stats_filtered['Negative_Pct'].max()
    
    print(f"Most Positive Brand: {most_pos} ({most_pos_val:.2f}% Positive)")
    print(f"Most Negative Brand: {most_neg} ({most_neg_val:.2f}% Negative)")
    print("========================================\n")

def main():
    df = load_data()
    df_cleaned = clean_data(df)
    analyze_and_plot(df_cleaned)

if __name__ == "__main__":
    main()
