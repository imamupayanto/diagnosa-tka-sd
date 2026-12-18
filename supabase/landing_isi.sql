-- Isi landing yang bisa diubah pemilik dari /admin/landing.html (PIN admin yang sama dengan /admin/).
-- Pengunjung hanya bisa MEMBACA lewat ambil_isi_landing. Menyimpan dan izin unggah gambar hanya lewat fungsi dengan PIN.
-- Tata letak, warna dan desain tetap di kode. Isi disimpan sebagai teks biasa (bukan HTML).
create table if not exists public.landing_isi (
  id int primary key default 1 check (id = 1),
  isi jsonb not null,
  diubah timestamptz not null default now()
);
create table if not exists public.landing_riwayat (
  id bigint generated always as identity primary key,
  waktu timestamptz not null default now(),
  isi jsonb not null
);
create table if not exists public.landing_token (
  token text primary key,
  kadaluarsa timestamptz not null
);
alter table public.landing_isi enable row level security;
alter table public.landing_riwayat enable row level security;
alter table public.landing_token enable row level security;
revoke all on public.landing_isi, public.landing_riwayat, public.landing_token from anon, authenticated;

-- Cek PIN admin. Dipakai fungsi lain; tidak bisa dipanggil langsung dari luar.
create or replace function public.pin_admin_sah(p_pin text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare v_hash text;
begin
  if (select count(*) from admin_gagal where waktu > now() - interval '15 minutes') >= 10 then
    return 'Terlalu banyak PIN salah. Coba lagi 15 menit lagi.'; end if;
  select hash into v_hash from admin_pin where id = 1;
  if v_hash is null then return 'PIN admin belum diatur.'; end if;
  if p_pin is null or crypt(p_pin, v_hash) <> v_hash then
    insert into admin_gagal default values;
    return 'PIN salah.'; end if;
  return null;
end $$;
revoke all on function public.pin_admin_sah(text) from public, anon, authenticated;

create or replace function public.ambil_isi_landing() returns json
language sql security definer set search_path = public stable as $$
  select json_build_object('isi', (select isi from landing_isi where id = 1), 'diubah', (select diubah from landing_isi where id = 1));
$$;
revoke all on function public.ambil_isi_landing() from public;
grant execute on function public.ambil_isi_landing() to anon, authenticated;

-- Masuk ke admin landing: cek PIN lalu kirim isi saat ini.
create or replace function public.buka_admin_landing(p_pin text) returns json
language plpgsql security definer set search_path = public as $$
declare g text;
begin
  g := pin_admin_sah(p_pin);
  if g is not null then return json_build_object('galat', g); end if;
  return json_build_object('isi', (select isi from landing_isi where id = 1), 'diubah', (select diubah from landing_isi where id = 1),
    'riwayat', coalesce((select json_agg(json_build_object('id', id, 'waktu', waktu) order by id desc) from (select id, waktu from landing_riwayat order by id desc limit 20) r), '[]'::json));
end $$;
revoke all on function public.buka_admin_landing(text) from public;
grant execute on function public.buka_admin_landing(text) to anon, authenticated;

create or replace function public.simpan_isi_landing(p_pin text, p_isi jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare g text; v_url text := 'https://kucsnpxaihwpgntnkset.supabase.co/storage/v1/object/public/landing/'; x text;
begin
  g := pin_admin_sah(p_pin);
  if g is not null then return json_build_object('galat', g); end if;
  if p_isi is null or jsonb_typeof(p_isi) <> 'object' then return json_build_object('galat', 'Isi tidak valid.'); end if;
  if length(p_isi::text) > 60000 then return json_build_object('galat', 'Isi terlalu panjang.'); end if;
  if p_isi #>> '{wa,nomor}' is not null and p_isi #>> '{wa,nomor}' !~ '^62[0-9]{8,13}$' then
    return json_build_object('galat', 'Nomor WA harus diawali 62, contoh 6285925777271.'); end if;
  -- gambar hanya boleh dari penyimpanan landing milik proyek ini
  for x in select jsonb_path_query(p_isi, 'lax $.gambar.*') #>> '{}' union all select jsonb_path_query(p_isi, 'lax $.testimoni[*].foto') #>> '{}' loop
    if x is not null and x <> '' and left(x, length(v_url)) <> v_url then return json_build_object('galat', 'Alamat gambar tidak valid.'); end if;
  end loop;
  insert into landing_riwayat (isi) select isi from landing_isi where id = 1;
  delete from landing_riwayat where id not in (select id from landing_riwayat order by id desc limit 30);
  insert into landing_isi (id, isi, diubah) values (1, p_isi, now()) on conflict (id) do update set isi = excluded.isi, diubah = now();
  return json_build_object('ok', true, 'diubah', now());
end $$;
revoke all on function public.simpan_isi_landing(text, jsonb) from public;
grant execute on function public.simpan_isi_landing(text, jsonb) to anon, authenticated;

-- Ambil isi lama dari riwayat (untuk tombol Kembalikan), tanpa langsung menyimpannya.
create or replace function public.ambil_riwayat_landing(p_pin text, p_id bigint) returns json
language plpgsql security definer set search_path = public as $$
declare g text;
begin
  g := pin_admin_sah(p_pin);
  if g is not null then return json_build_object('galat', g); end if;
  return json_build_object('isi', (select isi from landing_riwayat where id = p_id));
end $$;
revoke all on function public.ambil_riwayat_landing(text, bigint) from public;
grant execute on function public.ambil_riwayat_landing(text, bigint) to anon, authenticated;

-- Izin unggah gambar: token acak berlaku 15 menit. Gambar hanya bisa diunggah ke folder bernama token itu.
create or replace function public.izin_unggah_landing(p_pin text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare g text; t text;
begin
  g := pin_admin_sah(p_pin);
  if g is not null then return json_build_object('galat', g); end if;
  delete from landing_token where kadaluarsa < now();
  t := encode(gen_random_bytes(18), 'hex');
  insert into landing_token values (t, now() + interval '15 minutes');
  return json_build_object('token', t);
end $$;
revoke all on function public.izin_unggah_landing(text) from public;
grant execute on function public.izin_unggah_landing(text) to anon, authenticated;

create or replace function public.token_unggah_sah(p_token text) returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from landing_token where token = p_token and kadaluarsa > now());
$$;
revoke all on function public.token_unggah_sah(text) from public;
grant execute on function public.token_unggah_sah(text) to anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('landing', 'landing', true, 716800, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update set public = true, file_size_limit = 716800, allowed_mime_types = array['image/webp', 'image/jpeg', 'image/png'];

drop policy if exists "landing unggah dengan token" on storage.objects;
create policy "landing unggah dengan token" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'landing' and public.token_unggah_sah((storage.foldername(name))[1]));
