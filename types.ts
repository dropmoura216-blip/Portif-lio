export interface PortfolioItem {
  id: string;
  url: string;
  category?: string;
  aspectRatio?: 'vertical' | 'horizontal' | 'square';
}

export interface WhatsAppConfig {
  phoneNumber: string; // Format: 5511999999999
  message: string;
}