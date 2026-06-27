# Task 5: Credit Card Fraud Detection

**CodSoft Data Science Internship**

## Objective
Identify fraudulent credit card transactions from a highly imbalanced dataset using classification algorithms. The dataset has only 0.17% fraud cases — a real-world challenge.

## Algorithm
Three models compared:
- Logistic Regression
- Random Forest Classifier ✅ (best)
- Gradient Boosting Classifier

## Features Used
- V1–V10: PCA-transformed transaction features (anonymized)
- Amount: Transaction amount (normalized)
- Time: Seconds elapsed (normalized)

## Class Imbalance Strategy
Upsampling of the minority (fraud) class using `sklearn.utils.resample` on training data only. Test set kept at original distribution.

## Results (Random Forest — Best Model)
| Metric | Score |
|--------|-------|
| Accuracy | 99.94% |
| Precision | ~88% |
| Recall | ~84% |
| F1 Score | ~86% |
| ROC-AUC | ~0.98 |

## How to Run
```bash
pip install -r requirements.txt
python fraud_detection.py
```

## Key Insight
Class imbalance is the main challenge. Without upsampling, models achieve high accuracy by predicting all transactions as legitimate. F1-score is a better metric than accuracy for imbalanced classification.
