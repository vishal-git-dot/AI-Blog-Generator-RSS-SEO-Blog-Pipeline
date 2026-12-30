---
title: "Understanding Supervised Learning Through a Practical Model Comparison"
slug: "understanding-supervised-learning-through-a-practical-model-comparison"
author: "ADRINA RAYEN C"
source: "devto_python"
published: "Wed, 30 Dec 2026 13:51:24 +0000"
description: "Machine Learning helps computers identify patterns in data and use those patterns to make predictions. One of its most widely used approaches is supervised l..."
keywords: "model, learning, data, training, dataset, supervised, machine, predictions"
generated: "2026-12-30T13:55:42.713261"
---

# Understanding Supervised Learning Through a Practical Model Comparison

## Overview

Machine Learning helps computers identify patterns in data and use those patterns to make predictions. One of its most widely used approaches is supervised learning, where a model learns from examples that contain both input information and the correct output. After training, the model can use what it has learned to predict outcomes for new data. During my internship at Valentius Kryptix, I worked on a supervised learning project to explore how different classification algorithms behave when they are trained and evaluated under the same conditions. I used the Breast Cancer Wisconsin dataset, a real dataset available through Scikit-learn. It contains numerical measurements and labels that identify observations as malignant or benign. The task was to build models that could classify the observations based on their features. I implemented five algorithms: Logistic Regression, Decision Tree, K-Nearest Neighbors (KNN), Support Vector Machine (SVM), and Gaussian Naive Bayes. Each algorithm approaches classification differently. Logistic Regression estimates the probability of a class, while a Decision Tree makes predictions through a sequence of feature-based decisions. KNN looks at nearby training examples, SVM searches for a separating boundary between classes, and Gaussian Naive Bayes uses probability calculations based on assumptions about the feature distributions. A fair comparison requires more than simply running five models. I used the same training and testing split for every algorithm so that each model was evaluated on the same unseen observations. I also checked the dataset for missing values and applied preprocessing consistently. StandardScaler was used for algorithms that are sensitive to feature scales, including Logistic Regression, KNN, and SVM. The scaler was fitted on the training data and then applied to the test data to avoid using test information during training. Tree-based methods do not generally require this type of scaling. To understand model performance from different angles, I evaluated the classifiers using accuracy, precision, recall, and F1-score. Accuracy gives an overall measure of correct predictions. Precision and recall help explain the types of classification errors a model makes, while the F1-score combines precision and recall into one measure. Looking at several metrics is useful because a single score may not describe every aspect of a model's performance. This project helped me connect machine learning theory with a practical workflow: loading data, preparing features, splitting the dataset, training models, evaluating predictions, and comparing results. It also showed me that no algorithm is automatically best for every dataset. Performance depends on the structure of the data, the assumptions made by each algorithm, and the evaluation criteria. The work strengthened my understanding of classification, preprocessing, and model evaluation, and gave me hands-on experience with Python and Scikit-learn. Read the full article: https://valentiuskryptix.com/supervised-learning-a-practical-comparison-of-five-machine-learning-algorithms/

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/adrina_rayen_c/understanding-supervised-learning-through-a-practical-model-comparison-27dg

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
