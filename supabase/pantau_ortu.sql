-- Sinkronisasi ringkasan progres belajar anak untuk Portal Pantau Orang Tua (/pantau/).
-- Data hanya bisa diakses menggunakan sidik (SHA-256) dari kode akses pembeli.
create table if not exists public.progres_anak (
  kode_hash text not null,
  jenjang text not null check (jenjang in ('sd', 'smp')),
  diperbarui timestamptz not null default now(),
  data jsonb not null default '{}'::jsonb,
  primary key (kode_hash, jenjang)
);
alter table public.progres_anak enable row level security;
revoke all on public.progres_anak from anon, authenticated;

-- Simpan / perbarui ringkasan progres dari HP anak (dipanggil otomatis setelah latihan/tes)
create or replace function public.simpan_progres_anak(
  p_hash text,
  p_jenjang text,
  p_data jsonb
) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(p_hash, '') !~ '^[a-f0-9]{16,64}$' then
    return json_build_object('ok', false, 'galat', 'Format kode tidak valid.');
  end if;
  if p_jenjang not in ('sd', 'smp') then
    return json_build_object('ok', false, 'galat', 'Jenjang tidak valid.');
  end if;
  insert into progres_anak (kode_hash, jenjang, diperbarui, data)
  values (p_hash, p_jenjang, now(), coalesce(p_data, '{}'::jsonb))
  on conflict (kode_hash, jenjang) do update
    set diperbarui = now(), data = excluded.data;
  return json_build_object('ok', true);
end $$;

revoke all on function public.simpan_progres_anak(text, text, jsonb) from public;
grant execute on function public.simpan_progres_anak(text, text, jsonb) to anon, authenticated;

-- Ambil ringkasan progres untuk halaman Pantau Orang Tua (/pantau/)
create or replace function public.lihat_progres_anak(p_hash text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(p_hash, '') !~ '^[a-f0-9]{16,64}$' then
    return json_build_object('ok', false, 'galat', 'Kode tidak valid.');
  end if;
  return json_build_object(
    'ok', true,
    'data', coalesce((
      select json_agg(row_to_json(t)) from (
        select jenjang, diperbarui, data
        from progres_anak
        where kode_hash = p_hash
        order by diperbarui desc
      ) t
    ), '[]'::json)
  );
end $$;

revoke all on function public.lihat_progres_anak(text) from public;
grant execute on function public.lihat_progres_anak(text) to anon, authenticated;
