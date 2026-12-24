import { corsOptionsResponse, jsonResponse } from '@/lib/http';

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET() {
  return jsonResponse({
    status: 'ok',
    service: 'growupjob-server',
    timestamp: new Date().toISOString(),
  });
}
