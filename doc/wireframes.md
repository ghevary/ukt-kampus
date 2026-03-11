# EduCost.id — Wireframes & Navigation Architecture

---

## 1. Navigation Architecture

```mermaid
graph TD
    ROOT["/"] --> KAMPUS["/kampus"]
    ROOT --> PROGRAM["/program/:id"]
    ROOT --> COMPARE["/compare"]

    KAMPUS --> KAMPUS_DETAIL["/kampus/:slug"]
    KAMPUS_DETAIL --> PROGRAM

    ROOT -- search bar --> PROGRAM
    ROOT -- search bar --> KAMPUS_DETAIL

    COMPARE -- dibuka via chatbot tool --> COMPARE

    subgraph FLOATING["💬 Floating Chatbot (semua halaman)"]
        CHAT["/api/chat"]
        CHAT --> TOOL_COMPARE["tool: compare_universities\n→ render di halaman saat ini"]
        CHAT --> TOOL_PREDICT["tool: predict_ukt\n→ highlight chart"]
        CHAT --> TOOL_SEARCH["tool: search_programs\n→ daftar rekomendasi"]
    end

    ROOT -.->|selalu tersedia| FLOATING
    KAMPUS -.->|selalu tersedia| FLOATING
    KAMPUS_DETAIL -.->|selalu tersedia| FLOATING
    PROGRAM -.->|selalu tersedia| FLOATING
```

---

## 2. Routing Table

| Route | Halaman | Komponen Utama |
|---|---|---|
| `/` | Landing + Search | `<HeroSearch />` `<PopularPrograms />` |
| `/kampus` | Daftar kampus | `<UniversityGrid />` `<FilterBar />` |
| `/kampus/:slug` | Detail kampus | `<ProgramList />` `<UniStats />` |
| `/program/:id` | Detail prodi | `<UKTChart />` `<PredictionTable />` |
| `/compare` | Hasil compare | `<CompareResultCard />` (biasanya via chatbot) |

Floating `<ChatBot />` tersedia di **semua route** via `layout.tsx`.

---

## 3. ASCII Wireframes

### 3.1 — Landing Page (`/`)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  HEADER                                                                 │
│  [EduCost.id]                              [Kampus] [Bandingkan] [?]   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                  Transparansi Biaya Kuliah Indonesia                    │
│               Data UKT real dari sumber resmi universitas               │
│                                                                         │
│    ┌──────────────────────────────────────────────────┐  ┌──────────┐  │
│    │  🔍  Cari universitas atau program studi...      │  │  Cari    │  │
│    └──────────────────────────────────────────────────┘  └──────────┘  │
│                                                                         │
│    Filter cepat:  [Negeri ▾]  [Kota ▾]  [Budget ▾]  [Jurusan ▾]      │
│                                                                         │
├─────────────────────────────────────────────────────────────────────────┤
│  Prodi Populer                                                          │
│                                                                         │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐        │
│  │ 🏛️ UNDIP        │  │ 🏛️ UGM          │  │ 🏛️ ITS          │        │
│  │ Informatika     │  │ Teknologi Info  │  │ Teknik Inform.  │        │
│  │ S1 · Semarang   │  │ S1 · Yogyakarta │  │ S1 · Surabaya   │        │
│  │ ─────────────── │  │ ─────────────── │  │ ─────────────── │        │
│  │ UKT Tertinggi   │  │ UKT Tertinggi   │  │ UKT Tertinggi   │        │
│  │  Rp 8.500.000   │  │  Rp 9.000.000   │  │  Rp 12.500.000  │        │
│  │ UKT Terendah    │  │ UKT Terendah    │  │ UKT Terendah    │        │
│  │    Rp 500.000   │  │    Rp 500.000   │  │    Rp 500.000   │        │
│  │                 │  │                 │  │                 │        │
│  │  [Lihat Detail] │  │  [Lihat Detail] │  │  [Lihat Detail] │        │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘        │
│                                                                         │
│                         [Lihat Semua Kampus →]                          │
│                                                                         │
├─────────────────────────────────────────────────────────────────────────┤
│  FOOTER  ·  Data bersumber dari situs resmi universitas  ·  2025       │
└─────────────────────────────────────────────────────────────────────────┘
                                                             ┌───────────┐
                                                             │ 💬        │
                                                             │ Tanya AI  │
                                                             └───────────┘
```

---

### 3.2 — Daftar Kampus (`/kampus`)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  HEADER                                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Semua Universitas                           48 kampus ditemukan        │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Filter:  [Negeri ▾]  [Jawa Tengah ▾]  [Unggul ▾]  [Reset]      │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  ┌───────────────────────────────────────┐  ┌─────────────────────┐    │
│  │ 🏛️ Universitas Diponegoro (UNDIP)      │  │ Kota: Semarang      │    │
│  │ PTN · Akreditasi: Unggul              │  │ 📚 23 prodi         │    │
│  │                                       │  │ UKT Rp500rb–8,5jt  │    │
│  │                           [Lihat →]   │  └─────────────────────┘    │
│  └───────────────────────────────────────┘                             │
│                                                                         │
│  ┌───────────────────────────────────────┐  ┌─────────────────────┐    │
│  │ 🏛️ Universitas Negeri Semarang (UNNES) │  │ Kota: Semarang      │    │
│  │ PTN · Akreditasi: Unggul              │  │ 📚 18 prodi         │    │
│  │                                       │  │ UKT Rp500rb–7jt    │    │
│  │                           [Lihat →]   │  └─────────────────────┘    │
│  └───────────────────────────────────────┘                             │
│                                                                         │
│  ┌───────────────────────────────────────┐  ┌─────────────────────┐    │
│  │ 🏛️ Universitas Dian Nuswantoro (UDINUS)│  │ Kota: Semarang      │    │
│  │ PTS · Akreditasi: Baik Sekali         │  │ 📚 12 prodi         │    │
│  │                                       │  │ UKT Rp3jt–6jt      │    │
│  │                           [Lihat →]   │  └─────────────────────┘    │
│  └───────────────────────────────────────┘                             │
│                                                                         │
│                    [1] [2] [3] ... [8]  →                               │
└─────────────────────────────────────────────────────────────────────────┘
```

---

### 3.3 — Detail Kampus (`/kampus/:slug`)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  HEADER                                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ← Kembali   Universitas Diponegoro (UNDIP)    Semarang · PTN · Unggul │
│                                                                         │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐            │
│  │   23           │  │  Rp 500rb      │  │  Rp 8,5jt      │            │
│  │   Program Studi│  │  UKT Terendah  │  │  UKT Tertinggi │            │
│  └────────────────┘  └────────────────┘  └────────────────┘            │
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Filter:  [Semua Fakultas ▾]  [S1 ▾]  [🔍 Cari prodi...]       │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  Fakultas Sains dan Matematika                                          │
│  ┌──────────────────────────────────┐  ┌─────────────────────────────┐ │
│  │ Informatika · S1                 │  │ Matematika · S1             │ │
│  │ UKT: Rp 500rb – 8.500.000       │  │ UKT: Rp 500rb – 7.000.000  │ │
│  │ Data 2024/2025 ✓ Verified        │  │ Data 2024/2025 ✓ Verified   │ │
│  │                    [Lihat Chart] │  │                [Lihat Chart] │ │
│  └──────────────────────────────────┘  └─────────────────────────────┘ │
│                                                                         │
│  Fakultas Teknik                                                        │
│  ┌──────────────────────────────────┐  ┌─────────────────────────────┐ │
│  │ Teknik Sipil · S1                │  │ Teknik Mesin · S1           │ │
│  │ UKT: Rp 500rb – 9.500.000       │  │ UKT: Rp 500rb – 9.000.000  │ │
│  │ Data 2024/2025 ✓ Verified        │  │ ⚠️ Belum terverifikasi      │ │
│  │                    [Lihat Chart] │  │                [Lihat Chart] │ │
│  └──────────────────────────────────┘  └─────────────────────────────┘ │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

### 3.4 — Detail Program Studi (`/program/:id`)

> **Catatan UKT Golongan:**
> Setiap program studi di universitas Indonesia umumnya memiliki beberapa
> golongan (tier) UKT, misalnya Kedokteran bisa punya 5 golongan dan
> Informatika punya 8 golongan. Setiap golongan memiliki biaya yang berbeda.
> Jumlah golongan bervariasi antar jurusan dan universitas.

```
┌─────────────────────────────────────────────────────────────────────────┐
│  HEADER                                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ← UNDIP   Informatika · S1 · Fak. Sains dan Matematika  ✓ Verified   │
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │
│  │  Rp 500.000  │  │ Rp 8.500.000 │  │  8 Golongan  │  │   2024/25  │ │
│  │  UKT Gol. 1  │  │  UKT Gol. 8  │  │  Tersedia    │  │  Data Terkini│ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └────────────┘ │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Tren UKT Historis + Prediksi                                     │  │
│  │                                                                   │  │
│  │         Band = area antara Gol. 1 (min) dan Gol. 8 (max)         │  │
│  │         Gol. 1 & Gol. 8 = garis tebal selalu tampil              │  │
│  │         Gol. terpilih = garis berwarna di dalam band              │  │
│  │         Prediksi = garis putus-putus mengikuti tier yg dipilih    │  │
│  │                                                                   │  │
│  │  10jt │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░╌ ╌ ╌░✦ 9,8jt Gol.8 │  │
│  │       │ ░░░░░░░░░░░░░░░░░░░░━━━━━━━━━━━━━━━░░░░░░  ← Gol.8 tebal│  │
│  │   8jt │ ░░░░░░░░░░━━━━━━━━━━░░░░░░░░░░░░░░░░░░╌ ╌ ╌ ✦ ← pred  │  │
│  │       │ ░░░░━━━━━━░░░░░░░░░░░░░░░░  ┌───────────────────────┐   │  │
│  │   6jt │ ░░░░░░░░░░░░░░░░░░░░░░░░░░  │ ━━━ Gol. 1 (terendah) │   │  │
│  │       │ ░░░░░░░░░░░░░░░░░░░─ ─ ─ ─  │ ━━━ Gol. 8 (tertinggi)│   │  │
│  │   4jt │ ░░░░░░░░░░░░░░░○─────○──○   │ ─── Gol. 5 (dipilih)  │   │  │
│  │       │ ░░░░░░░░○──○───░░░░░░░░░░░   │ ░░░ Band (min–max)    │   │  │
│  │   2jt │ ░░░○──○─░░░░░░░░░░░░░░░░░░   │ ╌╌╌ Prediksi          │   │  │
│  │       │ ░░░░░░░░░░░░░░░░░░░░░░░░░░   └───────────────────────┘   │  │
│  │  500r │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╌ ╌ ╌ ✦ 600r Gol.1       │  │
│  │       └───────────────────────────────────────────────────────── │  │
│  │         2019  2020  2021  2022  2023  2024 │ 2025  2026  2027    │  │
│  │                  data historis              │     prediksi        │  │
│  │                                                                   │  │
│  │  ── Pilih Golongan ─────────────────────────────────────────────  │  │
│  │                                                                   │  │
│  │  [● Gol.1] [○ Gol.2] [○ Gol.3] [○ Gol.4] [● Gol.5]            │  │
│  │  [○ Gol.6] [○ Gol.7] [● Gol.8]                                  │  │
│  │                                                                   │  │
│  │  ℹ️  Gol. 1 dan Gol. tertinggi selalu tampil.                    │  │
│  │     Klik golongan lain untuk menampilkan garisnya di dalam band. │  │
│  │     Prediksi (garis putus-putus) mengikuti golongan yg dipilih.  │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  Rincian UKT per Golongan — 2024/2025                                   │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Gol │ Label                │ Per Semester  │ Estimasi 8 Semester │  │
│  │  ────┼──────────────────────┼───────────────┼─────────────────────│  │
│  │   1  │ Paling bersubsidi    │    Rp 500.000 │       Rp  4.000.000 │  │
│  │   2  │                      │  Rp 1.000.000 │       Rp  8.000.000 │  │
│  │   3  │                      │  Rp 3.000.000 │       Rp 24.000.000 │  │
│  │   4  │                      │  Rp 4.500.000 │       Rp 36.000.000 │  │
│  │   5  │                      │  Rp 5.500.000 │       Rp 44.000.000 │  │
│  │   6  │                      │  Rp 6.500.000 │       Rp 52.000.000 │  │
│  │   7  │                      │  Rp 7.500.000 │       Rp 60.000.000 │  │
│  │   8  │ Non-subsidi (maks)   │  Rp 8.500.000 │       Rp 68.000.000 │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  Prediksi UKT Golongan Terpilih (Gol. 5)                               │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Tahun    │ Prediksi Per Semester │ Estimasi 8 Semester │ Kenaikan │  │
│  │  ─────────┼──────────────────────┼─────────────────────┼──────────│  │
│  │  2025/26  │       Rp 5.800.000   │      Rp 46.400.000  │  +5,5%   │  │
│  │  2026/27  │       Rp 6.100.000   │      Rp 48.800.000  │  +5,2%   │  │
│  │  2027/28  │       Rp 6.400.000   │      Rp 51.200.000  │  +4,9%   │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│  ℹ️  Prediksi berdasarkan 60% tren historis + 40% inflasi.             │
│  📄 Sumber: pmb.undip.ac.id/...  · Diverifikasi: Jan 2025              │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Perilaku Interaktif Chart UKT

| State | Tampilan Chart |
|---|---|
| **Default** | Band (area `░` antara Gol. 1 dan Gol. tertinggi) + 2 garis tebal (`━━━`) untuk Gol. 1 dan Gol. tertinggi |
| **User klik Gol. N** | Garis Gol. N (`───`) muncul di dalam band. Prediksi (garis putus-putus `╌╌╌`) berubah mengikuti Gol. N yang dipilih |
| **Multiple selection** | Bisa pilih beberapa golongan sekaligus; semua garis tampil di dalam band |
| **Prediksi** | Selalu menampilkan dashed line untuk Gol. 1, Gol. tertinggi, dan semua Gol. yang sedang dipilih |

#### Variasi Jumlah Golongan per Prodi

| Program Studi | Universitas | Jumlah Golongan | Range UKT |
|---|---|---|---|
| Kedokteran | UNDIP | 5 | Rp 1jt – Rp 15jt |
| Informatika | UNDIP | 8 | Rp 500rb – Rp 8,5jt |
| Teknik Sipil | ITS | 6 | Rp 500rb – Rp 10jt |
| Farmasi | UGM | 7 | Rp 500rb – Rp 12jt |

> **Implementasi Note:**
> Komponen `<UKTChart />` harus dinamis — jumlah golongan dan selector
> disesuaikan berdasarkan data prodi. Tidak semua prodi punya 8 golongan;
> chart dan tier selector harus di-generate dari data.

---

### 3.5 — Floating Chatbot (semua halaman)

```
                                          ┌───────────────────────────┐
                                          │ 💬 EduBot                 │
                                          ├───────────────────────────┤
                                          │                           │
                                          │  🤖 Halo! Tanya saya     │
                                          │  soal biaya kuliah,       │
                                          │  perbandingan kampus,     │
                                          │  atau rekomendasi prodi.  │
                                          │                           │
                                          │  ─────────────────────── │
                                          │                           │
                                          │  👤 bandingkan informatika│
                                          │     UNDIP dan ITS         │
                                          │                           │
                                          │  🤖 Mengambil data...    │
                                          │     ⏳ [compare tool]     │
                                          │                           │
                                          │  🤖 Berikut perbandingan: │
                                          │  UNDIP lebih terjangkau   │
                                          │  (maks Rp 8,5jt vs 12,5jt│
                                          │  ITS), tapi ITS punya     │
                                          │  akreditasi internasional.│
                                          │  → Hasil tampil di bawah  │
                                          │                           │
                                          ├───────────────────────────┤
                                          │ ┌─────────────────────┐   │
                                          │ │ Tanya sesuatu...    │   │
                                          │ └─────────────────────┘   │
                                          │                   [Kirim] │
                                          └───────────────────────────┘
                                                          ▲
                                                   ┌──────┘
                                                   │  fixed bottom-right
```

---

### 3.6 — Compare Result Cards (ditampilkan di halaman setelah tool chatbot dipanggil)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Hasil Perbandingan                                              [✕ Tutup│
│  Informatika UNDIP  vs  Teknik Informatika ITS                          │
├──────────────────────────────────┬──────────────────────────────────────┤
│  🏛️ UNDIP                        │  🏛️ ITS                              │
│  Informatika · S1 · Semarang     │  Teknik Informatika · S1 · Surabaya  │
│                                  │                                      │
│  UKT 2024/2025                   │  UKT 2024/2025                       │
│  Gol 1: Rp    500.000            │  Kat 1: Rp    500.000               │
│  Gol 4: Rp  4.500.000            │  Kat 5: Rp  6.500.000               │
│  Gol 8: Rp  8.500.000            │  Kat 9: Rp 12.500.000               │
│                                  │                                      │
│  Akreditasi: Unggul              │  Akreditasi: Unggul                  │
│  Status:     PTN                 │  Status:     PTN                     │
│                                  │                                      │
│  ✅ Lebih murah                  │  ✅ Lebih bergengsi (QS Ranked)      │
│  ✅ Di Jawa Tengah               │  ✅ Kurikulum teknik lebih fokus     │
├──────────────────────────────────┴──────────────────────────────────────┤
│                                                                         │
│  [Lihat Chart UNDIP]                            [Lihat Chart ITS]       │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Data Flow Diagram

```mermaid
flowchart LR
    U([👤 User])

    subgraph NEXT["Next.js App"]
        PAGE["Page Component"]
        CHAT_ROUTE["/api/chat"]
        UKT_ROUTE["/api/ukt/:id"]
        PRED_ROUTE["/api/ukt/predict"]
    end

    subgraph DB["PostgreSQL (Docker)"]
        UKT_TABLE[("ukt_records\n✓ verified only")]
        INFL_TABLE[("inflation_rates")]
        PROG_TABLE[("programs +\nuniversities")]
    end

    subgraph AI["Google AI"]
        GEMINI["Gemini 2.0 Flash\n(chat + tool calling)"]
    end

    U -->|buka halaman prodi| PAGE
    PAGE -->|fetch| UKT_ROUTE
    UKT_ROUTE -->|Drizzle SELECT| UKT_TABLE
    UKT_TABLE -->|data aktual| PAGE

    PAGE -->|fetch prediksi| PRED_ROUTE
    PRED_ROUTE -->|SELECT history| UKT_TABLE
    PRED_ROUTE -->|SELECT inflasi| INFL_TABLE
    PRED_ROUTE -->|"60% tren + 40% inflasi\n(kalkulasi server-side)"| PAGE

    U -->|ketik di chatbot| CHAT_ROUTE
    CHAT_ROUTE -->|streamText| GEMINI
    GEMINI -->|"tool call:\ncompare / predict / search"| CHAT_ROUTE
    CHAT_ROUTE -->|Drizzle query| PROG_TABLE
    CHAT_ROUTE -->|Drizzle query| UKT_TABLE
    PROG_TABLE --> CHAT_ROUTE
    UKT_TABLE --> CHAT_ROUTE
    CHAT_ROUTE -->|stream response| U
```

---

## 5. Component Tree

```mermaid
graph TD
    ROOT["layout.tsx\n(semua halaman)"]
    ROOT --> HEADER["<Header />"]
    ROOT --> CHAT["<FloatingChat />\n(fixed, semua route)"]
    ROOT --> OUTLET["<slot /> (konten halaman)"]

    OUTLET --> PAGE_HOME["page.tsx\nLanding"]
    OUTLET --> PAGE_KAMPUS["kampus/page.tsx\nDaftar Kampus"]
    OUTLET --> PAGE_SLUG["kampus/[slug]/page.tsx\nDetail Kampus"]
    OUTLET --> PAGE_PROG["program/[id]/page.tsx\nDetail Program Studi"]

    PAGE_HOME --> HERO["<HeroSearch />"]
    PAGE_HOME --> POPULAR["<PopularPrograms />"]

    PAGE_KAMPUS --> FILTER["<FilterBar />"]
    PAGE_KAMPUS --> GRID["<UniversityGrid />"]

    PAGE_SLUG --> STATS["<UniStats />\n(stat cards)"]
    PAGE_SLUG --> PROGLIST["<ProgramList />"]

    PAGE_PROG --> CHART["<UKTChart />\n(Recharts)"]
    PAGE_PROG --> TABLE["<UKTDetailTable />"]

    CHAT --> MSGLIST["<MessageList />"]
    CHAT --> INPUT["<InputBar />"]
    CHAT --> COMPARE["<CompareResultCard />\n(conditional)"]
```

---

## 6. State Flow Chatbot

```mermaid
sequenceDiagram
    actor User
    participant Chat as FloatingChat
    participant API as /api/chat
    participant Gemini
    participant DB as PostgreSQL

    User->>Chat: "bandingkan UNDIP dan ITS"
    Chat->>API: POST {messages}
    API->>Gemini: streamText(messages, tools)

    Gemini-->>API: tool_call: compare_universities
    Note over API,DB: Tool execute()
    API->>DB: Drizzle query (programs + uktRecords)
    DB-->>API: data verified
    API-->>Gemini: tool_result: {programs: [...]}

    Gemini-->>API: stream teks ringkasan
    API-->>Chat: UIMessageStream
    Chat-->>User: teks muncul bertahap

    Note over Chat,User: onToolCall callback
    Chat->>Chat: setCompareData(result)
    Chat-->>User: <CompareResultCard /> muncul di halaman
```