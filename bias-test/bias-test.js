#!/usr/bin/env node

/**
 * MODULO BIAS TEST
 * 
 * This test demonstrates the bias that occurs when using simple modulo
 * vs rejection sampling for generating random numbers.
 * 
 * Run: node bias-test.js
 */

// Simulate the biased approach (simple modulo)
function biasedRandom(min, max) {
  const range = max - min + 1;
  const randomByte = Math.floor(Math.random() * 256); // Simulate crypto byte
  return min + (randomByte % range);
}

// Simulate our rejection sampling approach
function rejectionSamplingRandom(min, max) {
  const range = max - min + 1;
  const maxRange = 256;
  
  let attempts = 0;
  let randomByte;
  
  do {
    randomByte = Math.floor(Math.random() * 256); // Simulate crypto byte
    attempts++;
    if (attempts > 1000) break; // Safety valve
  } while (randomByte >= Math.floor(maxRange / range) * range);
  
  return min + (randomByte % range);
}

// Test function
function runBiasTest(iterations = 1000000) {
  console.log('🎲 MODULO BIAS TEST');
  console.log('==================');
  console.log(`Testing with ${iterations.toLocaleString()} iterations`);
  console.log('Range: 1-69 (like Powerball main numbers)\n');
  
  // Initialize counters
  const biasedCounts = new Array(69).fill(0);
  const rejectionCounts = new Array(69).fill(0);
  
  console.log('⏳ Generating numbers... (this may take a moment)');
  
  // Generate numbers using both methods
  for (let i = 0; i < iterations; i++) {
    const biasedNum = biasedRandom(1, 69);
    const rejectionNum = rejectionSamplingRandom(1, 69);
    
    biasedCounts[biasedNum - 1]++;
    rejectionCounts[rejectionNum - 1]++;
  }
  
  // Calculate expected count and find worst bias
  const expected = iterations / 69;
  let maxBiasedDeviation = 0;
  let maxRejectionDeviation = 0;
  let biasedWorstNum = 0;
  let rejectionWorstNum = 0;
  
  for (let i = 0; i < 69; i++) {
    const biasedDev = Math.abs(biasedCounts[i] - expected);
    const rejectionDev = Math.abs(rejectionCounts[i] - expected);
    
    if (biasedDev > maxBiasedDeviation) {
      maxBiasedDeviation = biasedDev;
      biasedWorstNum = i + 1;
    }
    
    if (rejectionDev > maxRejectionDeviation) {
      maxRejectionDeviation = rejectionDev;
      rejectionWorstNum = i + 1;
    }
  }
  
  console.log('\n📊 RESULTS:');
  console.log('===========');
  console.log(`Expected count per number: ${expected.toFixed(1)}\n`);
  
  console.log('❌ BIASED METHOD (simple modulo):');
  console.log(`   Worst deviation: ${maxBiasedDeviation.toFixed(1)} (number ${biasedWorstNum})`);
  console.log(`   Actual count: ${biasedCounts[biasedWorstNum - 1]}`);
  console.log(`   Bias percentage: ${((maxBiasedDeviation / expected) * 100).toFixed(2)}%\n`);
  
  console.log('✅ REJECTION SAMPLING METHOD:');
  console.log(`   Worst deviation: ${maxRejectionDeviation.toFixed(1)} (number ${rejectionWorstNum})`);
  console.log(`   Actual count: ${rejectionCounts[rejectionWorstNum - 1]}`);
  console.log(`   Bias percentage: ${((maxRejectionDeviation / expected) * 100).toFixed(2)}%\n`);
  
  // Show sample of numbers that appear most/least with biased method
  const sortedBiased = biasedCounts
    .map((count, i) => ({ num: i + 1, count }))
    .sort((a, b) => b.count - a.count);
  
  console.log('🔍 TOP 5 MOST FREQUENT (Biased Method):');
  for (let i = 0; i < 5; i++) {
    const item = sortedBiased[i];
    console.log(`   ${item.num}: ${item.count} times (${((item.count / iterations) * 100).toFixed(3)}%)`);
  }
  
  console.log('\n🔍 TOP 5 LEAST FREQUENT (Biased Method):');
  for (let i = 64; i < 69; i++) {
    const item = sortedBiased[i];
    console.log(`   ${item.num}: ${item.count} times (${((item.count / iterations) * 100).toFixed(3)}%)`);
  }
  
  console.log('\n💡 CONCLUSION:');
  if (maxBiasedDeviation > maxRejectionDeviation * 2) {
    console.log('   ✅ Rejection sampling significantly reduces bias!');
  } else {
    console.log('   🤔 Results are inconclusive - bias may be minimal');
  }
}

// Run the test
if (require.main === module) {
  runBiasTest();
}