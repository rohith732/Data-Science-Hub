import numpy as np
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.preprocessing import StandardScaler

print("=" * 60)
print("   TASK 2: IRIS FLOWER CLASSIFICATION")
print("   CodSoft Data Science Internship")
print("=" * 60)

iris = load_iris()
X, y = iris.data, iris.target
feature_names = iris.feature_names
target_names  = iris.target_names

print(f"\nDataset: {X.shape[0]} samples, {X.shape[1]} features")
print(f"Classes: {list(target_names)}")
print(f"Samples per class: {np.bincount(y)}")
print(f"\nFeature statistics:")
import pandas as pd
df = pd.DataFrame(X, columns=feature_names)
print(df.describe().round(2))

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

model = DecisionTreeClassifier(max_depth=4, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

cv_scores = cross_val_score(model, X, y, cv=5)

print("\n" + "=" * 60)
print("MODEL RESULTS — Decision Tree Classifier")
print("=" * 60)
print(f"Test Accuracy    : {accuracy_score(y_test, y_pred):.4f}")
print(f"CV Accuracy (5-fold): {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")
print(f"\nClassification Report:\n{classification_report(y_test, y_pred, target_names=target_names)}")
print(f"Confusion Matrix:\n{confusion_matrix(y_test, y_pred)}")

importances = model.feature_importances_
print("\nFeature Importance:")
for name, imp in sorted(zip(feature_names, importances), key=lambda x: -x[1]):
    bar = "█" * int(imp * 40)
    print(f"  {name:<25} {imp:.4f}  {bar}")

print("\nSAMPLE PREDICTIONS:")
samples = np.array([
    [5.1, 3.5, 1.4, 0.2],
    [6.0, 2.7, 5.1, 1.6],
    [6.3, 3.3, 6.0, 2.5],
])
preds = model.predict(samples)
probs = model.predict_proba(samples)
descriptions = ["Setosa (small petals)", "Versicolor (medium)", "Virginica (large petals)"]
for i, (s, p) in enumerate(zip(samples, preds)):
    print(f"  {descriptions[i]}: predicted → {target_names[p]}  "
          f"(confidence: {probs[i][p]:.1%})")
