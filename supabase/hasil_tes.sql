-- Hasil cek gratis (tes awal) Dokter TKA SD dan SMP, tanpa nama anak.
-- Aplikasi hanya bisa MENAMBAH lewat kirim_hasil_tes. Membaca hanya lewat lihat_hasil_tes dengan PIN admin.
-- PIN diatur pemilik di Supabase SQL Editor:  select public.atur_pin_admin('PIN-baru-minimal-8-karakter');
create table if not exists public.hasil_tes (
  id bigint generated always as identity primary key,
  dibuat timestamptz not null default now(),
  kode text not null unique,
  jenjang text not null check (jenjang in ('sd', 'smp')),
  nilai_mat smallint, nilai_bi smallint,
  benar_mat smallint not null, soal_mat smallint not null,
  benar_bi smallint not null, soal_bi smallint not null,
  materi_lemah text[] not null default '{}',
  asal text not null default 'live' check (asal in ('live', 'pratinjau')),
  nama text,
  kota text,
  wa text
);
alter table public.hasil_tes add column if not exists nama text;
alter table public.hasil_tes add column if not exists kota text;
alter table public.hasil_tes add column if not exists wa text;
alter table public.hasil_tes enable row level security;
revoke all on public.hasil_tes from anon, authenticated;
create index if not exists hasil_tes_dibuat on public.hasil_tes (dibuat desc);

create table if not exists public.admin_pin (
  id int primary key default 1 check (id = 1),
  hash text not null,
  diubah timestamptz not null default now()
);
create table if not exists public.admin_gagal (
  id bigint generated always as identity primary key,
  waktu timestamptz not null default now()
);
alter table public.admin_pin enable row level security;
alter table public.admin_gagal enable row level security;
revoke all on public.admin_pin, public.admin_gagal from anon, authenticated;

drop function if exists public.kirim_hasil_tes(text, text, int, int, int, int, int, int, text[], text);
create or replace function public.kirim_hasil_tes(p_kode text, p_jenjang text, p_nilai_mat int, p_nilai_bi int,
  p_benar_mat int, p_soal_mat int, p_benar_bi int, p_soal_bi int, p_lemah text[], p_asal text,
  p_nama text default null, p_kota text default null, p_wa text default null) returns json
language plpgsql security definer set search_path = public as $$
declare
  v_nama text := left(btrim(coalesce(p_nama, '')), 60);
  v_kota text := left(btrim(coalesce(p_kota, '')), 60);
  v_wa text := left(regexp_replace(coalesce(p_wa, ''), '[^0-9]', '', 'g'), 16);
begin
  if p_kode !~ '^H[A-Z2-9]{6}$' then raise exception 'Kode hasil tidak valid.'; end if;
  if p_jenjang not in ('sd', 'smp') then raise exception 'Jenjang tidak valid.'; end if;
  if p_asal not in ('live', 'pratinjau') then raise exception 'Asal tidak valid.'; end if;
  if p_soal_mat not between 0 and 40 or p_soal_bi not between 0 and 40
     or p_benar_mat not between 0 and p_soal_mat or p_benar_bi not between 0 and p_soal_bi then raise exception 'Nilai tidak valid.'; end if;
  if (p_nilai_mat is not null and p_nilai_mat not between 0 and 100) or (p_nilai_bi is not null and p_nilai_bi not between 0 and 100) then raise exception 'Nilai tidak valid.'; end if;
  if coalesce(array_length(p_lemah, 1), 0) > 20 or exists (select 1 from unnest(coalesce(p_lemah, '{}')) x where x !~ '^[A-Za-z0-9 ,.()&/-]{1,50}$') then
    raise exception 'Materi tidak valid.'; end if;
  -- batas wajar: paling banyak 300 hasil per 10 menit dari semua pengunjung
  if (select count(*) from hasil_tes where dibuat > now() - interval '10 minutes') >= 300 then raise exception 'Terlalu banyak kiriman, coba lagi nanti.'; end if;
  insert into hasil_tes (kode, jenjang, nilai_mat, nilai_bi, benar_mat, soal_mat, benar_bi, soal_bi, materi_lemah, asal, nama, kota, wa)
  values (p_kode, p_jenjang, p_nilai_mat, p_nilai_bi, p_benar_mat, p_soal_mat, p_benar_bi, p_soal_bi, coalesce(p_lemah, '{}'), p_asal,
    nullif(v_nama, ''), nullif(v_kota, ''), nullif(v_wa, ''))
  on conflict (kode) do nothing;
  return json_build_object('ok', true);
end $$;
revoke all on function public.kirim_hasil_tes(text, text, int, int, int, int, int, int, text[], text, text, text, text) from public;
grant execute on function public.kirim_hasil_tes(text, text, int, int, int, int, int, int, text[], text, text, text, text) to anon, authenticated;

create or replace function public.lihat_hasil_tes(p_pin text, p_cari text default null, p_pratinjau boolean default false) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_hash text;
begin
  -- PIN salah dikembalikan sebagai {galat}, bukan error, supaya catatan gagalnya tetap tersimpan
  if (select count(*) from admin_gagal where waktu > now() - interval '15 minutes') >= 10 then
    return json_build_object('galat', 'Terlalu banyak PIN salah. Coba lagi 15 menit lagi.'); end if;
  select hash into v_hash from admin_pin where id = 1;
  if v_hash is null then return json_build_object('galat', 'PIN admin belum diatur.'); end if;
  if p_pin is null or crypt(p_pin, v_hash) <> v_hash then
    insert into admin_gagal default values;
    return json_build_object('galat', 'PIN salah.'); end if;
  delete from admin_gagal where waktu < now() - interval '1 day';
  return json_build_object('data', coalesce((select json_agg(row_to_json(x)) from (
    select dibuat, kode, jenjang, nilai_mat, nilai_bi, benar_mat, soal_mat, benar_bi, soal_bi, materi_lemah, asal, nama, kota, wa
    from hasil_tes
    where (p_pratinjau or asal = 'live')
      and (coalesce(btrim(p_cari), '') = ''
        or kode ilike '%' || btrim(p_cari) || '%'
        or coalesce(nama, '') ilike '%' || btrim(p_cari) || '%'
        or coalesce(kota, '') ilike '%' || btrim(p_cari) || '%'
        or coalesce(wa, '') ilike '%' || btrim(p_cari) || '%')
    order by dibuat desc limit 300) x), '[]'::json));
end $$;
revoke all on function public.lihat_hasil_tes(text, text, boolean) from public;
grant execute on function public.lihat_hasil_tes(text, text, boolean) to anon, authenticated;

-- hanya untuk pemilik (SQL Editor), tidak bisa dipanggil dari aplikasi
create or replace function public.atur_pin_admin(p_pin text) returns text
language plpgsql security definer set search_path = public, extensions as $$
begin
  if length(coalesce(p_pin, '')) < 8 then raise exception 'PIN minimal 8 karakter.'; end if;
  insert into admin_pin (id, hash, diubah) values (1, crypt(p_pin, gen_salt('bf')), now())
  on conflict (id) do update set hash = excluded.hash, diubah = now();
  delete from admin_gagal;
  return 'PIN admin sudah diatur.';
end $$;
revoke all on function public.atur_pin_admin(text) from public, anon, authenticated;
