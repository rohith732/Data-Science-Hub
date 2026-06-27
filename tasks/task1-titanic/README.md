# Task 1: Titanic Survival Prediction

**CodSoft Data Science Internship**

## Objective
Build a model to predict whether a passenger survived the Titanic disaster using passenger data such as age, gender, ticket class, and fare.

## Algorithm
Logistic Regression with StandardScaler preprocessing

## Features Used
- `Pclass` — Ticket class (1st, 2nd, 3rd)
- `Sex` — Gender (encoded: Female=0, Male=1)
- `Age` — Passenger age
- `SibSp` — Siblings/spouses aboard
- `Parch` — Parents/children aboard
- `Fare` — Ticket fare
- `Embarked` — Port of embarkation

## Results
| Metric | Score |
|--------|-------|
| Accuracy | ~82% |
| Precision | ~80% |
| Recall | ~76% |
| F1 Score | ~78% |

## How to Run
```bash
pip install -r requirements.txt
python titanic_survival_prediction.py
```

## Key Insight
Gender and passenger class are the strongest predictors — females in 1st class had the highest survival probability (~96%).
