export interface ClientProfile {
  id: string;
  businessName: string;
  domain: string;
  tier: 'reseller' | 'enterprise';
}

export interface StorefrontAnalytics {
  storeId: string;
  totalTransactions: number;
  activeStatus: boolean;
}

export interface GenerateStoreRequest {
  clientId: string;
  prompt: string;
  features: string[];
}