import type { Time } from '../backend';

export function formatTimestamp(timestamp: Time): string {
  const date = new Date(Number(timestamp) / 1_000_000);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatCurrency(amount: bigint): string {
  return `₹${amount.toString()}`;
}

export function maskPrincipal(principal: string): string {
  if (principal.length <= 20) return principal;
  return `${principal.slice(0, 10)}...${principal.slice(-10)}`;
}

export function parseBackendError(error: any): string {
  if (typeof error === 'string') {
    if (error.includes('try later') || error.includes('rate limit')) {
      return 'Too many requests. Please try again later.';
    }
    if (error.includes('Unauthorized')) {
      return 'You do not have permission to perform this action.';
    }
    return error;
  }
  
  if (error?.message) {
    return parseBackendError(error.message);
  }
  
  return 'An unexpected error occurred. Please try again.';
}
