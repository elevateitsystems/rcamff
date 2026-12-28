// Backend location. Set NEXT_PUBLIC_API_BASE_URL per environment (it is inlined at build time).
const DEFAULT_API_BASE_URL = "https://backend.writexrayreports.com";

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/+$/, "");

/** Every endpoint lives under /api (see the Swagger docs at {API_BASE_URL}/api/docs). */
export const apiUrl = (path: string) => `${API_BASE_URL}/api${path.startsWith("/") ? path : `/${path}`}`;
