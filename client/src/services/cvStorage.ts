import * as DocumentPicker from 'expo-document-picker';
import { Platform } from 'react-native';
import { api } from './api';

export async function uploadUserCV(_userId?: string) {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'application/pdf',
      copyToCacheDirectory: true,
    });

    if (result.canceled || !result.assets || result.assets.length === 0) {
      return null;
    }

    const asset = result.assets[0];
    const formData = new FormData();

    if (Platform.OS === 'web') {
      const response = await fetch(asset.uri);
      const blob = await response.blob();
      formData.append('file', blob, asset.name || 'curriculum.pdf');
    } else {
      formData.append('file', {
        uri: asset.uri,
        name: asset.name || 'curriculum.pdf',
        type: asset.mimeType || 'application/pdf',
      } as unknown as Blob);
    }

    return await api.uploadCV(formData);
  } catch (error: any) {
    console.error('Error al subir el CV al servidor:', error.message);
    throw error;
  }
}
