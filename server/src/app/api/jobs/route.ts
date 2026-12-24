import { NextRequest } from 'next/server';
import { corsOptionsResponse, errorResponse, jsonResponse } from '@/lib/http';
import { createServerSupabaseClient } from '@/lib/supabase';

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { searchParams } = new URL(request.url);
    const modality = searchParams.get('modality');
    const verified = searchParams.get('verified');

    let query = supabase
      .from('job_listings')
      .select('*')
      .order('created_at', { ascending: false });

    if (modality && modality !== 'Todo') {
      query = query.eq('modality', modality);
    }
    if (verified === 'true') {
      query = query.eq('verified', true);
    }

    const { data, error } = await query;

    if (error) {
      return errorResponse(error.message, 500);
    }

    return jsonResponse({ data: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al obtener ofertas de empleo';
    return errorResponse(message, 500);
  }
}
