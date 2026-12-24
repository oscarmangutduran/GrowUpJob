import { NextRequest } from 'next/server';
import { corsOptionsResponse, errorResponse, getBearerToken, jsonResponse } from '@/lib/http';
import { createServerSupabaseClient } from '@/lib/supabase';

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET(request: NextRequest) {
  try {
    const token = getBearerToken(request);
    if (!token) {
      return errorResponse('Autenticación requerida.', 401);
    }

    const supabase = createServerSupabaseClient(token);
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return errorResponse('Sesión inválida o expirada.', 401);
    }

    const { data, error } = await supabase
      .from('job_applications')
      .select('*, job_listing:job_listings(*)')
      .eq('user_id', user.id)
      .order('fecha_postulacion', { ascending: false });

    if (error) {
      return errorResponse(error.message, 500);
    }

    return jsonResponse({ data: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al obtener candidaturas';
    return errorResponse(message, 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = getBearerToken(request);
    if (!token) {
      return errorResponse('Autenticación requerida.', 401);
    }

    const supabase = createServerSupabaseClient(token);
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return errorResponse('Sesión inválida o expirada.', 401);
    }

    const body = await request.json();
    const { job_listing_id, notas } = body ?? {};

    if (!job_listing_id) {
      return errorResponse('El campo "job_listing_id" es obligatorio.', 400);
    }

    const { data, error } = await supabase
      .from('job_applications')
      .insert({
        user_id: user.id,
        job_listing_id,
        estado: 'En revisión',
        notas: notas || '',
      })
      .select()
      .single();

    if (error) {
      return errorResponse(error.message, 400);
    }

    return jsonResponse({ data }, 201);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al crear la candidatura';
    return errorResponse(message, 500);
  }
}
