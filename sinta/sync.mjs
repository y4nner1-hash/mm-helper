// Sinkron daftar dosen (ID SINTA + nama) prodi S2 Manajemen UNIKU dari SINTA ke sinta/dosen.json.
// Dijalankan harian oleh GitHub Actions. Hanya menulis berkas bila daftar dosen berubah.
// Bila SINTA gagal dibuka atau hasilnya kosong, berkas lama dibiarkan (tidak pernah dikosongkan).
import { readFileSync, writeFileSync } from 'node:fs';

const URL_SINTA = 'https://sinta.kemdiktisaintek.go.id/departments/authors/1426/B61AF874-64FD-478A-B4E5-8284667C0A05/DF6FCC7C-CFDD-46D4-9A27-C5EB166E4E07';
const OUT = new URL('./dosen.json', import.meta.url);

const dec = s => s.replace(/&amp;/g, '&').replace(/&#039;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

async function get(page) {
  const r = await fetch(URL_SINTA + (page > 1 ? '?page=' + page : ''), { headers: { 'User-Agent': 'Mozilla/5.0 (mm-helper sinkron dosen)' } });
  if (!r.ok) throw new Error('SINTA HTTP ' + r.status);
  return r.text();
}

function parse(html) {
  const out = [];
  // Setiap dosen: <img ... class="img-thumbnail avatar"> lalu <div class="profile-name"><a href=".../authors/profile/ID">NAMA</a>
  // Foto TIDAK diambil: keputusan Kaprodi 12 Des 2026, wajah dosen tidak ditampilkan di web/game.
  const re = /<div class="profile-name">\s*<a href="[^"]*\/authors\/profile\/(\d+)"[^>]*>([^<]+)<\/a>/g;
  let m;
  while ((m = re.exec(html))) out.push({ id: m[1], nama: dec(m[2]) });
  const total = (html.match(/Total Records\s*(\d+)/) || [])[1];
  return { out, total: total ? +total : null };
}

let dosen = [], total = null;
for (let p = 1; p <= 5; p++) {
  const { out, total: t } = parse(await get(p));
  if (t != null) total = t;
  out.forEach(d => { if (!dosen.some(x => x.id === d.id)) dosen.push(d); });
  if (!out.length || (total != null && dosen.length >= total)) break;
}
if (!dosen.length) throw new Error('Tidak ada dosen terbaca. Struktur halaman SINTA mungkin berubah. Berkas lama dipertahankan.');
if (total != null && dosen.length !== total) throw new Error(`Terbaca ${dosen.length} dari ${total} dosen. Berkas lama dipertahankan.`);

let old = null;
try { old = JSON.parse(readFileSync(OUT, 'utf8')); } catch {}
const sama = old && JSON.stringify(old.dosen) === JSON.stringify(dosen);
if (sama) { console.log('Tidak ada perubahan:', dosen.length, 'dosen.'); process.exit(0); }
const data = {
  sumber: URL_SINTA,
  prodi: 'Manajemen (S2) Universitas Kuningan, kode prodi 61101',
  diperbarui: new Date().toISOString().slice(0, 10),
  dosen
};
writeFileSync(OUT, JSON.stringify(data, null, 1) + '\n');
console.log('Diperbarui:', dosen.map(d => d.nama).join(', '));
