/**
 * Formats an ISO date string into a relative time (e.g. "2 hours ago")
 * or a clean date string if it was more than 24 hours ago.
 * @param {string} dateString 
 * @returns {string}
 */
export function formatRelativeTime(dateString) {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    
    // If future or invalid
    if (diffMs < 0 || isNaN(diffMs)) {
      return 'Just now';
    }

    const diffMins = Math.floor(diffMs / (1000 * 60));
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;

    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours < 24) return `${diffHours}h ago`;

    // Otherwise format date
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: now.getFullYear() !== date.getFullYear() ? 'numeric' : undefined
    });
  } catch (error) {
    return 'Recently';
  }
}

/**
 * Truncates text to a specified length and appends "..." if truncated.
 * @param {string} text 
 * @param {number} maxLength 
 * @returns {string}
 */
export function truncateText(text = '', maxLength = 150) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}
