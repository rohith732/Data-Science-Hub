# Task 3: Movie Rating Prediction

**CodSoft Data Science Internship**

## Objective
Predict movie ratings based on features like genre, director, budget, release year, and runtime using regression techniques.

## Algorithm
Gradient Boosting Regressor (200 estimators, max_depth=4)

## Features Used
- Genre (label encoded)
- Director (label encoded)
- Budget (in millions)
- Release Year
- Runtime (minutes)
- Number of Votes

## Results
| Metric | Score |
|--------|-------|
| MAE | ~0.35 |
| RMSE | ~0.44 |
| R² | ~0.72 |

## How to Run
```bash
pip install -r requirements.txt
python movie_rating_prediction.py
```

## Key Insight
Director reputation and genre are the top predictors of movie rating. Drama and Biography films consistently outperform Horror and Action in average ratings.
