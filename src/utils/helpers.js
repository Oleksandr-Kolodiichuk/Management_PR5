export const getSeverity = (prob, impact) => {
  const score = prob * impact;
  if (score >= 15) return 'High';
  if (score >= 9) return 'Medium';
  return 'Low';
};

export const getSeverityColor = (level) => {
    switch(level) {
        case 'High': return 'var(--matrix-red)';
        case 'Medium': return 'var(--matrix-orange)';
        case 'Low': return 'var(--matrix-green)';
        default: return '#4facfe';
    }
};