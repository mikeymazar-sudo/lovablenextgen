import { supabase } from './supabase';
import type { ApiResponse } from '@/types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

class ApiError extends Error {
  code: string;
  status: number;
  details?: Record<string, unknown>;

  constructor(message: string, code: string, status: number, details?: Record<string, unknown>) {
    super(message);
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

async function apiClient<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const { data: { session } } = await supabase.auth.getSession();

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
      ...options?.headers,
    },
    credentials: 'include',
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new ApiError(
      err.error || 'Request failed',
      err.code || 'UNKNOWN',
      res.status,
      err.details
    );
  }

  return res.json();
}

// === Properties ===
export async function fetchProperties(params?: {
  status?: string;
  view?: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortOrder?: string;
}) {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) searchParams.set(key, String(value));
    });
  }
  const query = searchParams.toString();
  return apiClient(`/api/properties${query ? `?${query}` : ''}`);
}

export async function lookupProperty(data: { address: string; city?: string; state?: string; zip?: string }) {
  return apiClient('/api/property/lookup', { method: 'POST', body: JSON.stringify(data) });
}

export async function importProperties(data: { listName?: string; properties: Record<string, unknown>[] }) {
  return apiClient('/api/properties/import', { method: 'POST', body: JSON.stringify(data) });
}

// === AI ===
export async function analyzeProperty(propertyId: string) {
  return apiClient('/api/ai/analyze', { method: 'POST', body: JSON.stringify({ propertyId }) });
}

export async function transcribeCall(callId: string) {
  return apiClient('/api/ai/transcribe', { method: 'POST', body: JSON.stringify({ callId }) });
}

// === Comps ===
export async function fetchRentalComps(data: Record<string, unknown>) {
  return apiClient('/api/rentcast/comps', { method: 'POST', body: JSON.stringify(data) });
}

export async function fetchSoldComps(data: Record<string, unknown>) {
  return apiClient('/api/rentcast/sold-comps', { method: 'POST', body: JSON.stringify(data) });
}

// === Skip Trace ===
export async function skipTrace(data: Record<string, unknown>) {
  return apiClient('/api/skip-trace', { method: 'POST', body: JSON.stringify(data) });
}

// === Contacts ===
export async function addContact(data: { propertyId: string; type: string; value: string; label?: string }) {
  return apiClient('/api/contacts', { method: 'POST', body: JSON.stringify(data) });
}

// === Notes ===
export async function fetchNotes(propertyId: string) {
  return apiClient(`/api/notes?propertyId=${propertyId}`);
}

export async function createNote(data: { propertyId: string; content: string }) {
  return apiClient('/api/notes', { method: 'POST', body: JSON.stringify(data) });
}

export async function deleteNote(id: string) {
  return apiClient(`/api/notes/${id}`, { method: 'DELETE' });
}

// === Activity ===
export async function fetchActivity(propertyId: string) {
  return apiClient(`/api/activity?propertyId=${propertyId}`);
}

// === Voice ===
export async function fetchVoiceToken() {
  return apiClient('/api/voice/token');
}

export async function fetchCallHistory(propertyId: string) {
  return apiClient(`/api/voice/calls?propertyId=${propertyId}`);
}

// === Email ===
export async function sendEmail(data: { to: string; template: string; propertyId?: string; subject?: string; customHtml?: string }) {
  return apiClient('/api/email/send', { method: 'POST', body: JSON.stringify(data) });
}

// === SMS ===
export async function sendSms(data: { to: string; message: string; contactId?: string; propertyId?: string }) {
  return apiClient('/api/sms/send', { method: 'POST', body: JSON.stringify(data) });
}

export async function fetchSmsConversations(phone?: string, limit?: number) {
  const params = new URLSearchParams();
  if (phone) params.set('phone', phone);
  if (limit) params.set('limit', String(limit));
  const query = params.toString();
  return apiClient(`/api/sms/conversations${query ? `?${query}` : ''}`);
}

export { ApiError };
