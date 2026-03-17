export const downloadCSV = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
};

export const getScoreColor = (score) => {
  if (score >= 75) return '#10b981';
  if (score >= 60) return '#3b82f6';
  if (score >= 45) return '#f59e0b';
  return '#ef4444';
};

export const getScoreLabel = (score) => {
  if (score >= 75) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 45) return 'Average';
  return 'At Risk';
};

export const getBadgeClass = (type) => {
  const map = {
    POSITIVE: 'badge-success',
    NEGATIVE: 'badge-danger',
    NEUTRAL: 'badge-info',
    SUCCESS: 'badge-success',
    WARNING: 'badge-warning',
    DANGER: 'badge-danger',
    INFO: 'badge-info',
    PRESENT: 'badge-success',
    ABSENT: 'badge-danger',
    COMPLETED: 'badge-success',
    IN_PROGRESS: 'badge-primary',
    MISSED: 'badge-danger',
    EXCELLENT: 'badge-success',
    GOOD: 'badge-info',
    AVERAGE: 'badge-warning',
    AT_RISK: 'badge-danger',
  };
  return map[type] || 'badge-info';
};
