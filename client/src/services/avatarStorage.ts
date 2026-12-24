import * as DocumentPicker from 'expo-document-picker';
import { Platform } from 'react-native';
import { api } from './api';

const LOCAL_AVATAR_KEY = 'growupjob_user_avatar';

export function getStoredAvatar(): string | null {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    return localStorage.getItem(LOCAL_AVATAR_KEY);
  }
  return null;
}

export function saveStoredAvatar(url: string | null) {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    if (url) {
      localStorage.setItem(LOCAL_AVATAR_KEY, url);
    } else {
      localStorage.removeItem(LOCAL_AVATAR_KEY);
    }
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function pickAndUploadUserAvatar(): Promise<{ avatar_url: string; uploadedToServer: boolean } | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: 'image/*',
    copyToCacheDirectory: true,
  });

  if (result.canceled || !result.assets || result.assets.length === 0) {
    return null;
  }

  const asset = result.assets[0];
  let previewUrl = asset.uri;
  const formData = new FormData();

  if (Platform.OS === 'web') {
    const response = await fetch(asset.uri);
    const blob = await response.blob();
    previewUrl = await blobToDataUrl(blob);
    formData.append('file', blob, asset.name || 'avatar.jpg');
  } else {
    formData.append('file', {
      uri: asset.uri,
      name: asset.name || 'avatar.jpg',
      type: asset.mimeType || 'image/jpeg',
    } as unknown as Blob);
  }

  // Guardamos localmente para persistencia inmediata en modo demo / web
  saveStoredAvatar(previewUrl);

  try {
    const uploaded = await api.uploadAvatar(formData);
    if (uploaded?.avatar_url) {
      saveStoredAvatar(uploaded.avatar_url);
      return { avatar_url: uploaded.avatar_url, uploadedToServer: true };
    }
  } catch (err) {
    // Si está en modo demo sin JWT de Supabase, mantenemos la foto local
    console.warn('Foto guardada localmente (sesión demo o sin bucket avatars):', err);
  }

  return { avatar_url: previewUrl, uploadedToServer: false };
}
