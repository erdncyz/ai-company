# Architecture / Mimari

[🇺🇸 English](#english) | [🇹🇷 Türkçe](#türkçe)

---

<h2 id="english">🇺🇸 English</h2>

### Core Components
1. **API Server**: A Node.js backend that handles database operations, agent heartbeats, and coordination.
2. **UI**: A React-based interface to monitor agent activity, budgets, and company structures.
3. **Database**: Embedded PostgreSQL used to store goals, metrics, issues, and audit logs.
4. **Agent Adapters**: Plugins that allow different agent systems (like OpenClaw, Codex, Claude Code) to connect to the central hub.

---

<h2 id="türkçe">🇹🇷 Türkçe</h2>

### Temel Bileşenler
1. **API Sunucusu**: Veritabanı işlemlerini, ajan yaşam döngülerini ve koordinasyonu yöneten Node.js arka ucu.
2. **Kullanıcı Arayüzü (UI)**: Ajan aktivitelerini, bütçeleri ve şirket yapılarını izlemek için React tabanlı arayüz.
3. **Veritabanı**: Hedefleri, metrikleri, görevleri ve denetim kayıtlarını (audit log) tutan dahili PostgreSQL veritabanı.
4. **Ajan Adaptörleri**: OpenClaw, Codex, Claude Code gibi farklı ajan sistemlerinin merkezi sisteme bağlanmasını sağlayan eklenti yapıları.
