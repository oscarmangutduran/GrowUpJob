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
    const ambito = searchParams.get('ambito');

    let query = supabase
      .from('public_jobs')
      .select('*')
      .order('created_at', { ascending: false });

    if (ambito && ambito !== 'Todos') {
      query = query.eq('ambito', ambito);
    }

    const { data, error } = await query;

    if (error) {
      return errorResponse(error.message, 500);
    }

    return jsonResponse({ data: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al obtener convocatorias públicas';
    return errorResponse(message, 500);
  }
}
