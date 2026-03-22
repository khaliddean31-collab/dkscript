# 🚀 DkLang (DkScript) 

[![npm version](https://img.shields.io/npm/v/dklang.svg?style=flat-square)](https://www.npmjs.com/package/dklang)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![DkLang](https://img.shields.io/badge/Language-DkLang-blue?style=flat-square)](https://github.com/dean-khalid/dkscript)

**DkLang** (atau **DkScript**) adalah bahasa pemrograman *lightweight* dan modern yang berjalan di atas ekosistem Node.js. Dirancang oleh **Dean Khalid** untuk memberikan pengalaman menulis kode yang lebih ekspresif, menyenangkan, dan memiliki nuansa bahasa manusia yang unik.

---

## ✨ Kenapa DkLang?

DkLang bukan sekadar *wrapper* — ini adalah cara baru untuk berinteraksi dengan logika program. Dengan sintaksis yang intuitif seperti `show` untuk mencetak, `mold` untuk kelas, dan `solid` untuk konstanta, kode Anda akan terasa lebih bermakna.

- **🎨 Sintaksis Ekspresif**: Menggunakan kata kerja alami yang mudah diingat.
- **⚡ Super Cepat**: Berjalan langsung di atas Node.js tanpa pembengkakan performa.
- **🔗 Kompatibilitas Node.js**: Gunakan pustaka npm favorit Anda langsung di DkLang.
- **🛠️ VS Code Support**: Tersedia ekstensi untuk *syntax highlighting* dan *snippets*.

---

## 🚀 Instalasi

### 1. Instalasi Global (via npm) - **Rekomendasi**
Instal DkLang secara global menggunakan npm agar bisa dijalankan dari mana saja:

```bash
npm install -g dklang
```

### 2. Instalasi Lokal (via Git Clone)
Jika Anda ingin ikut berkontribusi atau sekadar mencoba tanpa instalasi global:

```bash
git clone https://github.com/khaliddean31-collab/dkscript.git
cd dkscript
npm install
```

Pastikan Anda memiliki **Node.js (versi >= 16.0.0)** terpasang di sistem Anda.

---

## 🏁 Memulai Cepat

Buat file baru bernama `halo.dk`:

```javascript
// halo.dk
show("Halo Dunia! Selamat datang di DkLang.");

draft nama = "Dean"; 
solid versi = "1.0.0";

show("Halo " + nama + ", Anda menggunakan versi " + versi);
```

Jalankan dengan perintah:
- Jika diinstal secara global: `dklang halo`
- Jika via `git clone`: `node dk.mjs halo`

---

## 📚 Contoh Kode (Examples)

Tersedia berbagai contoh kode di folder `/examples` untuk membantu Anda belajar:

1. `01-hello.dk` - Dasar output
2. `02-variables.dk` - Variabel & data
3. `07-oop.dk` - Pemrograman berorientasi objek
4. ...dan banyak lagi!

Silakan baca [PANDUAN EXAMPLES](examples/README.md) untuk detail lengkap.


---

## 📚 Panduan Bahasa

DkLang mengubah kata kunci standar JavaScript menjadi lebih deskriptif:

### 📦 Variabel & Konstanta
| JavaScript (`let/const`) | DkLang |
| :--- | :--- |
| `let` | `draft`, `store`, `gift` |
| `const` | `solid`, `fixed`, `lock` |
| `var` | `keep` |

### 🔊 Output
| JavaScript (`console.log`) | DkLang |
| :--- | :--- |
| `console.log()` | `show()`, `talk()`, `spill()`, `shout()`, `write()` |

### 🔄 Alur Kontrol
| Struktur | Keyword DkLang |
| :--- | :--- |
| **If/Else** | `when`, `check`, `maybe` | 
| **Else** | `other`, `otherwise`, `nope` |
| **For Loop** | `thru`, `loop`, `repeat` |
| **While Loop** | `stay`, `until` |

### 🛠️ Fungsi & Kelas
- **Fungsi**: Gunakan `flow`, `action`, atau `task`.
- **Kelas**: Gunakan `mold`.
- **Konstruktor**: Gunakan `start`.
- **Instansiasi**: Gunakan `make`.
- **Return**: Gunakan `emit`, `give`, atau `deliver`.

---

## 🏗️ Contoh Lanjutan (OOP)

```javascript
mold Kreator {
    start(nama) {
        self.nama = nama;
    }
    
    step sapa() {
        show("Halo, saya " + self.nama + " - Sang Kreator DkLang.");
    }
}

solid dean = make Kreator("Dean Khalid");
dean.sapa();
```

---

## 🤝 Berkontribusi

Kami menerima kontribusi dari siapa pun! Jika Anda menemukan bug atau memiliki ide untuk fitur baru, silakan buka *Issue* atau kirimkan *Pull Request*.

1. Fork repositori ini
2. Buat branch fitur baru (`git checkout -b fitur/keren`)
3. Commit perubahan Anda (`git commit -m 'Menambah fitur keren'`)
4. Push ke branch (`git push origin fitur/keren`)
5. Buka Pull Request

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah **MIT License** - lihat file [LICENSE](LICENSE) untuk detailnya.

Dibuat dengan ❤️ oleh **[Dean Khalid](https://github.com/dean-khalid)**.
