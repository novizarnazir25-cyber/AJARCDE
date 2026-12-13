# Panduan Integrasi Halaman Depan AJARCDE 2027 ke Website OJS 3 (`ajarcde-safe-network.org`)

Paket desain ini mereplikasi tata letak editorial modern **ScienceDirect** (beracuan pada halaman jurnal *Journal of Functional Foods*) yang disesuaikan sepenuhnya untuk pembaruan **AJARCDE Edisi 2027 (Volume 11)** dengan struktur kepemimpinan editorial:
- **Editor-in-Chief:** Prof. Dr. Novizar Nazir (*Andalas University, Indonesia*)
- **Co-Editor-in-Chief:** Prof. Dr. Azwani Mat Lazim (*Universiti Kebangsaan Malaysia, Malaysia*)

---

## 1. Struktur File yang Dihasilkan

| File | Fungsi |
| :--- | :--- |
| `index.html` | Prototipe lengkap halaman depan AJARCDE 2027 bergaya ScienceDirect (langsung bisa dibuka di browser). |
| `styles.css` | Stylesheet editorial modular dengan palet warna ScienceDirect (`#007398`, `#e9711c`, `#0b6b57`), tipografi *Source Serif 4* & *Source Sans 3*, serta responsif desktop/mobile. |
| `app.js` | Interaktivitas tab artikel (*Latest published*, *Articles in press*, *Most downloaded*, *Most cited*), pencarian langsung (*Search in this journal*), pratinjau abstrak inline, salin sitasi APA, dan modal *Aims & Scope* / *Editorial Board*. |
| `assets/ajarcde-cover-official.jpg` | Sampul resmi jurnal AJARCDE (`e-ISSN 2581-0405`, hijau zaitun & oranye, diterbitkan oleh SAFE-Network). |
| `assets/safe-network-logo.png` | Logo resmi SAFE-Network untuk header, blok indexing, dan footer. |

---

## 2. Cara Menerapkan ke OJS 3 (`ajarcde-safe-network.org`)

Ada **2 opsi penerapan** di Open Journal Systems (OJS 3.3 / 3.4):

### Opsi A — Custom Child Theme OJS 3 (Direkomendasikan untuk Produksi 2027)
Opsi ini mengintegrasikan halaman depan langsung dengan database artikel OJS sehingga artikel terbaru di tab **Latest published** terisi otomatis setiap kali terbitan baru dipublikasikan.

1. Buat folder plugin child theme baru di server OJS:
   ```text
   plugins/themes/ajarcde2027/
   ├── Ajarcde2027ThemePlugin.inc.php   (atau .php untuk OJS 3.4)
   ├── version.xml
   ├── styles/
   │   └── ajarcde2027.css              <-- salin dari styles.css
   ├── js/
   │   └── ajarcde2027.js               <-- salin dari app.js
   ├── images/
   │   ├── ajarcde-cover-official.jpg   <-- salin dari assets/ajarcde-cover-official.jpg
   │   └── safe-network-logo.png        <-- salin dari assets/safe-network-logo.png
   └── templates/
       └── frontend/
           └── pages/
               └── indexJournal.tpl     <-- adaptasi Smarty dari index.html
   ```

2. Pada `Ajarcde2027ThemePlugin.inc.php`, warisi `default` theme dan muat stylesheet serta script:
   ```php
   <?php
   import('lib.pkp.classes.plugins.ThemePlugin');
   class Ajarcde2027ThemePlugin extends ThemePlugin {
       public function init() {
           $this->setParent('defaultthemeplugin');
           $this->addStyle('ajarcde2027-fonts', 'https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600;700&family=Source+Serif+4:wght@500;600;700&display=swap', ['baseUrl' => '']);
           $this->addStyle('ajarcde2027-css', 'styles/ajarcde2027.css');
           $this->addScript('ajarcde2027-js', 'js/ajarcde2027.js');
       }
       public function getDisplayName() { return 'AJARCDE 2027 (ScienceDirect Style)'; }
       public function getDescription() { return 'Modern ScienceDirect-inspired OJS 3 theme for AJARCDE 2027 renewal.'; }
   }
   ```

3. Di `templates/frontend/pages/indexJournal.tpl`, ganti daftar artikel statis pada bagian **Articles** dengan loop dinamis OJS Smarty:
   ```smarty
   {if $issue && $publishedSubmissions}
     <div class="articles-grid">
       {foreach from=$publishedSubmissions item=section}
         {foreach from=$section.articles item=article}
           <article class="article-card">
             <div class="article-meta-top">
               <span class="article-type">{$section.title|escape}</span>
               <span class="article-oa-pill"><span class="oa-dot"></span>Open access</span>
             </div>
             <h3 class="article-title">
               <a href="{url page="article" op="view" path=$article->getBestArticleId()}">
                 {$article->getLocalizedTitle()|strip_unsafe_html}
               </a>
             </h3>
             <p class="article-authors">{$article->getAuthorString()|escape}</p>
             <p class="article-issue-line">
               {$issue->getIssueIdentification()|escape}
               {if $article->getStoredPubId('doi')}
                 &nbsp;•&nbsp; DOI: {$article->getStoredPubId('doi')|escape}
               {/if}
             </p>
             <div class="article-actions">
               {foreach from=$article->getGalleys() item=galley}
                 <a class="article-action-btn" href="{url page="article" op="view" path=$article->getBestArticleId()|to_array:$galley->getBestGalleyId()}">
                   View {$galley->getGalleyLabel()|escape}
                 </a>
               {/foreach}
             </div>
           </article>
         {/foreach}
       {/foreach}
     </div>
   {/if}
   ```

4. Aktifkan tema melalui **Dashboard OJS → Settings → Website → Plugins → Installed Plugins**, lalu pilih tema di **Settings → Website → Appearance → Theme**.

---

### Opsi B — Unggah Cepat Cover & CSS di Tema OJS Bawaan (Tanpa Akses Server FTP)
Jika sementara ini pengelola hanya memiliki akses admin dashboard OJS:
1. Unggah `assets/ajarcde-cover-official.jpg` di **Settings → Website → Appearance → Setup → Journal Thumbnail / Homepage Image**.
2. Unggah bagian warna & tipografi dari `styles.css` melalui **Settings → Website → Appearance → Advanced → Journal style sheet**.
3. Masukkan blok **About the Journal** dan kartu **Editorial Leadership (Prof. Dr. Novizar Nazir & Prof. Dr. Azwani Mat Lazim)** ke **Settings → Journal → Masthead → About the Journal** atau blok HTML di **Additional Content**.

---

## 3. Data yang Dapat Diperbarui Berkala oleh Tim Editorial
- **Metrik Hero & Journal Insights:** Angka *Time to first decision (7 days)*, *Review time (14 days)*, *Submission to acceptance (30 days)*, dan *Acceptance to online (7 days)* saat ini menggunakan benchmark target 2027 — silakan sesuaikan dengan data riil laporan tahunan **OJS Statistics → Editorial Activity**.
- **Special Issues & Calls for Papers 2027:** Tanggal batas pengumpulan (*submission deadlines*) dan nama *Guest Editors* di `index.html` dapat langsung disunting sesuai agenda konferensi SAFE-Network 2027.
