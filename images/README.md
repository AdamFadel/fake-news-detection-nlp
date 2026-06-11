# Images

All images in `results/` were exported directly from the notebook cell outputs. They are the actual plots produced when the notebook was run.

## results/

| File                              | Description                                         |
|-----------------------------------|-----------------------------------------------------|
| `class_distribution.png`          | Bar chart: Fake vs Real article counts              |
| `text_length_distribution.png`    | Histogram: article text length distribution         |
| `tfidf_sparsity.png`              | Bar chart: TF-IDF matrix sparsity value             |
| `top_tfidf_features.png`          | Top 20 TF-IDF features by mean score                |
| `wordcloud_all.png`               | Word cloud: all articles combined                   |
| `wordcloud_fake.png`              | Word cloud: fake news articles only                 |
| `wordcloud_real.png`              | Word cloud: real news articles only                 |
| `confusion_matrix_lr.png`         | Confusion matrix: Logistic Regression               |
| `confusion_matrix_lstm.png`       | Confusion matrix: LSTM                              |
| `confusion_matrix_bert.png`       | Confusion matrix: BERT                              |
| `model_comparison.png`            | Bar chart: accuracy/precision/recall/F1 by model    |
| `top_fake_patterns.png`           | Top 30 TF-IDF terms most associated with fake news  |
| `top_real_patterns.png`           | Top 30 TF-IDF terms most associated with real news  |
| `fake_vs_real_pattern_separation.png` | Combined chart: fake vs real term separation    |

## notebook_outputs/

Reserved for any additional output images. Currently empty.
