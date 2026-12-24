import { NextRequest } from 'next/server';
import { corsOptionsResponse, errorResponse, getBearerToken, jsonResponse } from '@/lib/http';
import { createServerSupabaseClient } from '@/lib/supabase';

export function OPTIONS() {
  return corsOptionsResponse();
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

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || !(file instanceof Blob)) {
      return errorResponse('No se recibió ninguna imagen en el campo "file".', 400);
    }

    const fileName = 'name' in file && typeof file.name === 'string' ? file.name : 'avatar.jpg';
    const fileExt = fileName.split('.').pop() || 'jpg';
    const filePath = `${user.id}/avatar_${Date.now()}.${fileExt}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, buffer, {
        contentType: file.type || 'image/jpeg',
        upsert: true,
      });

    if (uploadError) {
      return errorResponse(uploadError.message, 400);
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('avatars').getPublicUrl(filePath);

    const { error: updateError } = await supabase
      .from('profiles')
      .update({
        avatar_url: publicUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);

    if (updateError) {
      return errorResponse(updateError.message, 400);
    }

    return jsonResponse({
      data: {
        avatar_url: publicUrl,
        filePath,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al subir la foto de perfil';
    return errorResponse(message, 500);
  }
}
