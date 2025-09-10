# Modulo Bias Test

This directory contains a standalone test to demonstrate whether modulo bias is real or not.

## What This Tests

- **Biased Method**: Simple `randomByte % range` (what most systems do)
- **Rejection Sampling**: The method used in our lottery picker
- **Sample Size**: 1 million random numbers in range 1-69 (Powerball)

## How to Run

```bash
cd bias-test
node bias-test.js
```

## What to Look For

1. **Expected**: Each number should appear ~14,493 times (1M ÷ 69)
2. **Biased Method**: Some numbers will appear noticeably more/less often
3. **Rejection Sampling**: Should be much more evenly distributed

## Interpretation

- If bias difference is >0.5%, rejection sampling provides meaningful improvement
- If bias difference is <0.1%, the improvement might not be practically significant
- The test will show you the actual numbers and percentages

## Note

This test uses `Math.random()` to simulate crypto random bytes for simplicity. The actual bias patterns would be similar with real crypto randomness.