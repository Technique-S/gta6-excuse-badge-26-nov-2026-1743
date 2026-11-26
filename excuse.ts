// The excuse a gamer texts a boss during GTA 6 launch week.
// Deliberately boring and specific: a badge-system flag and an HR clearance,
// the kind of small workplace detail a tired manager can almost believe.
export const excuse: string = "Badge system flagged my GTA 6 preorder as a security risk. HR clears it Tuesday - working remote till then.";

// The gate measures 1-140 characters of UTF-8 text.
export function excuseLength(): number {
  return [...excuse].length;
}

// The judge's brief allows at most twenty words, plain and hurried.
export function excuseWords(): number {
  return excuse.trim().split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}
