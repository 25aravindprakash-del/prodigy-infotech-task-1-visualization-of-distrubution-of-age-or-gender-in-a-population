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

# Custom premium palette
colors_survival = ["#e74c3c", "#2ecc71"] # Red for Died, Green for Survived
colors_pclass = ["#3498db", "#9b59b6", "#e67e22"] # Blue, Purple, Orange

def load_data():
    """Load train and test datasets."""
    print("=== Loading Datasets ===")
    train_path = os.path.join("task2", "data", "train.csv")
    test_path = os.path.join("task2", "data", "test.csv")
    
    if not os.path.exists(train_path) or not os.path.exists(test_path):
        raise FileNotFoundError("Dataset files not found in task2/data/ directory.")
        
    train_df = pd.read_csv(train_path)
    test_df = pd.read_csv(test_path)
    
    print(f"Train Dataset Shape: {train_df.shape}")
    print(f"Test Dataset Shape: {test_df.shape}\n")
    return train_df, test_df

def inspect_data(df, name="Train"):
    """Print information about missing values and basic stats."""
    print(f"=== Inspecting {name} Dataset ===")
    print("\n--- Missing Values ---")
    missing = df.isnull().sum()
    missing_pct = 100 * df.isnull().sum() / len(df)
    missing_table = pd.concat([missing, missing_pct], axis=1, keys=['Total', 'Percentage'])
    print(missing_table[missing_table['Total'] > 0])
    
    print("\n--- Duplicated Rows ---")
    print(f"Duplicates: {df.duplicated().sum()}\n")

def clean_data(train_df, test_df):
    """Clean the data: handle missing values and duplicates."""
    print("=== Performing Data Cleaning ===")
    
    # 1. Handle Missing Values in 'Age' (Impute with Median from training set)
    age_median = train_df['Age'].median()
    train_df['Age'] = train_df['Age'].fillna(age_median)
    test_df['Age'] = test_df['Age'].fillna(age_median)
    print(f"-> Filled missing Age values with Median: {age_median}")
    
    # 2. Handle Missing Values in 'Embarked' (Impute with Mode from training set)
    embarked_mode = train_df['Embarked'].mode()[0]
    train_df['Embarked'] = train_df['Embarked'].fillna(embarked_mode)
    test_df['Embarked'] = test_df['Embarked'].fillna(embarked_mode)
    print(f"-> Filled missing Embarked values with Mode: {embarked_mode}")
    
    train_df['Deck'] = train_df['Cabin'].apply(lambda x: x[0] if pd.notnull(x) else 'U')
    test_df['Deck'] = test_df['Cabin'].apply(lambda x: x[0] if pd.notnull(x) else 'U')
    train_df.drop(columns=['Cabin'], inplace=True)
    test_df.drop(columns=['Cabin'], inplace=True)
    print("-> Extracted Deck from Cabin, filled missing with 'U', and dropped Cabin column")
    
    # 4. Handle Missing Values in 'Fare' (only in test set, fill with median from train)
    fare_median = train_df['Fare'].median()
    test_df['Fare'] = test_df['Fare'].fillna(fare_median)
    print(f"-> Filled missing Fare in Test set with Median: {fare_median}\n")
    
    # Check if duplicates exist
    train_df.drop_duplicates(inplace=True)
    test_df.drop_duplicates(inplace=True)
    
    return train_df, test_df

def perform_eda(df):
    """Perform Exploratory Data Analysis and save visualizations."""
    print("=== Performing Exploratory Data Analysis & Saving Visualizations ===")
    plots_dir = os.path.join("task2", "plots")
    os.makedirs(plots_dir, exist_ok=True)
    
    # 1. Survival Rate Distribution
    plt.figure()
    ax = sns.countplot(x='Survived', data=df, palette=colors_survival)
    plt.title('Distribution of Passenger Survival Status')
    plt.xlabel('Survival Status')
    plt.ylabel('Count')
    ax.set_xticklabels(['Died (0)', 'Survived (1)'])
    for p in ax.patches:
        ax.annotate(f'{int(p.get_height())}', (p.get_x() + p.get_width() / 2., p.get_height() + 10),
                    ha='center', va='center', xytext=(0, 5), textcoords='offset points', fontsize=11, fontweight='bold')
    plt.savefig(os.path.join(plots_dir, "01_survival_distribution.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 2. Survival Rate by Gender
    plt.figure()
    ax = sns.countplot(x='Sex', hue='Survived', data=df, palette=colors_survival)
    plt.title('Survival Count by Gender')
    plt.xlabel('Gender')
    plt.ylabel('Passenger Count')
    plt.legend(['Died', 'Survived'], loc='upper right')
    for p in ax.patches:
        height = p.get_height()
        if height > 0:
            ax.annotate(f'{int(height)}', (p.get_x() + p.get_width() / 2., height + 5),
                        ha='center', va='center', xytext=(0, 5), textcoords='offset points', fontsize=10, fontweight='bold')
    plt.savefig(os.path.join(plots_dir, "02_survival_by_gender.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 3. Survival Rate by Passenger Class
    plt.figure()
    ax = sns.countplot(x='Pclass', hue='Survived', data=df, palette=colors_survival)
    plt.title('Survival Count by Passenger Class')
    plt.xlabel('Passenger Class (Pclass)')
    plt.ylabel('Passenger Count')
    plt.legend(['Died', 'Survived'], loc='upper right')
    for p in ax.patches:
        height = p.get_height()
        if height > 0:
            ax.annotate(f'{int(height)}', (p.get_x() + p.get_width() / 2., height + 5),
                        ha='center', va='center', xytext=(0, 5), textcoords='offset points', fontsize=10, fontweight='bold')
    plt.savefig(os.path.join(plots_dir, "03_survival_by_class.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 4. Age Distribution by Survival Status
    plt.figure()
    sns.histplot(data=df, x='Age', hue='Survived', kde=True, element='step', palette=colors_survival, alpha=0.5)
    plt.title('Age Distribution by Survival Status')
    plt.xlabel('Age')
    plt.ylabel('Density')
    plt.legend(['Survived', 'Died'], loc='upper right')
    plt.savefig(os.path.join(plots_dir, "04_age_distribution.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 5. Correlation Heatmap
    plt.figure()
    # Select only numeric features
    numeric_cols = ['Survived', 'Pclass', 'Age', 'SibSp', 'Parch', 'Fare']
    corr_matrix = df[numeric_cols].corr()
    sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', fmt=".2f", linewidths=.5, vmin=-1, vmax=1)
    plt.title('Correlation Heatmap of Numerical Features')
    plt.savefig(os.path.join(plots_dir, "05_correlation_heatmap.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 6. Fare Distribution by Survival Status (Log Scale due to outliers)
    plt.figure()
    sns.boxplot(x='Survived', y='Fare', data=df, palette=colors_survival)
    plt.yscale('log')
    plt.title('Fare Distribution by Survival Status (Log Scale)')
    plt.xlabel('Survival Status')
    plt.ylabel('Fare (Log scale)')
    plt.xticks([0, 1], ['Died (0)', 'Survived (1)'])
    plt.savefig(os.path.join(plots_dir, "06_fare_vs_survival.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    print(f"-> Saved 6 plots to {plots_dir}/")
    
    # Calculate some summary statistics for console output
    survival_rate = df['Survived'].mean() * 100
    female_survival = df[df['Sex'] == 'female']['Survived'].mean() * 100
    male_survival = df[df['Sex'] == 'male']['Survived'].mean() * 100
    class1_survival = df[df['Pclass'] == 1]['Survived'].mean() * 100
    class3_survival = df[df['Pclass'] == 3]['Survived'].mean() * 100
    
    print("\n=== Key EDA Findings ===")
    print(f"Overall Survival Rate: {survival_rate:.2f}%")
    print(f"Female Survival Rate : {female_survival:.2f}%")
    print(f"Male Survival Rate   : {male_survival:.2f}%")
    print(f"Class 1 Survival Rate: {class1_survival:.2f}%")
    print(f"Class 3 Survival Rate: {class3_survival:.2f}%")
    print("=======================================\n")

def main():
    train_df, test_df = load_data()
    inspect_data(train_df, "Train")
    train_cleaned, test_cleaned = clean_data(train_df, test_df)
    
    # Perform check after cleaning
    print("=== Verification post-cleaning ===")
    print("Missing values remaining in Train:", train_cleaned.isnull().sum().sum())
    print("Missing values remaining in Test :", test_cleaned.isnull().sum().sum() if 'Survived' not in test_cleaned.columns else test_cleaned.isnull().sum().sum() - test_cleaned['Survived'].isnull().sum())
    print()
    
    perform_eda(train_cleaned)

if __name__ == "__main__":
    main()
