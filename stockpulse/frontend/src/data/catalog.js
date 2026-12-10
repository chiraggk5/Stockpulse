export const DEMO_ACCOUNTS = [
  { id: 'alex@stockpulse.io', email: 'alex@stockpulse.io', name: 'Alex Chen', role: 'buyer', password: 'demo-password', initials: 'AC' },
  { id: 'maya@stockpulse.io', email: 'maya@stockpulse.io', name: 'Maya Patel', role: 'buyer', password: 'demo-password', initials: 'MP' },
  { id: 'admin@stockpulse.io', email: 'admin@stockpulse.io', name: 'Store Admin', role: 'admin', password: 'admin-password', initials: 'AD' },
];

export const CATEGORIES = ['All', 'Keyboards', 'Audio', 'Displays & Video', 'Accessories & Power'];

export function formatPrice(cents) {
  return '$' + (cents / 100).toFixed(2);
}
