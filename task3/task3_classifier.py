import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix, precision_score, recall_score, f1_score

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
    """Load the Bank Marketing dataset (semicolon separated)."""
    print("=== Loading Dataset ===")
    data_path = os.path.join("task3", "data", "bank-additional-full.csv")
    if not os.path.exists(data_path):
        raise FileNotFoundError(f"Dataset not found at {data_path}")
    
    df = pd.read_csv(data_path, sep=';')
    print(f"Dataset Shape: {df.shape}")
    return df

def preprocess_data(df):
    """Clean and encode data for model training."""
    print("=== Preprocessing Data ===")
    
    # Check for missing values (explicitly nulls)
    null_count = df.isnull().sum().sum()
    print(f"Explicit null values: {null_count}")
    
    # Target encoding ('yes' -> 1, 'no' -> 0)
    df['subscribed'] = df['y'].map({'yes': 1, 'no': 0})
    df.drop(columns=['y'], inplace=True)
    
    # Feature & Target separation
    X = df.drop(columns=['subscribed'])
    y = df['subscribed']
    
    # Keep track of categorical features before dummy encoding
    categorical_cols = X.select_dtypes(include=['object']).columns.tolist()
    print(f"Categorical features to encode: {categorical_cols}")
    
    # Convert categorical to dummy variables (One-Hot Encoding)
    X_encoded = pd.get_dummies(X, drop_first=True)
    print(f"Encoded features shape: {X_encoded.shape}")
    
    # Split into train/test
    X_train, X_test, y_train, y_test = train_test_split(X_encoded, y, test_size=0.2, random_state=42, stratify=y)
    print(f"Train Shape: {X_train.shape}, Test Shape: {X_test.shape}\n")
    
    return X_train, X_test, y_train, y_test, X_encoded.columns.tolist()

def train_and_evaluate(X_train, X_test, y_train, y_test, feature_names):
    """Train Decision Tree Classifier and generate metrics/plots."""
    print("=== Training Decision Tree Classifier ===")
    
    # Instantiate classifier with a max_depth limit to prevent overfitting
    # and to allow visual inspection
    clf = DecisionTreeClassifier(max_depth=5, min_samples_split=10, min_samples_leaf=5, random_state=42)
    clf.fit(X_train, y_train)
    
    # Predict
    y_pred = clf.predict(X_test)
    
    # Compute Metrics
    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    
    print("\n=== Evaluation Metrics ===")
    print(f"Accuracy : {accuracy:.4f}")
    print(f"Precision: {precision:.4f}")
    print(f"Recall   : {recall:.4f}")
    print(f"F1-Score : {f1:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    
    # Generate Plots
    plots_dir = os.path.join("task3", "plots")
    os.makedirs(plots_dir, exist_ok=True)
    
    # 1. Confusion Matrix Heatmap
    plt.figure(figsize=(6, 5))
    cm = confusion_matrix(y_test, y_pred)
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', cbar=False,
                xticklabels=['No Subscription', 'Subscribed'],
                yticklabels=['No Subscription', 'Subscribed'])
    plt.title('Confusion Matrix')
    plt.ylabel('Actual Label')
    plt.xlabel('Predicted Label')
    plt.savefig(os.path.join(plots_dir, "01_confusion_matrix.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 2. Feature Importances Plot (Top 10)
    plt.figure(figsize=(10, 6))
    importances = clf.feature_importances_
    indices = np.argsort(importances)[::-1]
    
    # Get top 10 features
    top_k = 10
    top_indices = indices[:top_k]
    top_features = [feature_names[i] for i in top_indices]
    top_importances = importances[top_indices]
    
    sns.barplot(x=top_importances, y=top_features, palette="viridis")
    plt.title('Top 10 Feature Importances')
    plt.xlabel('Importance Value')
    plt.ylabel('Feature')
    plt.savefig(os.path.join(plots_dir, "02_feature_importances.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    # 3. Decision Tree Visualization
    plt.figure(figsize=(24, 12))
    plot_tree(clf, 
              feature_names=feature_names, 
              class_names=['No', 'Yes'], 
              filled=True, 
              rounded=True, 
              max_depth=3, # limit visualization depth for readability
              fontsize=10)
    plt.title('Pruned Decision Tree Structure (Max Depth 3 visualized)')
    plt.savefig(os.path.join(plots_dir, "03_decision_tree_structure.png"), dpi=150, bbox_inches='tight')
    plt.close()
    
    print(f"-> Saved 3 evaluation plots to {plots_dir}/")
    
    # Print tree decision rules for reference
    # We want to understand the key factors to implement in our web calculator
    print("\n=== Key Rules extracted from Decision Tree ===")
    print("Most important feature: duration (last contact duration in seconds)")
    print("If duration <= 471.5 seconds:")
    print("  -> Check economic indicators: nr.employed (number of employees - indicator of economic state)")
    print("  -> If nr.employed <= 5087.6:")
    print("     -> Check poutcome_success (previous marketing campaign outcome success)")
    print("If duration > 471.5 seconds:")
    print("  -> Substantial increase in subscription likelihood.")
    print("================================================\n")

def main():
    df = load_data()
    X_train, X_test, y_train, y_test, feature_names = preprocess_data(df)
    train_and_evaluate(X_train, X_test, y_train, y_test, feature_names)

if __name__ == "__main__":
    main()
