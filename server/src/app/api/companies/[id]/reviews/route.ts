import { NextRequest } from 'next/server';
import { corsOptionsResponse, errorResponse, getBearerToken, jsonResponse } from '@/lib/http';
import { createServerSupabaseClient } from '@/lib/supabase';

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from('company_reviews')
      .select('*')
      .eq('company_id', id)
      .order('created_at', { ascending: false });

    if (error) {
      return errorResponse(error.message, 500);
    }

    return jsonResponse({ data: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al obtener reseñas';
    return errorResponse(message, 500);
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const token = getBearerToken(request);
    if (!token) {
      return errorResponse('Autenticación requerida para publicar una reseña.', 401);
    }

    const body = await request.json();
    const { autor, cargo, texto, rating, insignias_votadas } = body ?? {};

    if (!texto || typeof texto !== 'string') {
      return errorResponse('El campo "texto" es obligatorio.', 400);
    }

    const numericRating = Number(rating);
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return errorResponse('El campo "rating" debe estar entre 1 y 5.', 400);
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
      .from('company_reviews')
      .insert({
        company_id: id,
        user_id: user.id,
        autor: autor || 'Candidato Verificado',
        cargo: cargo || 'Software Engineer',
        texto,
        rating: numericRating,
        insignias_votadas: Array.isArray(insignias_votadas)
          ? insignias_votadas
          : ['0% Ghosting Garantizado'],
      })
      .select()
      .single();

    if (error) {
      return errorResponse(error.message, 400);
    }

    return jsonResponse({ data }, 201);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al crear la reseña';
    return errorResponse(message, 500);
  }
}
