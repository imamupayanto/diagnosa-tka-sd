-- Tabel privat daftar kode akses untuk halaman Admin (Dokter TKA SD & SMP).
-- RLS aktif + revoke all: tidak bisa dibaca siapapun tanpa PIN admin.
create table if not exists public.daftar_kode_admin (
  id bigint generated always as identity primary key,
  dibuat timestamptz not null default now(),
  kode text not null unique,
  kode_hash text not null unique,
  catatan text not null default ''
);
alter table public.daftar_kode_admin enable row level security;
revoke all on public.daftar_kode_admin from anon, authenticated;

-- Daftar semua kode beserta status aktivasi dari tabel aktivasi_kode
create or replace function public.daftar_kode_admin(p_pin text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_hash text;
begin
  select hash into v_hash from admin_pin where id = 1;
  if v_hash is null or p_pin is null or crypt(p_pin, v_hash) <> v_hash then
    return json_build_object('galat', 'PIN salah.');
  end if;
  return json_build_object(
    'ok', true,
    'data', coalesce((
      select json_agg(row_to_json(t)) from (
        select
          d.id,
          d.kode,
          d.kode_hash,
          d.catatan,
          coalesce(a.jumlah, 0) as jumlah_perangkat,
          a.aktif_pertama,
          a.aktif_terakhir
        from daftar_kode_admin d
        left join (
          select
            kode_hash,
            count(*)::int as jumlah,
            min(dibuat) as aktif_pertama,
            max(dibuat) as aktif_terakhir
          from aktivasi_kode
          group by kode_hash
        ) a on a.kode_hash = d.kode_hash
        order by d.id asc
      ) t
    ), '[]'::json)
  );
end $$;

revoke all on function public.daftar_kode_admin(text) from public;
grant execute on function public.daftar_kode_admin(text) to anon, authenticated;

-- Simpan catatan pembeli (nama / No. WA) pada kode tertentu
create or replace function public.simpan_catatan_kode_admin(p_pin text, p_hash text, p_catatan text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_hash text;
begin
  select hash into v_hash from admin_pin where id = 1;
  if v_hash is null or p_pin is null or crypt(p_pin, v_hash) <> v_hash then
    return json_build_object('galat', 'PIN salah.');
  end if;
  update daftar_kode_admin set catatan = coalesce(p_catatan, '') where kode_hash = p_hash;
  return json_build_object('ok', true);
end $$;

revoke all on function public.simpan_catatan_kode_admin(text, text, text) from public;
grant execute on function public.simpan_catatan_kode_admin(text, text, text) to anon, authenticated;
