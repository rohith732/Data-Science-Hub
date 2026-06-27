import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.linear_model import Ridge
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import warnings
warnings.filterwarnings('ignore')

print("=" * 60)
print("   TASK 3: MOVIE RATING PREDICTION")
print("   CodSoft Data Science Internship")
print("=" * 60)

np.random.seed(42)
n = 5000

genres = ['Drama','Action','Comedy','Thriller','Romance','Sci-Fi','Biography','Crime','Adventure','Horror']
genre_base = {'Drama':7.2,'Biography':7.0,'Crime':6.9,'Thriller':6.8,'Adventure':6.7,
              'Action':6.5,'Sci-Fi':6.5,'Comedy':6.3,'Romance':6.2,'Horror':5.8}

directors = ['Christopher Nolan','Martin Scorsese','Steven Spielberg','Quentin Tarantino',
             'Denis Villeneuve','David Fincher','Ridley Scott','James Cameron','Unknown'] * 600
directors = directors[:n]
director_bonus = {'Christopher Nolan':0.8,'Martin Scorsese':0.7,'Steven Spielberg':0.6,
                  'Quentin Tarantino':0.6,'Denis Villeneuve':0.5,'David Fincher':0.5,
                  'Ridley Scott':0.3,'James Cameron':0.3,'Unknown':0.0}

genre_col    = np.random.choice(genres, n)
director_col = np.array(directors)
budget       = np.random.exponential(30, n)
year         = np.random.randint(1980, 2024, n)
runtime      = np.clip(np.random.normal(110, 25, n), 70, 210)
votes        = np.random.exponential(50000, n).astype(int)

base_rating = np.array([genre_base[g] for g in genre_col])
dir_bonus   = np.array([director_bonus[d] for d in director_col])
budget_eff  = np.log1p(budget) * 0.08
year_eff    = (year - 1980) * (-0.002)
runtime_eff = np.where(runtime > 90, np.log(runtime / 90) * 0.2, -0.3)
noise       = np.random.normal(0, 0.4, n)

rating = np.clip(base_rating + dir_bonus + budget_eff + year_eff + runtime_eff + noise, 1, 10)

le_genre = LabelEncoder()
le_dir   = LabelEncoder()

df = pd.DataFrame({
    'genre': genre_col, 'director': director_col,
    'budget_m': budget, 'year': year, 'runtime': runtime, 'votes': votes,
    'rating': rating
})
df['genre_enc']    = le_genre.fit_transform(df['genre'])
df['director_enc'] = le_dir.fit_transform(df['director'])

print(f"\nDataset: {len(df)} movies")
print(f"Rating range: {df['rating'].min():.1f} – {df['rating'].max():.1f}")
print(f"Mean rating: {df['rating'].mean():.2f}")
print(f"\nTop rated genres:\n{df.groupby('genre')['rating'].mean().sort_values(ascending=False).round(2)}")

features = ['genre_enc','director_enc','budget_m','year','runtime','votes']
X = df[features]
y = df['rating']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = GradientBoostingRegressor(n_estimators=200, max_depth=4, learning_rate=0.05, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

mae  = mean_absolute_error(y_test, y_pred)
rmse = np.sqrt(mean_squared_error(y_test, y_pred))
r2   = r2_score(y_test, y_pred)

print("\n" + "=" * 60)
print("MODEL RESULTS — Gradient Boosting Regressor")
print("=" * 60)
print(f"MAE  : {mae:.4f}")
print(f"RMSE : {rmse:.4f}")
print(f"R²   : {r2:.4f}")

importances = model.feature_importances_
print("\nFeature Importance:")
for name, imp in sorted(zip(features, importances), key=lambda x: -x[1]):
    bar = "█" * int(imp * 50)
    print(f"  {name:<15} {imp:.4f}  {bar}")

print("\nSAMPLE PREDICTIONS:")
test_cases = [
    {'genre':'Drama','director':'Christopher Nolan','budget_m':150,'year':2020,'runtime':148,'votes':500000},
    {'genre':'Horror','director':'Unknown','budget_m':5,'year':2015,'runtime':90,'votes':10000},
    {'genre':'Action','director':'James Cameron','budget_m':200,'year':1997,'runtime':195,'votes':1000000},
]
for tc in test_cases:
    row = pd.DataFrame([{
        'genre_enc': le_genre.transform([tc['genre']])[0],
        'director_enc': le_dir.transform([tc['director']])[0],
        'budget_m': tc['budget_m'], 'year': tc['year'],
        'runtime': tc['runtime'], 'votes': tc['votes']
    }])
    pred = model.predict(row)[0]
    print(f"  {tc['genre']} | {tc['director'][:20]:<20} | {tc['year']} → Predicted Rating: {pred:.2f}/10")
