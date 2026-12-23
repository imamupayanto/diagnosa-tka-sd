-- Kunci kode akses maksimal 2 perangkat per kode (Dokter TKA SD & SMP).
-- Cek ke Supabase hanya dilakukan 1 kali saat aktivasi kode; setelah aktif aplikasi tetap jalan offline.
create table if not exists public.aktivasi_kode (
  id bigint generated always as identity primary key,
  dibuat timestamptz not null default now(),
  kode_hash text not null,
  perangkat text not null,
  unique (kode_hash, perangkat)
);
alter table public.aktivasi_kode enable row level security;
revoke all on public.aktivasi_kode from anon, authenticated;
create index if not exists aktivasi_kode_hash on public.aktivasi_kode (kode_hash);

create or replace function public.aktivasi_kode(
  p_hash text,
  p_perangkat text,
  p_jenjang text default null,
  p_nama text default null,
  p_wa text default null,
  p_kota text default null
) returns json
language plpgsql security definer set search_path = public as $$
declare
  v_maks int := 2;
  v_sudah boolean;
  v_jumlah int;
  v_catatan text;
begin
  if coalesce(p_hash, '') !~ '^[a-f0-9]{16,64}$' then
    return json_build_object('ok', false, 'galat', 'Format kode tidak valid.');
  end if;
  if coalesce(p_perangkat, '') !~ '^[A-Za-z0-9_-]{8,64}$' then
    return json_build_object('ok', false, 'galat', 'Perangkat tidak dikenali.');
  end if;

  select exists(select 1 from aktivasi_kode where kode_hash = p_hash and perangkat = p_perangkat) into v_sudah;
  if not v_sudah then
    select count(*) into v_jumlah from aktivasi_kode where kode_hash = p_hash;
    if v_jumlah >= v_maks then
      return json_build_object('ok', false, 'galat', 'Kode ini sudah mencapai batas maksimal 2 perangkat. Hubungi Admin jika ganti HP.');
    end if;
    insert into aktivasi_kode (kode_hash, perangkat) values (p_hash, p_perangkat) on conflict do nothing;
  end if;

  if coalesce(trim(p_nama), '') <> '' or coalesce(trim(p_wa), '') <> '' or coalesce(trim(p_kota), '') <> '' then
    v_catatan := json_build_object(
      'jenjang', coalesce(nullif(upper(trim(p_jenjang)), ''), 'SD'),
      'nama', coalesce(trim(p_nama), ''),
      'wa', coalesce(trim(p_wa), ''),
      'kota', coalesce(trim(p_kota), '')
    )::text;
    begin
      update daftar_kode_admin set catatan = v_catatan where kode_hash = p_hash;
    exception when undefined_table then null;
    end;
  end if;

  select count(*) into v_jumlah from aktivasi_kode where kode_hash = p_hash;
  return json_build_object('ok', true, 'jumlah', v_jumlah, 'maks', v_maks);
end $$;

revoke all on function public.aktivasi_kode(text, text, text, text, text, text) from public;
grant execute on function public.aktivasi_kode(text, text, text, text, text, text) to anon, authenticated;

-- Reset batas perangkat oleh admin (jika pembeli jujur ganti HP)
create or replace function public.reset_kode_admin(p_pin text, p_hash text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_hash text;
begin
  select hash into v_hash from admin_pin where id = 1;
  if v_hash is null or p_pin is null or crypt(p_pin, v_hash) <> v_hash then
    return json_build_object('galat', 'PIN salah.');
  end if;
  delete from aktivasi_kode where kode_hash = p_hash;
  return json_build_object('ok', true);
end $$;

revoke all on function public.reset_kode_admin(text, text) from public;
grant execute on function public.reset_kode_admin(text, text) to anon, authenticated;
