-- Dokter TKA SD — Kelas Khusus (33 siswa)
-- Menyimpan progres belajar tiap siswa & dipantau oleh Admin/Guru di /kelas/admin.html
-- Menggunakan PIN admin yang sama (tabel admin_pin).

create table if not exists public.progres_kelas (
  siswa_id integer primary key,
  kode_hash text not null,
  nama text not null,
  diperbarui timestamptz not null default now(),
  data jsonb not null default '{}'::jsonb
);
alter table public.progres_kelas enable row level security;
revoke all on public.progres_kelas from anon, authenticated;

-- Simpan / perbarui progres belajar dari HP siswa kelas khusus
create or replace function public.simpan_progres_kelas(
  p_siswa_id integer,
  p_hash text,
  p_nama text,
  p_data jsonb
) returns json
language plpgsql security definer set search_path = public as $$
begin
  if p_siswa_id is null or p_siswa_id < 1 or p_siswa_id > 500 then
    return json_build_object('ok', false, 'galat', 'ID siswa tidak valid.');
  end if;
  if coalesce(p_hash, '') !~ '^[a-f0-9]{16,64}$' then
    return json_build_object('ok', false, 'galat', 'Format kode tidak valid.');
  end if;
  insert into progres_kelas (siswa_id, kode_hash, nama, diperbarui, data)
  values (p_siswa_id, p_hash, coalesce(nullif(trim(p_nama), ''), 'Siswa'), now(), coalesce(p_data, '{}'::jsonb))
  on conflict (siswa_id) do update
    set kode_hash = excluded.kode_hash,
        nama = excluded.nama,
        diperbarui = now(),
        data = excluded.data;
  return json_build_object('ok', true);
end $$;

revoke all on function public.simpan_progres_kelas(integer, text, text, jsonb) from public;
grant execute on function public.simpan_progres_kelas(integer, text, text, jsonb) to anon, authenticated;

-- Ambil progres seluruh siswa kelas khusus untuk Admin/Guru (/kelas/admin.html)
create or replace function public.lihat_semua_progres_kelas(p_pin text) returns json
language plpgsql security definer set search_path = public as $$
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
        select siswa_id, kode_hash, nama, diperbarui, data
        from progres_kelas
        order by siswa_id asc
      ) t
    ), '[]'::json)
  );
end $$;

revoke all on function public.lihat_semua_progres_kelas(text) from public;
grant execute on function public.lihat_semua_progres_kelas(text) to anon, authenticated;
