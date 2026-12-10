export type DiffLineStatus = 'same' | 'diff'

/**
 * Computes which lines in left & right differ structurally using LCS on trimmed lines.
 */
export function computeLineDiffFlags(
  leftCode: string,
  rightCode: string
): { left: DiffLineStatus[]; right: DiffLineStatus[] } {
  const leftLines = leftCode.replace(/\r\n/g, '\n').split('\n')
  const rightLines = rightCode.replace(/\r\n/g, '\n').split('\n')

  const m = leftLines.length
  const n = rightLines.length
  const normL = leftLines.map((l) => l.trim())
  const normR = rightLines.map((l) => l.trim())

  const dp: Uint16Array[] = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1))

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (normL[i] === normR[j] && normL[i] !== '') {
        dp[i][j] = dp[i + 1][j + 1] + 1
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1]
      }
    }
  }

  const leftStatus: DiffLineStatus[] = new Array(m).fill('diff')
  const rightStatus: DiffLineStatus[] = new Array(n).fill('diff')

  let i = 0
  let j = 0
  while (i < m && j < n) {
    if (normL[i] === normR[j] && normL[i] !== '') {
      leftStatus[i] = 'same'
      rightStatus[j] = 'same'
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      if (normL[i] === '') leftStatus[i] = 'same'
      i++
    } else {
      if (normR[j] === '') rightStatus[j] = 'same'
      j++
    }
  }

  while (i < m) {
    if (normL[i] === '') leftStatus[i] = 'same'
    i++
  }
  while (j < n) {
    if (normR[j] === '') rightStatus[j] = 'same'
    j++
  }

  return { left: leftStatus, right: rightStatus }
}
