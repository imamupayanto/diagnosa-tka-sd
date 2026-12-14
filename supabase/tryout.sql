-- Tryout mingguan Dokter TKA. Jalankan sekali di Supabase (SQL Editor) atau sebagai migration.
-- Tabel tidak bisa dibaca atau ditulis langsung oleh aplikasi. Aplikasi hanya memanggil dua fungsi:
-- kirim_tryout dan papan_tryout. Jadwal: Sabtu 00.00 sampai Minggu 23.59 WIB.
create table if not exists public.tryout_skor (
  id bigint generated always as identity primary key,
  minggu text not null,
  perangkat uuid not null,
  nama text not null,
  kota text not null,
  benar_mat smallint not null,
  benar_bi smallint not null,
  detik integer not null,
  dibuat timestamptz not null default now(),
  unique (minggu, perangkat)
);
alter table public.tryout_skor enable row level security;
revoke all on public.tryout_skor from anon, authenticated;
create index if not exists tryout_skor_urut on public.tryout_skor (minggu, (benar_mat + benar_bi) desc, detik);

-- kunci pekan yang sedang dibuka (tanggal Sabtu), atau null di luar Sabtu-Minggu WIB
create or replace function public.minggu_tryout_sekarang() returns text
language sql stable set search_path = public as $$
  select case extract(dow from (now() at time zone 'Asia/Jakarta'))::int
    when 6 then to_char((now() at time zone 'Asia/Jakarta')::date, 'YYYY-MM-DD')
    when 0 then to_char((now() at time zone 'Asia/Jakarta')::date - 1, 'YYYY-MM-DD')
    else null end
$$;

create or replace function public.papan_tryout(p_minggu text, p_perangkat uuid default null) returns json
language sql stable security definer set search_path = public as $$
  with r as (
    select perangkat, nama, kota, benar_mat + benar_bi as benar, detik,
           rank() over (order by benar_mat + benar_bi desc, detik asc) as p
    from tryout_skor where minggu = p_minggu
  )
  select json_build_object(
    'minggu', p_minggu,
    'peserta', (select count(*) from r),
    'atas', coalesce((select json_agg(json_build_object('p', p, 'nama', nama, 'kota', kota, 'benar', benar, 'detik', detik) order by p, detik)
                      from (select * from r order by p, detik limit 50) x), '[]'::json),
    'saya', (select json_build_object('p', p, 'benar', benar, 'detik', detik) from r where perangkat = p_perangkat)
  )
$$;

create or replace function public.kirim_tryout(p_minggu text, p_perangkat uuid, p_nama text, p_kota text,
  p_mat int, p_bi int, p_detik int) returns json
language plpgsql security definer set search_path = public as $$
declare
  v_nama text := btrim(regexp_replace(coalesce(p_nama, ''), '\s+', ' ', 'g'));
  v_kota text := btrim(regexp_replace(coalesce(p_kota, ''), '\s+', ' ', 'g'));
begin
  if p_minggu is distinct from 'uji' and p_minggu is distinct from minggu_tryout_sekarang() then
    raise exception 'Tryout pekan ini belum dibuka atau sudah ditutup.';
  end if;
  if p_perangkat is null then raise exception 'Perangkat tidak dikenali.'; end if;
  if v_nama !~ '^[A-Za-z0-9 ]{2,15}$' then raise exception 'Nama panggilan tidak valid.'; end if;
  if v_kota !~ '^[A-Za-z .-]{3,25}$' then raise exception 'Nama kota tidak valid.'; end if;
  if p_mat is null or p_bi is null or p_mat not between 0 and 20 or p_bi not between 0 and 20 then raise exception 'Nilai tidak valid.'; end if;
  if p_detik is null or p_detik not between 120 and 3700 then raise exception 'Waktu pengerjaan tidak valid.'; end if;
  if p_detik < (p_mat + p_bi) * 15 then raise exception 'Waktu pengerjaan tidak wajar.'; end if;
  -- batas jumlah baris per pekan, supaya tabel tidak bisa dibanjiri kiriman palsu
  if (select count(*) from tryout_skor where minggu = p_minggu) >= (case when p_minggu = 'uji' then 300 else 5000 end) then
    raise exception 'Kuota peserta pekan ini sudah penuh.';
  end if;
  if p_minggu = 'uji' then
    insert into tryout_skor (minggu, perangkat, nama, kota, benar_mat, benar_bi, detik)
    values (p_minggu, p_perangkat, v_nama, v_kota, p_mat, p_bi, p_detik)
    on conflict (minggu, perangkat) do update set nama = excluded.nama, kota = excluded.kota,
      benar_mat = excluded.benar_mat, benar_bi = excluded.benar_bi, detik = excluded.detik, dibuat = now();
  else
    insert into tryout_skor (minggu, perangkat, nama, kota, benar_mat, benar_bi, detik)
    values (p_minggu, p_perangkat, v_nama, v_kota, p_mat, p_bi, p_detik)
    on conflict (minggu, perangkat) do nothing;
  end if;
  return papan_tryout(p_minggu, p_perangkat);
end
$$;

revoke all on function public.kirim_tryout(text, uuid, text, text, int, int, int) from public;
revoke all on function public.papan_tryout(text, uuid) from public;
grant execute on function public.kirim_tryout(text, uuid, text, text, int, int, int) to anon, authenticated;
grant execute on function public.papan_tryout(text, uuid) to anon, authenticated;
