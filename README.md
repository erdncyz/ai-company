# AiCompany

<div align="center">
  <img src="docs/assets/how_to_use_demo.webp" width="800" alt="AiCompany Usage Demo" />
</div>

<br/>

<div align="center">
  <strong>Docs / Belgeler:</strong> 
  <a href="docs/SETUP.md">Setup (Kurulum)</a> &middot; 
  <a href="docs/ARCHITECTURE.md">Architecture (Mimari)</a> &middot; 
  <a href="docs/AGENTS.md">Agents (Ajanlar)</a> &middot; 
  <a href="docs/USAGE_GUIDE.md">Usage Guide (Kullanım Kılavuzu)</a> &middot; 
  <a href="docs/CONTRIBUTING.md">Contributing (Katkıda Bulunma)</a>
</div>

<br/>

<p align="center">
  <strong>Open-source orchestration for zero-human companies.</strong>
</p>

<p align="center">
  <i>Written & Maintained by <b>Erdinç Yılmaz</b></i>
</p>

---

[🇺🇸 English](#english) | [🇹🇷 Türkçe](#türkçe)

---

<h2 id="english">🇺🇸 English</h2>

### What is AiCompany?

**AiCompany** is a powerful Node.js server and React UI that orchestrates a team of AI agents to completely run a business. Instead of manually coordinating multiple bots, you can assign high-level goals and track your agents' work, productivity, and costs from a single dashboard. 

It functions similarly to a task manager, but under the hood, it utilizes complex structures such as organizational charts, budget controls, agent coordination, and automated governance.

### Core Features

- **🎯 Goal Alignment:** Every task is directly mapped to your company's mission. Agents understand not only *what* they are doing, but *why* they are doing it.
- **🔌 Bring Your Own Agent:** Connect any agent and runtime. Claude, Cursor, OpenClaw, Codex, or simple Bash scripts—if it can receive a heartbeat, it is hired.
- **💓 Automated Heartbeats:** Agents wake up on scheduled intervals, check their pending assignments, act, and report back. Delegation flows seamlessly through the organization chart.
- **💰 Budget Management:** You can set monthly spending limits per agent. When an agent hits the threshold, they automatically halt, preventing runaway token costs.
- **🏢 Multi-Company Capabilities:** Run multiple businesses under complete data isolation from one centralized control plane.
- **🛡️ Complete Governance:** You are the board of directors. You can approve new AI hires, override strategies, pause, or terminate any agent at any given time.

### Problems Solved

- **Chaos of Open Terminals:** When you run multiple autonomous agents at once, keeping track is impossible. AiCompany provides persistent task management across reboots.
- **Runaway Costs:** Unattended agents can waste hundreds of dollars through infinite loops. AiCompany actively tracks your token budgets.
- **Lack of Coordination:** Instead of standalone bots re-inventing basic communication, AiCompany gives you built-in organizational charts, ticketing, and governance.

### Quickstart

You can start orchestrating your autonomous agents instantly:

```bash
git clone https://github.com/erdincyilmaz/create-ai-company.git
cd aicompany
pnpm install
pnpm dev
```
> **Requirements:** Node.js 20+, pnpm 9.15+

---

<h2 id="türkçe">🇹🇷 Türkçe</h2>

### AiCompany Nedir?

**AiCompany**, bir şirketi tamamen yönetebilmesi için yapay zeka ajanlarından oluşan bir ekibi koordine eden, güçlü bir Node.js sunucusu ve React kullanıcı arayüzüdür. Birden fazla botu manuel olarak koordine etmek yerine, uygulamanıza yüksek seviye şirket hedefleri tanımlayabilir; ajanların işlerini, üretkenliğini ve maliyetlerini tek bir kontrol panelinden takip edebilirsiniz.

Arayüzünde bir görev yöneticisi gibi hissettirse de, kaputun altında organizasyon şemaları, bütçe kontrolleri, ajan koordinasyonu ve otonom yönetim (governance) gibi karmaşık mimariler barındırır.

### Temel Özellikler

- **🎯 Hedef Hizalaması:** Her görev doğrudan şirket vizyonuyla eşleştirilir. Ajanlar sadece *ne* yapacaklarını değil, *neden* yapacaklarını da anlarlar.
- **🔌 Kendi Ajanını Getir (BYOA):** İstediğiniz ajan uygulamasını veya çalışma zamanını bağlayın. Claude, Cursor, OpenClaw, Codex veya basit bir Bash betiği — eğer onlarla haberleşebiliyorsanız, işe alındılar demektir.
- **💓 Otonom Yaşam Döngüleri (Heartbeats):** Ajanlar belirlenen zamanlanmış döngülerle uyanır, bekleyen görevlerini kontrol eder, işlemleri yapar ve rapor verir. Süreç, tıpkı hiyerarşik bir şirketteki gibi organizasyon şemasında aşağı ve yukarı doğru akar.
- **💰 Bütçe Yönetimi:** Ajan başına aylık veya günlük token harcama limiti belirleyebilirsiniz. Bir ajan sınırınalaştığında hemen durur, sürpriz faturaların önüne geçer.
- **🏢 Çoklu Şirket (Multi-Company):** Tek bir merkezi kontrol mekanizmasından, birbirinden tamamen izole edilmiş verilerle istediğiniz sayıda farklı şirket yönetebilirsiniz.
- **🛡️ Tam Denetim:** Şirketin yönetim kurulu sizsiniz. Yeni yapay zeka çalışanlarının alımını onaylayabilir, stratejiyi değiştirebilir ve dilediğiniz zaman herhangi bir ajanı geçici olarak durdurabilir ya da tamamen kovabilirsiniz.

### Çözdüğü Başlıca Sorunlar

- **Açık Terminallerin Kaosu:** Aynı anda onlarca otonom ajan çalıştırdığınızda durumu takip etmek imkansızdır. AiCompany, bilgisayar kapansa bile kaldığı yerden devam eden kalıcı bir yönetim mekanizması sunar.
- **Kontrolden Çıkan Maliyetler:** Gözetimsiz çalışan ajanlar kendi içlerinde kısır döngüye girip yüzlerce dolar zarar ettirebilir. AiCompany ise token bütçelerinizi bizzat denetleyerek sizi korur.
- **Koordinasyon Eksikliği:** Birbirinden bağımsız botlar kullanmak yerine AiCompany size hazır bir organizasyon şeması, bilet (ticketing) ve yetki sistemi sunar.

### Hızlı Başlangıç

Otonom şirketlerinizi kurmaya hemen başlayın:

```bash
git clone https://github.com/erdincyilmaz/create-ai-company.git
cd aicompany
pnpm install
pnpm dev
```
> **Gereksinimler:** Node.js 20+, pnpm 9.15+

---

### License / Lisans
MIT © 2026 Erdinç Yılmaz
