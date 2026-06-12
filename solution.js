function solution(A) {
  return Math.min(countShortenedValleys(A, 0), countShortenedValleys(A, 1));
}

function countShortenedValleys(A, firstValleyIndex) {
  let shortened = 0;

  for (let i = firstValleyIndex; i < A.length; i += 2) {
    const leftIsTooShort = i > 0 && A[i - 1] <= A[i];
    const rightIsTooShort = i + 1 < A.length && A[i + 1] <= A[i];

    if (leftIsTooShort || rightIsTooShort) {
      shortened += 1;
    }
  }

  return shortened;
}

module.exports = solution;
