import {demos} from './demo';
import { schema } from './profile';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

const url = () => process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = () => process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export function publicDb() {
  return createClient(url(), key(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: {
      fetch: (u, o) => fetch(u, { ...o, cache: 'no-store' }),
    },
  });
}

export async function db() {
  const jar = await cookies();

  return createServerClient(url(), key(), {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (
        items: {
          name: string;
          value: string;
          options: CookieOptions;
        }[]
      ) => {
        try {
          items.forEach(({ name, value, options }) =>
            jar.set(name, value, options)
          );
        } catch {}
      },
    },
  });
}

export async function profiles() {
  const { data, error } = await publicDb()
    .from('profiles')
    .select('slug,data,featured')
    .eq('consent', true)
    .eq('published', true)
    .order('featured', { ascending: false });

  if (error) throw Error(error.message);

  const real = (data ?? []).flatMap((r) => {
    const parsed = schema.safeParse(r.data);
    return parsed.success
      ? [{ ...r, demo:false, data: parsed.data }]
      : [];
  });
  return [...real,...demos].sort((a,b)=>Number(b.featured)-Number(a.featured)||Number(a.demo)-Number(b.demo));
}

export const site = () =>
  (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000')
    .replace(/\/$/, '');