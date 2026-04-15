export const FAMEPILOT_API_BASE_URL = process.env.FAMEPILOT_API_BASE_URL ?? 'https://api.famepilot.com';
export const FAMEPILOT_API_KEY = process.env.FAMEPILOT_API_KEY ?? process.env.FAMEPILOT_API_TOKEN;
export const FAMEPILOT_APP_ID = process.env.FAMEPILOT_APP_ID ?? process.env.FAMEPILOT_BUSINESS_UUID;
export const FAMEPILOT_BUSINESS_UUID = process.env.FAMEPILOT_BUSINESS_UUID;

export const FAMEPILOT_API_PATHS = {
  reviews: '/v1/api/customer/reviews/',
  tickets: '/v1/api/customer/tickets/',
  ticketsData: '/v1/api/customer/tickets-data',
  branchData: '/v1/api/customer/branch-data',
  menuPerformance: '/v1/api/customer/menu_performance/',
  menuItemReviews: '/v1/api/customer/menu-item-reviews/',
  mentions: '/v1/api/customer/mentions/',
  complaintsSummary: '/v1/api/customer/complaints-summary',
  complaints: '/v1/api/customer/complaints/',
  displayRatingReport: '/v1/api/customer/display-rating-report/',
  ticketsResolutionData: '/v1/api/customer/tickets-resolution-data/',
  partnerVisitorDetail: '/business/partner-visitor-detail/',
  partnerFeedback: '/reviews/partner-feedback/',
};
