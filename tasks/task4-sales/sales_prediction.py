import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.preprocessing import StandardScaler
import warnings
warnings.filterwarnings('ignore')

print("=" * 60)
print("   TASK 4: SALES PREDICTION")
print("   CodSoft Data Science Internship")
print("=" * 60)

np.random.seed(42)
n = 200

TV        = np.random.uniform(0.7, 296.4, n)
Radio     = np.random.uniform(0.0, 49.6, n)
Newspaper = np.random.uniform(0.3, 114.0, n)
noise     = np.random.normal(0, 1.5, n)

Sales = 2.938 + 0.0458 * TV + 0.1885 * Radio - 0.001 * Newspaper + noise
Sales = np.clip(Sales, 0, None)

df = pd.DataFrame({'TV': TV, 'Radio': Radio, 'Newspaper': Newspaper, 'Sales': Sales})

print(f"\nDataset: Advertising dataset — {len(df)} records")
print(f"\nStatistics:")
print(df.describe().round(2))
print(f"\nCorrelations with Sales:")
print(df.corr()['Sales'].drop('Sales').round(4))

X = df[['TV', 'Radio', 'Newspaper']]
y = df['Sales']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

lr = LinearRegression()
lr.fit(X_train, y_train)
y_pred_lr = lr.predict(X_test)

rf = RandomForestRegressor(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)
y_pred_rf = rf.predict(X_test)

print("\n" + "=" * 60)
print("MODEL RESULTS")
print("=" * 60)

for name, y_pred in [("Linear Regression", y_pred_lr), ("Random Forest", y_pred_rf)]:
    mae  = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2   = r2_score(y_test, y_pred)
    print(f"\n{name}:")
    print(f"  MAE  : {mae:.4f}")
    print(f"  RMSE : {rmse:.4f}")
    print(f"  R²   : {r2:.4f}")

print(f"\nLinear Regression Coefficients:")
print(f"  Intercept : {lr.intercept_:.4f}")
for feat, coef in zip(['TV', 'Radio', 'Newspaper'], lr.coef_):
    print(f"  {feat:<12}: {coef:.6f}")

print(f"\nRandom Forest Feature Importances:")
for feat, imp in sorted(zip(['TV','Radio','Newspaper'], rf.feature_importances_), key=lambda x: -x[1]):
    bar = "█" * int(imp * 50)
    print(f"  {feat:<12} {imp:.4f}  {bar}")

print("\nSAMPLE PREDICTIONS (using Linear Regression):")
samples = pd.DataFrame({
    'TV':        [230.1, 44.5,  17.2, 150.0],
    'Radio':     [37.8,  39.3,  45.9,  30.0],
    'Newspaper': [69.2,  45.1,  69.3,  50.0],
})
preds = lr.predict(samples)
for _, row in samples.iterrows():
    pred = lr.predict([row.values])[0]
    print(f"  TV=${row['TV']:>5.1f}k  Radio=${row['Radio']:>4.1f}k  News=${row['Newspaper']:>5.1f}k  → Sales: {pred:.2f} units")
