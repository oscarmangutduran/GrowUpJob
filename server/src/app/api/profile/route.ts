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
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      return errorResponse(error.message, 404);
    }

    return jsonResponse({ data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al obtener perfil';
    return errorResponse(message, 500);
  }
}

export async function PATCH(request: NextRequest) {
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
    const allowedFields = [
      'name',
      'last_name',
      'email',
      'headline',
      'avatar_url',
      'phone',
      'location',
      'anos_experiencia',
      'disponible_remoto',
      'tema',
      'notificaciones',
      'visibilidad_reclutadores',
    ];

    const updates: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    for (const key of allowedFields) {
      if (key in body) {
        updates[key] = body[key];
      }
    }

    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)
      .select()
      .single();

    if (error) {
      return errorResponse(error.message, 400);
    }

    return jsonResponse({ data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al actualizar perfil';
    return errorResponse(message, 500);
  }
}
