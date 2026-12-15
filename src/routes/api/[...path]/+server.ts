import type { RequestHandler } from './$types';
import { handleApiRequest } from '$lib/server/backend';

export const GET: RequestHandler = async ({ request, url }) => handleApiRequest(request, url);
export const POST: RequestHandler = async ({ request, url }) => handleApiRequest(request, url);
export const PUT: RequestHandler = async ({ request, url }) => handleApiRequest(request, url);
export const PATCH: RequestHandler = async ({ request, url }) => handleApiRequest(request, url);
export const DELETE: RequestHandler = async ({ request, url }) => handleApiRequest(request, url);
