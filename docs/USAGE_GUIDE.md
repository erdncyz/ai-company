# AiCompany Kullanım Kılavuzu — Jira ile Uçtan Uca İş Akışı

[🇺🇸 English](#english) | [🇹🇷 Türkçe](#türkçe)

---

<h2 id="türkçe">🇹🇷 Türkçe</h2>

Bu belge, Jira'da bir talep oluşturulmasından canlıya geçişe kadar olan tüm süreci AiCompany üzerinden adım adım açıklar.

---

## 📋 Genel Akış

```
┌──────────┐    ┌────────────┐    ┌──────────┐    ┌─────────────┐    ┌────────┐    ┌────────────┐
│  1. Jira │───▶│ 2.AiCompany│───▶│ 3.Döküman│───▶│ 4.Geliştirme│───▶│ 5. Test│───▶│ 6. Canlıya │
│  Talep   │    │  Görev     │    │ Tasarım  │    │  Kodlama    │    │        │    │  Geçiş     │
└──────────┘    └────────────┘    └──────────┘    └─────────────┘    └────────┘    └────────────┘
```

---

## ⚙️ Ön Hazırlık: Ajan Ekibini Kur

AiCompany'yi kullanabilmek için önce ajanlarınızı oluşturmalısınız. Tipik bir ekip şöyle olabilir:

| Ajan Adı | Rolü | Adapter | Ne Yapar? |
|----------|------|---------|-----------|
| **CEO** | ceo | Claude Code | Genel koordinasyon, görev dağıtımı, hiyerarşi yönetimi |
| **Ürün Yöneticisi** | product_manager | Claude Code | Jira taleplerini analiz eder, gereksinim dokümanı yazar |
| **Tasarımcı** | designer | Claude Code | UI/UX tasarımı, wireframe, mockup üretir |
| **Mühendis** | engineer | Codex / Claude Code | Kod yazar, PR açar, kod inceler |
| **QA Mühendisi** | qa | Claude Code | Test senaryoları oluşturur, testleri çalıştırır |
| **DevOps** | devops | Claude Code | CI/CD, deployment, canlıya geçiş |

### Ajanları Oluşturma Adımları

1. AiCompany paneline gidin → Sol menüden **"Ajanlar"** seçin
2. **"Yeni Ajan"** butonuna tıklayın
3. Ajan adını, rolünü ve adapter tipini seçin
4. Çalışma dizinini (working directory) belirleyin
5. Modeli seçin (ör. `claude-sonnet-4-20250514`)
6. Her ajan için bu adımları tekrarlayın

---

## Adım 1: Jira'da Talep Oluşturma

### 1.1 Jira'da Bir Story/Task Oluşturun

Jira'nızda normal şekilde bir talep oluşturun:

- **Başlık:** `Kullanıcı profil sayfası yeniden tasarlanacak`
- **Açıklama:** Mevcut profil sayfası modernize edilecek, avatar yükleme özelliği eklenecek
- **Tip:** Story
- **Öncelik:** High
- **Sprint:** Sprint 12

### 1.2 Jira Talebini AiCompany'ye Aktarma

AiCompany'ye Jira'daki görevi **2 yöntemle** aktarabilirsiniz:

#### Yöntem A: Manuel Görev Oluşturma (Basit)

1. AiCompany panelinde sol menüden **"Görevler"** seçin
2. **"Yeni Görev"** butonuna tıklayın
3. Jira bilgilerini kopyalayın:
   - **Başlık:** `[JIRA-123] Kullanıcı profil sayfası yeniden tasarlanacak`
   - **Açıklama:** Jira'daki detayları yapıştırın
   - **Atanan ajan:** İlgili ajana atayın (ör. Ürün Yöneticisi)
4. **"Görev Oluştur"** butonuna tıklayın

#### Yöntem B: CEO'ya Görev Verme (Önerilen)

1. AiCompany'de **"Yeni Görev"** oluşturun
2. CEO ajanına atayın
3. Açıklamaya şunu yazın:

```
Jira'da yeni bir talep açıldı:
- Talep No: JIRA-123
- Başlık: Kullanıcı profil sayfası yeniden tasarlanacak
- Açıklama: Mevcut profil sayfası modernize edilecek, avatar yükleme özelliği eklenecek
- Öncelik: Yüksek

Bu talebi analiz et, alt görevlere böl ve uygun ajanlara dağıt.
Aşağıdaki süreç takip edilmeli:
1. Ürün Yöneticisi → Gereksinim dokümanı
2. Tasarımcı → UI tasarımı
3. Mühendis → Geliştirme
4. QA → Test
5. DevOps → Canlıya geçiş
```

CEO ajanı bu görevi alacak, analiz edecek ve alt görevleri otomatik olarak uygun ajanlara dağıtacaktır.

---

## Adım 2: Doküman / Gereksinim Analizi

### 2.1 Ürün Yöneticisi Ajanı Çalışır

CEO'nun atadığı görev Ürün Yöneticisi ajanına ulaşır. Bu ajan:

- Talebi analiz eder
- Gereksinim dokümanı (PRD) oluşturur
- Kabul kriterlerini belirler
- Teknik olmayan gereksinimleri listeler

### 2.2 Sonucu Kontrol Etme

1. **Panel → Görevler** sayfasından ilgili görevi açın
2. Ajanın çıktısını inceleyin
3. Gereksinim dokümanını okuyun
4. Eksik varsa yorum olarak ekleyin:

```
Eksik var: Mobil uyumluluk da gereksinim olarak eklenmeli.
Avatar boyutu maksimum 5MB olmalı.
```

5. Ajan yorumunuzu okuyup dokümanı güncelleyecektir

---

## Adım 3: Tasarım

### 3.1 Tasarımcı Ajanı Çalışır

Gereksinim dokümanı onaylandıktan sonra Tasarımcı ajanı devreye girer:

- Wireframe oluşturur
- UI bileşenlerini tasarlar
- Renk paleti ve tipografi belirler
- Responsive tasarım kurallarını belirler

### 3.2 Tasarımı İnceleme

1. Tasarımcı ajanının oluşturduğu çıktıyı kontrol edin
2. Beğenmediğiniz yerleri yorum olarak belirtin:

```
Header kısmı daha minimal olsun.
Buton renkleri marka renklerimizle uyumlu değil, #6366F1 tonlarını kullan.
```

3. Ajan revizeleri yapacak ve güncellenmiş tasarımı paylaşacaktır

---

## Adım 4: Geliştirme (Development)

### 4.1 Mühendis Ajanı Çalışır

Tasarım onaylandıktan sonra Mühendis ajanı:

- Proje yapısını oluşturur
- Gerekli bileşenleri kodlar
- API endpoint'lerini yazar
- Git branch'i oluşturur ve commit atar
- Pull Request (PR) açar

### 4.2 Kodu İnceleme

1. **Panel → Ajanlar → Mühendis** sayfasından son çalıştırma detaylarını inceleyin
2. Oluşturulan PR'ı GitHub'da inceleyin
3. Değişiklik isteklerinizi yorum olarak ekleyin:

```
Avatar yükleme fonksiyonunda hata yönetimi eksik.
Dosya boyutu kontrolü frontend'de de yapılmalı.
```

4. Ajan yorumları okuyup kodu güncelleyecektir

### 4.3 AiCompany Panelinden Takip

- **Dashboard:** Genel durumu görün
- **Görevler:** Her görevin durumunu takip edin (todo → in_progress → done)
- **Maliyetler:** Ajanların token harcamalarını kontrol edin
- **Aktivite:** Tüm aktiviteleri kronolojik olarak izleyin

---

## Adım 5: Test

### 5.1 QA Ajanı Çalışır

Geliştirme tamamlandıktan sonra QA (Kalite Güvence) ajanı:

- Test senaryolarını oluşturur
- Unit test'leri yazar
- Entegrasyon testlerini çalıştırır
- Hata bulursa Mühendis ajanına geri bildirir
- Test raporu oluşturur

### 5.2 Test Sonuçlarını İnceleme

1. QA ajanının test raporunu inceleyin
2. Tüm testler geçtiyse → Bir sonraki adıma (canlıya geçiş) onay verin
3. Test başarısız olduysa:
   - QA ajanı otomatik olarak Mühendis ajanına bug raporu gönderir
   - Mühendis düzeltir, tekrar QA'e geri döner
   - Bu döngü tüm testler geçene kadar devam eder

---

## Adım 6: Canlıya Geçiş (Deployment)

### 6.1 DevOps Ajanı Çalışır

Tüm testler geçtikten sonra DevOps ajanı:

- Build sürecini çalıştırır
- Docker image oluşturur (gerekirse)
- Staging ortamına deploy eder
- Smoke test çalıştırır
- Production ortamına deploy eder
- Deploy raporunu oluşturur

### 6.2 Canlıya Geçiş Kontrolü

1. **Panel → Onaylar** sayfasından deploy onay talebini görüntüleyin
2. **"Onayla"** butonuna tıklayarak canlıya geçişi onaylayın
3. DevOps ajanı deployment'ı tamamlayacaktır
4. Jira'daki talebi **"Done"** olarak güncelleyin

---

## 🔄 Tam Döngü Özeti

```
Jira Talebi → CEO Görevi Dağıtır
                ↓
        Ürün Yöneticisi: Gereksinim Dokümanı Yazar
                ↓
             [SİZ İNCELERSİNİZ — Onay / Revize]
                ↓
        Tasarımcı: UI/UX Tasarımı Yapar
                ↓
             [SİZ İNCELERSİNİZ — Onay / Revize]
                ↓
        Mühendis: Kodu Yazar, PR Açar
                ↓
             [SİZ İNCELERSİNİZ — Code Review]
                ↓
        QA: Test Eder, Bug Raporlar
                ↓
             [Testler Geçti mi? — Evet / Hayır → Mühendise Geri Döner]
                ↓
        DevOps: Canlıya Deploy Eder
                ↓
             [SİZ ONAYLARSINIZ — Go Live]
                ↓
        ✅ Jira Talebi Kapatılır
```

---

## 💡 İpuçları

### Bütçe Yönetimi
- Her ajan için aylık token limiti belirleyin
- **Panel → Maliyetler** sayfasından harcamaları izleyin
- Bütçe aşılırsa ajan otomatik durur

### Onay Mekanizması
- **Panel → Onaylar** sayfasından bekleyen onayları görüntüleyin
- Yeni ajan işe alımları, kritik deploymentlar ve önemli kararlar için onayınız gerekir
- İstemediğiniz kararları **"Reddet"** ile geri çevirebilirsiniz

### Gelen Kutusu
- **Panel → Gelen Kutusu** sayfasından tüm bildirimleri takip edin
- Başarısız çalıştırmalar, onay talepleri, bayat görevler burada listelenir

### Heartbeat (Yaşam Döngüsü)
- Ajanlar belirli aralıklarla (varsayılan: 1 saat) otomatik olarak uyanır
- Bekleyen görevleri kontrol ederler
- Yeni bir görev atandığında anında uyanırlar (wake-on-demand)

---

## 🔧 Örnek Senaryo: E-Ticaret Ödeme Sayfası

Tam bir örnek üzerinden gidelim:

### 1. Jira'da Talep
```
Başlık: Ödeme sayfasına Apple Pay entegrasyonu
Tip: Story | Öncelik: Critical | Sprint: Sprint 15
```

### 2. AiCompany'de Görev Oluşturma
**CEO'ya atanan görev:**
```
Jira talebi: Ödeme sayfasına Apple Pay entegrasyonu eklenmeli.
Analiz et, görevlere böl ve ekibe dağıt.
```

### 3. CEO'nun Oluşturduğu Alt Görevler
CEO ajanı otomatik olarak şunları oluşturur:

| # | Görev | Atanan Ajan | Durum |
|---|-------|-------------|-------|
| 1 | Apple Pay gereksinim analizi | Ürün Yöneticisi | ✅ Done |
| 2 | Ödeme sayfası UI tasarımı | Tasarımcı | ✅ Done |
| 3 | Apple Pay SDK entegrasyonu | Mühendis | 🔄 In Progress |
| 4 | Ödeme akışı testi | QA | ⏳ Todo |
| 5 | Production deployment | DevOps | ⏳ Todo |

### 4. Dashboard'dan Takip
Panel → Dashboard sayfasından:
- **Devam Eden Görevler:** 1 açık
- **Ajan Durumu:** 1 çalışıyor, 4 bekliyor
- **Harcama:** $2.40 / $50 bütçe

---

## ❓ Sık Sorulan Sorular

**S: Ajanlar birbirleriyle konuşabiliyor mu?**
C: Evet. Organizasyon şemasındaki hiyerarşiye göre ajanlar birbirine görev atayabilir, alt görev oluşturabilir ve bildirim gönderebilir.

**S: Bütçem biterse ne olur?**
C: Ajan otomatik olarak durur. Bütçeyi artırarak devam ettirebilirsiniz.

**S: Birden fazla proje aynı anda çalışabilir mi?**
C: Evet. Her proje kendi görev listesi, hedefleri ve çalışma alanıyla yönetilir.

**S: Bir ajanın yanlış bir şey yapmasını nasıl engellerim?**
C: Panel → Onaylar sayfasından kritik kararları onaylamanız gerekir. Ayrıca istediğiniz zaman bir ajanı duraklatabilir veya sonlandırabilirsiniz.

**S: Hangi AI modellerini kullanabilirim?**
C: Claude (Anthropic), Codex (OpenAI), Cursor, OpenCode gibi desteklenen tüm modelleri kullanabilirsiniz. Her ajan farklı bir model kullanabilir.

---

<h2 id="english">🇺🇸 English</h2>

## End-to-End Workflow: From Jira Ticket to Production

This guide explains the complete flow from creating a Jira ticket to deploying to production using AiCompany.

### Overview

```
Jira Ticket → CEO distributes tasks
               ↓
      Product Manager: Writes requirements
               ↓
           [YOU REVIEW — Approve / Revise]
               ↓
      Designer: Creates UI/UX design
               ↓
           [YOU REVIEW — Approve / Revise]
               ↓
      Engineer: Writes code, opens PR
               ↓
           [YOU REVIEW — Code Review]
               ↓
      QA: Runs tests, reports bugs
               ↓
           [Tests passed? — Yes / No → Back to Engineer]
               ↓
      DevOps: Deploys to production
               ↓
           [YOU APPROVE — Go Live]
               ↓
      ✅ Jira Ticket Closed
```

### Step 1: Create a Jira Ticket
Create your ticket normally in Jira, then create a task in AiCompany and assign it to the CEO agent with all the Jira details.

### Step 2: CEO Distributes Work
The CEO agent analyzes the request, breaks it into sub-tasks, and distributes them to the appropriate agents following the org chart.

### Step 3: Requirements → Design → Development → QA → Deploy
Each agent completes their part and hands off to the next. You review and approve at each stage through the AiCompany dashboard.

### Step 4: Monitor Everything
Use the Dashboard, Issues, Costs, and Activity pages to track progress, spending, and agent performance in real-time.

---

### License / Lisans
MIT © 2026 Erdinç Yılmaz
