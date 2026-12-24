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
      return errorResponse('No se recibió ningún archivo PDF en el campo "file".', 400);
    }

    const fileName = 'name' in file && typeof file.name === 'string' ? file.name : 'curriculum.pdf';
    const fileExt = fileName.split('.').pop() || 'pdf';
    const filePath = `${user.id}/cv_${Date.now()}.${fileExt}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { error: uploadError } = await supabase.storage
      .from('cvs')
      .upload(filePath, buffer, {
        contentType: file.type || 'application/pdf',
        upsert: true,
      });

    if (uploadError) {
      return errorResponse(uploadError.message, 400);
    }

    const fileSizeMb = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

    const { error: updateError } = await supabase
      .from('profiles')
      .update({
        cv_title: fileName,
        cv_path: filePath,
        cv_size: fileSizeMb,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);

    if (updateError) {
      return errorResponse(updateError.message, 400);
    }

    return jsonResponse({
      data: {
        filePath,
        name: fileName,
        size: fileSizeMb,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al subir el CV';
    return errorResponse(message, 500);
  }
}
