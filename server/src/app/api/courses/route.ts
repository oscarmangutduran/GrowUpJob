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
    const modalidad = searchParams.get('modalidad');
    const gratuito = searchParams.get('gratuito');

    let query = supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false });

    if (modalidad && modalidad !== 'Todos') {
      query = query.eq('modalidad', modalidad);
    }
    if (gratuito === 'true') {
      query = query.eq('es_gratuito', true);
    }

    const { data, error } = await query;

    if (error) {
      return errorResponse(error.message, 500);
    }

    return jsonResponse({ data: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al obtener cursos';
    return errorResponse(message, 500);
  }
}
