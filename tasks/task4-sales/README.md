# Task 4: Sales Prediction

**CodSoft Data Science Internship**

## Objective
Predict product sales based on advertising spend across TV, Radio, and Newspaper channels using the classic Advertising dataset.

## Algorithm
- Linear Regression (primary model)
- Random Forest Regressor (comparison)

## Features Used
- TV advertising budget (thousands $)
- Radio advertising budget (thousands $)
- Newspaper advertising budget (thousands $)

## Results
| Metric | Linear Regression | Random Forest |
|--------|------------------|---------------|
| MAE | ~1.20 | ~0.85 |
| RMSE | ~1.55 | ~1.10 |
| R² | ~0.906 | ~0.958 |

## How to Run
```bash
pip install -r requirements.txt
python sales_prediction.py
```

## Key Insight
TV advertising has the highest impact on sales overall, but Radio has a much higher return per dollar spent (coefficient 0.1885 vs 0.0458 for TV). Newspaper spending has negligible effect on sales.
