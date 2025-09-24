# Yakında Neler Var ?

Etkinliklere katıl, eğitimlerle geliş. **Yakında Neler Var ?**; şirket içi **etkinlik** ve **eğitim**leri tek bir platformda toplayan, Next.js 14 ve Supabase tabanlı bir web uygulamasıdır.

<p align="center">
  <img src="assets/screenshots/01-register.png" width="800" alt="Kayıt ekranı" />
</p>

## İçindekiler
- [Özellikler](#özellikler)
- [Ekran Görüntüleri](#ekran-görüntüleri)
- [Teknolojiler ve Bağımlılıklar](#teknolojiler-ve-bağımlılıklar)
- [Kurulum](#kurulum)
- [Geliştirme Komutları](#geliştirme-komutları)
- [Mimari Notlar](#mimari-notlar)

---

## Özellikler

- 🔐 **Kayıt / Giriş** akışı  
- 🗓️ **FullCalendar** ile **Aylık / Haftalık** takvim görünümleri  
- 📚 **Eğitimler** ve 🎉 **Etkinlikler** için ayrı liste/kart bileşenleri  
- 🛠️ **Admin Paneli**: eğitim ve etkinlikler için CRUD  
- ✅ **Form Doğrulama**: `react-hook-form` + `zod`  
- 🔔 **Bildirimler**: `react-toastify`  
- 🎨 **Tailwind CSS** ile modern UI, `lucide-react` ikon seti  
- ☁️ **Supabase** ile veritabanı + kimlik doğrulama  

## Ekran Görüntüleri

**Ana Sayfa & Kartlar**
<p>
  <img src="assets/screenshots/04-home-and-cards.png" width="900" alt="Ana sayfa ve kartlar" />
</p>

**Eğitimler Takvimi**
<p>
  <img src="assets/screenshots/05-trainings-calendar.png" width="900" alt="Eğitimler takvimi" />
</p>

**Admin Paneli**
<p>
  <img src="assets/screenshots/03-admin-dashboard.png" width="900" alt="Admin paneli" />
</p>

**Admin / Etkinlik Yönetimi (boş durum)**
<p>
  <img src="assets/screenshots/02-admin-events-empty.png" width="900" alt="Admin etkinlik yönetimi" />
</p>

**Kayıt Ekranı**
<p>
  <img src="assets/screenshots/01-register.png" width="600" alt="Kayıt ekranı" />
</p>


## Teknolojiler ve Bağımlılıklar

**Framework & Çekirdek**
- Next.js **14.2.5**
- React **18.3**
- TypeScript **5.5**

**UI**
- Tailwind CSS **3.4**
- lucide-react
- react-toastify

**Form & Doğrulama**
- react-hook-form
- @hookform/resolvers
- zod

**Takvim**
- @fullcalendar/react + daygrid + timegrid + interaction

**Backend / Veri**
- Supabase JS **v2**

**Geliştirme**
- PostCSS, Autoprefixer
- @types/* paketleri

## Kurulum

```bash
# 1) Repoyu klonla
git clone <repo-url>
cd yakinda-neler-var

# 2) Bağımlılıkları kur
npm install

# 3) Geliştirme sunucusu
npm run dev

# 4) Prod build
npm run build && npm start
```

## Geliştirme Komutları

- `npm run dev` – Yerel geliştirme (Next dev server)  
- `npm run build` – Prod derleme  
- `npm start` – Prod sunucuyu başlat  
- `postinstall` – Next Telemetry devre dışı  

## Mimari Notlar

- **Sayfalar & Rotalar**
  - `/` – Öne çıkan etkinlik/eğitim kartları
  - `/events` – Etkinlik listesi + takvim
  - `/trainings` – Eğitim takvimi (FullCalendar ile month/week switch)
  - `/admin` – Giriş noktası; alt sayfalarda **CRUD** akışları
  - `/auth/*` – Kayıt / Giriş bileşenleri

- **Durum ve Veri Erişimi**
  - Okumalar Server Component/Route Handler üzerinden yapılır; **cache devre dışı** bırakılmış bölümlerde `no-store` stratejileri kullanılır.
  - Formlar `react-hook-form` + `zod` ile tip güvenli doğrulanır.
  - Bildirimler `react-toastify` ile tetiklenir.

- **Takvim**
  - `@fullcalendar/react` dayGrid/timeGrid görünümleri + `interaction` ile sürükle-bırak (opsiyonel).
  - Eğitimler ve etkinlikler için ayrı veri kaynakları aynı takvime bağlanabilir.


