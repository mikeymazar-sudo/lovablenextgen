// === Property Types ===
export type PropertyStatus = 'new' | 'warm' | 'reach_out' | 'closed';
export type DealGrade = 'A' | 'B' | 'C' | 'D' | 'F';
export type Confidence = 'low' | 'medium' | 'high';
export type Priority = 'low' | 'medium' | 'high';
export type ActivityType = 'note' | 'email' | 'call' | 'sms' | 'status_change';
export type MessageDirection = 'inbound' | 'outbound';
export type MessageStatus = 'pending' | 'queued' | 'sent' | 'delivered' | 'failed' | 'received';
export type TranscriptionStatus = 'none' | 'processing' | 'completed' | 'failed';

export interface PhoneEntry {
  value: string;
  label: 'mobile' | 'work' | 'home';
  is_primary: boolean;
}

export interface EmailEntry {
  value: string;
  label: 'personal' | 'business';
  is_primary: boolean;
}

export interface Property {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  list_price: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  sqft: number | null;
  year_built: number | null;
  lot_size: number | null;
  property_type: string | null;
  status: PropertyStatus;
  owner_name: string | null;
  owner_phone: string[] | null;
  rental_data: RentalData | null;
  rental_fetched_at: string | null;
  sold_data: SoldData | null;
  sold_fetched_at: string | null;
  ai_analysis: AIAnalysis | null;
  ai_analyzed_at: string | null;
  team_id: string | null;
  created_by: string;
  created_at: string;
  follow_up_date: string | null;
  priority: Priority | null;
  status_changed_at: string | null;
  list_id: string | null;
  raw_realestate_data: Record<string, unknown> | null;
}

export interface AIAnalysis {
  arv: number;
  arv_reasoning: string;
  rental_arv: number;
  rental_arv_reasoning: string;
  repair_estimate: number;
  repair_breakdown: Record<string, number>;
  max_allowable_offer: number;
  deal_grade: DealGrade;
  risk_factors: string[];
  recommendation: string;
  confidence: Confidence;
}

export interface RentalComp {
  address: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  distance: number;
  latitude: number;
  longitude: number;
  propertyType: string;
  yearBuilt: number;
  status: string;
}

export interface RentalData {
  rent: number;
  rentRangeLow: number;
  rentRangeHigh: number;
  comparables: RentalComp[];
}

export interface SoldComp {
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  distance: number;
  soldDate: string;
  latitude: number;
  longitude: number;
  propertyType: string;
  yearBuilt: number;
  lotSize: number;
  status: string;
}

export interface SoldData {
  price: number;
  priceRangeLow: number;
  priceRangeHigh: number;
  comparables: SoldComp[];
}

export interface Contact {
  id: string;
  property_id: string;
  name: string;
  phone_numbers: string[];
  emails: string[];
  raw_batchdata_response: Record<string, unknown> | null;
  created_at: string;
}

export interface Note {
  id: string;
  property_id: string;
  user_id: string;
  content: string;
  created_at: string;
  user: {
    full_name: string;
    avatar_url: string | null;
  };
}

export interface Call {
  id: string;
  property_id: string;
  contact_id: string | null;
  caller_id: string;
  twilio_call_sid: string;
  from_number: string;
  to_number: string;
  status: string;
  duration: number;
  notes: string | null;
  recording_sid: string | null;
  recording_url: string | null;
  transcript: string | null;
  transcription_status: TranscriptionStatus;
  created_at: string;
  ended_at: string | null;
}

export interface ActivityItem {
  id: string;
  type: ActivityType;
  content: string;
  user: string;
  status?: string;
  created_at: string;
}

export interface LeadList {
  id: string;
  name: string;
  description: string | null;
  created_by: string;
  team_id: string | null;
  created_at: string;
}

export interface Message {
  id: string;
  body: string;
  direction: MessageDirection;
  status: MessageStatus;
  from_number: string;
  to_number: string;
  twilio_sid: string;
  created_at: string;
  media_urls: string[] | null;
  num_segments: number;
}

export interface ApiResponse<T> {
  data: T;
  cached: boolean;
}

export interface ApiError {
  error: string;
  code: string;
  details?: Record<string, unknown>;
}

export interface PropertiesResponse {
  properties: Property[];
  total: number;
  limit: number;
  offset: number;
}

export interface ImportResponse {
  imported: number;
  skipped: number;
  errors: number;
  listId: string | null;
}
