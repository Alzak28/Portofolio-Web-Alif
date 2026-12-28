---
title: Review Analyzer ID
summary: Find recurring complaints in Indonesian marketplace reviews, then filter by topic and sentiment to read what customers wrote.
challenge: "A complaint can mention several topics and sound positive even when the buyer is being sarcastic."
decision: "I compared a local classifier with Gemini on the same 100 held-out reviews and chose Gemini for topic detection."
outcome: "Topic micro-F1 rose from 0.6108 to 0.7135. The model still missed seven of ten packaging complaints."
year: "2026"
role: Machine learning developer
stack: [Python, scikit-learn, Streamlit, Gemini]
order: 3
screenshot: "/review-analyzer-single.webp"
screenshotAlt: "Indonesian Review Analyzer in Streamlit with a sarcastic customer review in the single-review form."
screenshotAspect: "16/9"
links:
  demo: "https://indonesian-review-analyzer-qpuvcgb3du8gg3ktqb8awg.streamlit.app/"
  repo: "https://github.com/Alzak28/indonesian-review-analyzer"
---

## When “bagus” means the opposite

“Bagus sekali pelayanannya, bagus mengabaikan komplain!” A customer calls the service excellent, then says the seller ignored their complaint. Both models I tested picked up the **service** topic. My logistic regression model called the review positive. Gemini caught the sarcasm and matched the negative label.

That difference matters to a seller. The dashboard counts topics in negative reviews, so a positive prediction would leave this complaint out of the chart.

## From a CSV to the original reviews

I built a Streamlit app that accepts a single review or a CSV of up to 50 rows. It recognizes column names such as `ulasan` and `comment`, flags invalid rows, and handles reviews that mix Indonesian and English.

Each review gets one sentiment label and can have several topics. A complaint about a late delivery and a dented box can count toward both **shipping** and **packaging**. Sellers can filter the table by either topic and read the comments behind the counts.

Before sending text to Gemini, the app masks detected personal details such as names, phone numbers, email addresses, and street addresses. It caches predictions by masked text in session memory so duplicates don’t use up the demo’s 60-request allowance.

## Why I chose Gemini for the demo

I trained a logistic regression baseline on character-level TF-IDF features. For Gemini 3.5 Flash-Lite, I included eight labeled training examples in the prompt. I evaluated both on the same **100 manually labeled reviews** held out from training and prompting.

| Metric | Baseline | Gemini |
| :--- | ---: | ---: |
| Topic micro-F1 | 0.6108 | **0.7135** |
| Sentiment macro-F1 | 0.8646 | 0.8673 |
| Sentiment accuracy | 87% | 88% |
| Time per review | **1.92 ms** | 579 ms |

Gemini got just one more sentiment label right than the baseline. Gemini’s advantage was in identifying topics, where its micro-F1 was **0.1027 higher**. I chose it for the complaint dashboard. For a large batch that only needs sentiment, I’d use the faster local baseline.

The training sets differed by task. After removing two near-duplicates from 300 labeled training reviews, I used 298 for topic classification. The sentiment model also used 6,512 additional reviews with public sentiment labels. The [evaluation results on GitHub](https://github.com/Alzak28/indonesian-review-analyzer/tree/master/results) include predictions for both models.

## Where the dashboard undercounts

Gemini found only **3 of the 10** test reviews labeled as packaging issues. In one missed case, the buyer said everything was damaged without naming the cause. The test labels assigned shipping and packaging, while Gemini chose product quality.

I’d revisit those ambiguous labels first, then test more examples that explicitly mention damaged boxes or wrapping. That would help separate missed complaints from cases where the text alone can’t establish what went wrong.

