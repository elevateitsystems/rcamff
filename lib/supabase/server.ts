import { cookies } from "next/headers";
import { getMockUserFromRole } from "../auth-demo";

export async function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const cookieStore = await cookies();
  const demoRole = cookieStore.get("writexray_demo_role")?.value;

  if (!supabaseUrl || !supabaseKey) {
    const mockUser = getMockUserFromRole(demoRole);
    return {
      auth: {
        async getUser() {
          if (!mockUser) return { data: { user: null }, error: null };
          return {
            data: {
              user: {
                id: mockUser.id,
                email: mockUser.email,
                user_metadata: { full_name: mockUser.name, role: mockUser.role },
              },
            },
            error: null,
          };
        },
        async signInWithPassword() {
          return { data: { user: null }, error: null };
        },
        async signUp() {
          return { data: { user: null, session: null }, error: null };
        },
        async signOut() {
          return { error: null };
        },
        async verifyOtp() {
          return { data: { session: null, user: null }, error: null };
        },
        async exchangeCodeForSession() {
          return { data: { session: null, user: null }, error: null };
        },
      },
      from() {
        return {
          select() {
            return {
              eq() {
                return {
                  single() {
                    return {
                      data: mockUser
                        ? {
                            full_name: mockUser.name,
                            role: mockUser.role,
                          }
                        : null,
                      error: null,
                    };
                  },
                };
              },
            };
          },
        };
      },
    };
  }

  return createSupabaseServerClient();
}

/** The real Supabase client. Only call this when Supabase environment variables are set. */
export async function createSupabaseServerClient() {
  const cookieStore = await cookies();
  const { createServerClient } = await import("@supabase/ssr");
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Called from a Server Component — safe to ignore
        }
      },
    },
  });
}
