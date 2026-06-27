# Task 2: Iris Flower Classification

**CodSoft Data Science Internship**

## Objective
Classify iris flowers into three species — Setosa, Versicolor, and Virginica — based on sepal and petal measurements.

## Dataset
Classic Fisher Iris dataset (built into scikit-learn): 150 samples, 4 features, 3 balanced classes.

## Algorithm
Decision Tree Classifier (max_depth=4)

## Features Used
- Sepal length (cm)
- Sepal width (cm)
- Petal length (cm)
- Petal width (cm)

## Results
| Metric | Score |
|--------|-------|
| Test Accuracy | 97.3% |
| CV Accuracy (5-fold) | 96.0% |
| Precision | 97.4% |
| F1 Score | 97.3% |

## How to Run
```bash
pip install -r requirements.txt
python iris_classification.py
```

## Key Insight
Petal length and petal width are by far the most important features (>90% combined importance). Setosa is perfectly separable from the other two species using petal length < 2.45 cm.
