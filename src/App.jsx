import React, { useState, useEffect, useRef } from 'react';
import {
  Edit3, Settings, FilePlus, FolderOpen, CheckCircle2, AlertCircle, Loader2,
  Sparkles, Download, FileText, Printer, Save, RefreshCw, ChevronLeft,
  ChevronRight, X, Check, Image as ImageIcon, Shapes, Wand2, Layers,
  BookOpen, SlidersHorizontal, FileCheck2, GraduationCap, Trash2
} from 'lucide-react';

/* =====================================================================
   GENERATOR SOAL ASESMEN — Formatif, Sumatif, ASTS, ASAS (SD/SMP/SMA)
   Dikembangkan oleh: Edu Cakra ID
   Fitur: Mode Soal Bergambar Hibrida (Diagram SVG + Ilustrasi AI)
   Versi Canvas Gemini: kunci API dibiarkan kosong, disediakan oleh Canvas.
   ===================================================================== */

/* ===== DATA KURIKULUM =====
   Sumber daftar mapel : Permendikdasmen No. 13 Tahun 2025 (Lampiran II, Struktur Kurikulum)
   Sumber CP           : Kep. Kepala BSKAP No. 046/H/KR/2025; khusus PAI: Kep. Kepala BKPDM No. 020 Tahun 2026 */
const SRC046 = "Keputusan Kepala BSKAP No. 046/H/KR/2025";
const SRC020 = "Keputusan Kepala BKPDM No. 020 Tahun 2026";

const AGAMA = ["Pendidikan Agama Islam dan Budi Pekerti","Pendidikan Agama Kristen dan Budi Pekerti","Pendidikan Agama Katolik dan Budi Pekerti","Pendidikan Agama Hindu dan Budi Pekerti","Pendidikan Agama Buddha dan Budi Pekerti","Pendidikan Agama Khonghucu dan Budi Pekerti"];
const SENI = ["Seni Musik","Seni Rupa","Seni Teater","Seni Tari"];
const PRAKARYA = ["Prakarya Budi Daya","Prakarya Kerajinan","Prakarya Rekayasa","Prakarya Pengolahan"];

const JENJANG = {
  SD: { nama:"SD/MI", jp:35, kelas:["I","II","III","IV","V","VI"] },
  SMP:{ nama:"SMP/MTs", jp:40, kelas:["VII","VIII","IX"] },
  SMA:{ nama:"SMA/MA", jp:45, kelas:["X","XI","XII"] }
};
const FASE = { I:"A", II:"A", III:"B", IV:"B", V:"C", VI:"C", VII:"D", VIII:"D", IX:"D", X:"E", XI:"F", XII:"F" };

function daftarMapel(jenjang, kelas){
  if(jenjang==="SD"){
    let m=[...AGAMA,"Pendidikan Pancasila","Bahasa Indonesia","Matematika"];
    if(["III","IV","V","VI"].includes(kelas)) m.push("Ilmu Pengetahuan Alam dan Sosial (IPAS)","Bahasa Inggris");
    m.push("Pendidikan Jasmani, Olahraga, dan Kesehatan",...SENI);
    if(["V","VI"].includes(kelas)) m.push("Koding dan Kecerdasan Artifisial");
    m.push("Muatan Lokal");
    return m;
  }
  if(jenjang==="SMP"){
    return [...AGAMA,"Pendidikan Pancasila","Bahasa Indonesia","Matematika","Ilmu Pengetahuan Alam","Ilmu Pengetahuan Sosial","Bahasa Inggris","Pendidikan Jasmani, Olahraga, dan Kesehatan","Informatika",...SENI,...PRAKARYA,"Koding dan Kecerdasan Artifisial","Muatan Lokal"];
  }
  if(kelas==="X"){
    return [...AGAMA,"Pendidikan Pancasila","Bahasa Indonesia","Matematika","Fisika","Kimia","Biologi","Sosiologi","Ekonomi","Sejarah","Geografi","Bahasa Inggris","Pendidikan Jasmani, Olahraga, dan Kesehatan","Informatika",...SENI,...PRAKARYA,"Koding dan Kecerdasan Artifisial","Muatan Lokal"];
  }
  return [...AGAMA,"Pendidikan Pancasila","Bahasa Indonesia","Matematika","Bahasa Inggris","Pendidikan Jasmani, Olahraga, dan Kesehatan","Sejarah",...SENI,
    "Matematika Tingkat Lanjut","Fisika","Kimia","Biologi","Geografi","Sejarah Tingkat Lanjut","Sosiologi","Ekonomi","Antropologi","Bahasa Indonesia Tingkat Lanjut","Bahasa Inggris Tingkat Lanjut","Bahasa Arab","Bahasa Jepang","Bahasa Jerman","Bahasa Korea","Bahasa Mandarin","Bahasa Prancis","Informatika","Koding dan Kecerdasan Artifisial","Prakarya dan Kewirausahaan","Muatan Lokal"];
}

const DIMENSI = ["Keimanan dan ketakwaan terhadap Tuhan YME","Kewargaan","Penalaran kritis","Kreativitas","Kolaborasi","Kemandirian","Kesehatan","Komunikasi"];

/* CP[mapel] = { sumber, fase:{ A:[{e:elemen, t:teks}], ... } } */
const CP = {
"Pendidikan Agama Islam dan Budi Pekerti": { sumber: SRC020, fase: {
 A:[
  {e:"Al-Qur'an Hadis", t:"Membaca dan membedakan huruf hijaiah berharakat, huruf hijaiah bersambung; menghafal Surah al-Fatihah, beberapa surah pendek Al-Qur'an, dan hadis tentang kebersihan."},
  {e:"Akidah", t:"Menjelaskan dan meyakini rukun iman, iman kepada Allah Swt., beberapa asmaulhusna, dan iman kepada malaikat."},
  {e:"Akhlak", t:"Menerapkan akhlak terhadap Allah Swt. dengan menyucikan dan memuji-Nya, dan akhlak terhadap diri sendiri."},
  {e:"Fikih", t:"Menerapkan rukun Islam, syahadatain, tata cara bersuci, salat fardu, zikir dan berdoa setelah salat."},
  {e:"Sejarah Peradaban Islam", t:"Menceritakan kisah keteladanan beberapa nabi dan rasul."}],
 B:[
  {e:"Al-Qur'an Hadis", t:"Membaca, menulis, dan membedakan huruf hijaiah bersambung; menghafal dan menjelaskan beberapa surah pendek, hadis tentang kewajiban salat dan menjaga hubungan baik dengan sesama."},
  {e:"Akidah", t:"Menjelaskan dan meyakini sifat-sifat Allah Swt., iman kepada kitab-kitab Allah Swt., beberapa asmaulhusna, dan iman kepada rasul-rasul Allah Swt."},
  {e:"Akhlak", t:"Menerapkan akhlak terhadap Allah Swt. dengan berbaik sangka kepada-Nya, akhlak terhadap orang tua, keluarga, dan guru."},
  {e:"Fikih", t:"Menerapkan azan dan ikamah, salat jumat dan salat sunah; menjelaskan balig dan tanggung jawab yang menyertainya (taklif)."},
  {e:"Sejarah Peradaban Islam", t:"Menceritakan dan menjelaskan kisah Nabi Muhammad saw. sebelum dan sesudah menjadi rasul periode Makkah."}],
 C:[
  {e:"Al-Qur'an Hadis", t:"Membaca, menulis, dan membedakan huruf hijaiah bersambung; menjelaskan beberapa surah pendek dan hadis tentang berbuat baik kepada orang tua, guru, dan teman."},
  {e:"Akidah", t:"Menjelaskan dan meyakini beberapa asmaulhusna, iman kepada hari akhir, iman kepada qada' dan qadar."},
  {e:"Akhlak", t:"Menerapkan akhlak terhadap Allah Swt. dengan berdoa dan bertawakal kepada-Nya, akhlak terhadap teman, tetangga, non-muslim, hewan, dan tumbuhan."},
  {e:"Fikih", t:"Menerapkan puasa wajib dan sunah, makanan minuman yang halal dan haram, zakat, infak, sedekah, dan wakaf."},
  {e:"Sejarah Peradaban Islam", t:"Menceritakan dan menjelaskan kisah Nabi Muhammad saw. periode Madinah dan khulafaurasyidin."}],
 D:[
  {e:"Al-Qur'an Hadis", t:"Membaca, menghafal, menulis, dan menjelaskan ayat Al-Qur'an tentang pentingnya iman, takwa, toleransi, cinta tanah air, semangat keilmuan, dan sabar dalam menghadapi musibah dan ujian beserta hadis terkait."},
  {e:"Akidah", t:"Meyakini dan merefleksikan rukun iman dan hal-hal yang dapat meneguhkan iman."},
  {e:"Akhlak", t:"Menerapkan makna ikhlas, bersyukur kepada Allah Swt., cinta rasul, cinta ilmu, cinta lingkungan, cinta diri sendiri dan sesama."},
  {e:"Fikih", t:"Menerapkan ketentuan sujud di luar rukun salat, rukhsah dalam ibadah, kewajiban terhadap jenazah, haji dan umrah, penyembelihan hewan, kurban, akikah, dan wakaf."},
  {e:"Sejarah Peradaban Islam", t:"Merefleksikan sejarah dan peran Kekhalifahan Islam pasca Khulafaur Rasyidin dan sejarah masuknya Islam di Indonesia."}],
 E:[
  {e:"Al-Qur'an Hadis", t:"Membaca, menghafal, menulis, dan menganalisis ayat Al-Qur'an tentang perintah berlomba-lomba dalam kebaikan, larangan pergaulan bebas, dan zina beserta hadis terkait."},
  {e:"Akidah", t:"Meyakini dan merefleksikan beberapa cabang iman (syu'ab al-iman)."},
  {e:"Akhlak", t:"Menerapkan manfaat menghindari penyakit hati."},
  {e:"Fikih", t:"Menerapkan dan merefleksikan sumber hukum Islam, pentingnya menjaga lima prinsip dasar hukum Islam (al-kulliyat al-khamsah), ekonomi syariah, dan wakaf."},
  {e:"Sejarah Peradaban Islam", t:"Merefleksikan peran tokoh ulama dalam penyebaran Islam di Indonesia."}],
 F:[
  {e:"Al-Qur'an Hadis", t:"Membaca, menghafal, menulis, dan merefleksikan ayat Al-Qur'an tentang pentingnya berpikir kritis, ilmu pengetahuan dan teknologi, memelihara kehidupan manusia, dan moderasi beragama beserta hadis terkait."},
  {e:"Akidah", t:"Meyakini dan merefleksikan beberapa cabang iman (syu'ab al-iman), keterkaitan antara iman, Islam, dan ihsan."},
  {e:"Akhlak", t:"Menerapkan manfaat menghindari penyakit sosial; merefleksikan adab bermasyarakat dan etika digital dalam Islam."},
  {e:"Fikih", t:"Menerapkan dan merefleksikan ketentuan khotbah, tablig dan dakwah, ekonomi syariah, wakaf, munakahat, dan mawaris."},
  {e:"Sejarah Peradaban Islam", t:"Merefleksikan peran tokoh ulama Indonesia dalam perkembangan peradaban Islam di dunia dan peran organisasi-organisasi Islam di Indonesia."}]
}},

"Pendidikan Pancasila": { sumber: SRC046, fase: {
 A:[
  {e:"Pancasila", t:"Mengenal bendera negara, lagu kebangsaan, simbol dan sila-sila Pancasila dalam lambang negara Garuda Pancasila dan simbol Pancasila beserta sila-sila Pancasila; menerapkan nilai-nilai Pancasila di lingkungan keluarga."},
  {e:"Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", t:"Mengenal aturan di lingkungan keluarga; menunjukkan dan menceritakan sikap mematuhi aturan di lingkungan keluarga."},
  {e:"Bhinneka Tunggal Ika", t:"Mengenal semboyan Bhinneka Tunggal Ika; mengidentifikasi dan menghargai identitas dirinya sesuai dengan jenis kelamin, hobi, bahasa, serta agama dan kepercayaan di lingkungan sekitar."},
  {e:"Negara Kesatuan Republik Indonesia", t:"Mengenal karakteristik lingkungan tempat tinggal dan sekolah, sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; menceritakan dan mempraktikkan bekerja sama menjaga lingkungan sekitar dalam keberagaman."}],
 B:[
  {e:"Pancasila", t:"Mengidentifikasi makna sila-sila Pancasila, dan penerapannya dalam kehidupan sehari-hari; mengenal karakter para perumus Pancasila; menunjukkan sikap bangga menjadi anak Indonesia yang memiliki bahasa Indonesia sebagai bahasa persatuan di lingkungan sekitar."},
  {e:"Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", t:"Mengidentifikasi dan melaksanakan aturan di sekolah dan lingkungan tempat tinggal; mengidentifikasi dan menerapkan hak yang didapat dan kewajiban sebagai anggota keluarga dan sebagai warga sekolah."},
  {e:"Bhinneka Tunggal Ika", t:"Membedakan dan menghargai identitas, keluarga, dan teman-temannya sesuai budaya, suku bangsa, bahasa, agama dan kepercayaannya di lingkungan sekitar."},
  {e:"Negara Kesatuan Republik Indonesia", t:"Mengidentifikasi lingkungan tempat tinggal (RT, RW, desa atau kelurahan, dan kecamatan) sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; menunjukkan perilaku bekerja sama dalam berbagai bentuk keberagaman suku bangsa, sosial, dan budaya di Indonesia yang terikat persatuan dan kesatuan di lingkungan sekitar."}],
 C:[
  {e:"Pancasila", t:"Memahami kronologi sejarah kelahiran Pancasila; meneladani sikap para perumus Pancasila dan menerapkan di lingkungan masyarakat; menghubungkan sila-sila dalam Pancasila sebagai suatu kesatuan yang utuh; menguraikan makna nilai-nilai Pancasila sebagai dasar negara, dan pandangan hidup bangsa."},
  {e:"Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", t:"Mengimplementasikan bentuk-bentuk norma, hak, dan kewajiban dalam kedudukannya sebagai warga negara; mengenal Pembukaan Undang-Undang Dasar Negara Republik Indonesia tahun 1945; mempraktikkan musyawarah untuk membuat kesepakatan dan aturan bersama, serta menerapkannya dalam lingkungan keluarga dan sekolah."},
  {e:"Bhinneka Tunggal Ika", t:"Menyajikan hasil identifikasi sikap menghormati, menjaga, dan melestarikan keberagaman budaya sesuai semboyan dalam bingkai Bhinneka Tunggal Ika di lingkungan sekitar."},
  {e:"Negara Kesatuan Republik Indonesia", t:"Mengenal wilayahnya dalam konteks kabupaten/kota, dan provinsi sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; menunjukkan perilaku gotong royong untuk menjaga persatuan di lingkungan sekolah dan sekitar sebagai wujud bela negara."}]
}},

"Bahasa Indonesia": { sumber: SRC046, fase: {
 A:[
  {e:"Menyimak", t:"Memahami informasi dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan) berupa percakapan yang berkaitan dengan diri, keluarga, dan/atau lingkungan sekitar; dan memahami pesan teks sastra berbentuk teks aural."},
  {e:"Membaca dan Memirsa", t:"Membaca kata-kata sederhana dengan fasih dari bacaan dan/atau tayangan yang dipirsa tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar; dan memahami isi bacaan dan/atau tayangan yang dipirsa tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar."},
  {e:"Berbicara dan Mempresentasikan", t:"Merespons dengan bertanya tentang sesuatu, menjawab, dan menanggapi komentar orang lain (teman, pendidik, dan/atau orang dewasa) dengan baik dan santun dalam suatu percakapan tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar; mengungkapkan perasaan dan gagasan secara lisan dengan atau tanpa bantuan gambar; dan menceritakan kembali isi berbagai tipe teks yang dibaca, dipirsa, atau didengar tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar."},
  {e:"Menulis", t:"Menulis permulaan dengan benar di atas kertas dan/atau melalui media digital; mengembangkan tulisan tangan yang semakin baik; dan menulis berbagai tipe teks sederhana tentang diri, keluarga, dan/atau lingkungan sekitar dengan beberapa kalimat sederhana."}],
 B:[
  {e:"Menyimak", t:"Memahami ide pokok suatu informasi dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan); dan memahami isi teks sastra berbentuk teks aural."},
  {e:"Membaca dan Memirsa", t:"Membaca kata-kata baru dengan fasih dari bacaan dan/atau tayangan yang dipirsa; dan memahami ide pokok, ide pendukung, pesan, dan informasi dalam teks sastra dan nonsastra berbentuk cetak dan/atau elektronik."},
  {e:"Berbicara dan Mempresentasikan", t:"Menyajikan pendapat dengan pilihan kata dan sikap tubuh/gestur yang sesuai, menggunakan volume dan intonasi yang tepat sesuai konteks; menanggapi diskusi sesuai tata cara; dan menceritakan kembali isi dan/atau informasi dari berbagai tipe teks yang dibaca, dipirsa, atau didengar."},
  {e:"Menulis", t:"Menulis berbagai tipe teks sederhana dengan rangkaian kalimat yang beragam; dan menggunakan kaidah kebahasaan dan kosakata baru yang memiliki makna denotatif untuk menulis teks sesuai dengan konteks."}],
 C:[
  {e:"Menyimak", t:"Menganalisis informasi dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan); dan menganalisis isi teks sastra berbentuk teks aural."},
  {e:"Membaca dan Memirsa", t:"Membaca kata-kata dengan berbagai pola kombinasi huruf dengan fasih dari bacaan dan/atau tayangan yang dipirsa; dan menganalisis informasi serta nilai-nilai dalam teks sastra dan nonsastra berwujud teks visual dan/atau audiovisual."},
  {e:"Berbicara dan Mempresentasikan", t:"Mempresentasikan gagasan dari berbagai tipe teks dengan efektif dan santun; dan menyampaikan perasaan berdasarkan fakta, imajinasi (dari diri sendiri dan orang lain) secara indah dan menarik dalam bentuk teks sastra dengan penggunaan kosakata secara kreatif."},
  {e:"Menulis", t:"Menulis berbagai tipe teks sederhana berdasarkan gagasan, hasil pengamatan, pengalaman, dan/atau imajinasi dengan rangkaian kalimat kompleks secara kreatif, menarik, dan/atau indah; dan menggunakan kaidah kebahasaan dan kosakata baru yang memiliki makna denotatif dan konotatif."}]
}},

"Matematika": { sumber: SRC046, fase: {
 A:[
  {e:"Bilangan", t:"Menunjukkan pemahaman dan memiliki intuisi bilangan (number sense) pada bilangan cacah sampai 100; membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, serta melakukan komposisi (menyusun) dan dekomposisi (mengurai) bilangan; melakukan operasi penjumlahan dan pengurangan menggunakan benda-benda konkret yang banyaknya sampai 20; dan menunjukkan pemahaman pecahan sebagai bagian dari keseluruhan melalui konteks membagi sebuah benda atau kumpulan benda sama banyak (pecahan yang diperkenalkan adalah setengah dan seperempat)."},
  {e:"Aljabar", t:"Menunjukan pemahaman makna simbol matematika \"=\" dalam suatu kalimat matematika yang terkait dengan penjumlahan dan pengurangan bilangan cacah sampai 20 menggunakan gambar. Murid dapat mengenali, meniru, dan melanjutkan pola bukan bilangan (misalnya, gambar, warna, bunyi/suara)."},
  {e:"Pengukuran", t:"Membandingkan panjang dan berat benda secara langsung, dan membandingkan durasi waktu; mengukur dan mengestimasi panjang dan berat benda menggunakan satuan tidak baku."},
  {e:"Geometri", t:"Mengenal berbagai bangun datar (segitiga, segiempat, segi banyak, lingkaran) dan bangun ruang (balok, kubus, kerucut, dan bola); melakukan komposisi (penyusunan) dan dekomposisi (penguraian) suatu bangun datar (segitiga, segiempat, dan segi banyak); dan menentukan posisi benda terhadap benda lain (kanan, kiri, depan belakang, bawah, atas)."},
  {e:"Analisis Data dan Peluang", t:"Mengurutkan, menyortir, mengelompokkan, membandingkan, dan menyajikan data dari banyak benda dengan menggunakan turus dan piktogram paling banyak 4 kategori."}],
 B:[
  {e:"Bilangan", t:"Memiliki pemahaman dan intuisi bilangan (number sense) pada bilangan cacah sampai 10.000; membaca, menulis, membandingkan, dan mengurutkan bilangan; menentukan dan menggunakan nilai tempat; melakukan komposisi dan dekomposisi bilangan cacah sampai 10.000. Murid dapat melakukan dan menyelesaikan masalah operasi bilangan penjumlahan dan pengurangan bilangan cacah sampai 1.000; melakukan dan menyelesaikan masalah operasi perkalian dan pembagian bilangan cacah sampai 100 dengan bantuan benda konkret, gambar dan simbol; mengenal kelipatan dan faktor. Murid dapat melakukan perbandingan dan pengurutan pecahan dengan pembilang satu dan antar pecahan dengan penyebut yang sama; mengenal dan dapat menerapkan pecahan senilai, memiliki intuisi pecahan dan desimal, serta dapat menentukan pecahan sebagai desimal dan persen."},
  {e:"Aljabar", t:"Menemukan nilai yang tidak diketahui dalam kalimat matematika yang melibatkan penjumlahan dan pengurangan pada bilangan cacah sampai 100, dengan menggunakan sifat-sifat bilangan dan operasinya. Murid dapat mengidentifikasi, meniru, dan mengembangkan pola gambar atau objek sederhana dan pola bilangan membesar dan mengecil yang dapat melibatkan penjumlahan dan pengurangan pada bilangan cacah sampai 100."},
  {e:"Pengukuran", t:"Mengukur panjang dan berat benda menggunakan satuan baku; menentukan hubungan antar-satuan baku panjang (cm, m) dan antar-satuan berat (g, kg); serta mengukur dan mengestimasi luas dan volume menggunakan satuan tidak baku dan satuan baku berupa bilangan cacah."},
  {e:"Geometri", t:"Mendeskripsikan ciri berbagai bentuk bangun datar (segiempat, segitiga, segi banyak); menyusun (komposisi) dan mengurai (dekomposisi) berbagai bangun datar dengan lebih dari satu cara jika memungkinkan."},
  {e:"Analisis Data dan Peluang", t:"Mengurutkan, membandingkan, menyajikan, menganalisis dan menginterpretasi data dalam bentuk tabel, diagram gambar, piktogram, dan diagram batang (skala satu satuan)."}],
 C:[
  {e:"Bilangan", t:"Menunjukkan pemahaman dan intuisi bilangan (number sense) pada bilangan cacah sampai 1.000.000; membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, melakukan komposisi dan dekomposisi bilangan; menyelesaikan masalah yang berkaitan dengan uang; melakukan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan cacah sampai 100.000; serta menyelesaikan masalah yang berkaitan dengan KPK dan FPB. Murid dapat membandingkan dan mengurutkan berbagai pecahan termasuk pecahan campuran, melakukan operasi penjumlahan dan pengurangan pecahan, serta melakukan operasi perkalian dan pembagian pecahan dengan bilangan asli; mengubah pecahan menjadi berbagai bentuk pecahan lain, serta membandingkan dan mengurutkan bilangan desimal (satu angka di belakang koma)."},
  {e:"Aljabar", t:"Menemukan nilai yang belum diketahui dalam kalimat matematika yang melibatkan penjumlahan, pengurangan, perkalian, dan pembagian pada bilangan cacah sampai 1000 dengan menggunakan sifat-sifat bilangan dan operasinya. Murid dapat mengidentifikasi, meniru, dan mengembangkan pola bilangan membesar dan mengecil yang melibatkan perkalian dan pembagian; bernalar secara proporsional untuk menyelesaikan masalah sehari-hari dengan rasio satuan; menggunakan operasi perkalian dan pembagian dalam menyelesaikan masalah sehari-hari yang terkait dengan proporsi."},
  {e:"Pengukuran", t:"Menentukan keliling dan luas berbagai bentuk bangun datar (segitiga, segiempat, dan segi banyak) serta gabungannya; menghitung durasi waktu dan mengukur besar sudut pada bangun datar atau yang dibentuk dari dua garis berpotongan."},
  {e:"Geometri", t:"Mengkonstruksi dan mengurai bangun ruang (kubus, balok, dan gabungannya) dan mengenali visualisasi spasial (bagian depan, atas, dan samping); membandingkan karakteristik antar bangun datar dan antar bangun ruang; serta menentukan lokasi pada peta yang menggunakan sistem berpetak."},
  {e:"Analisis Data dan Peluang", t:"Mengurutkan, membandingkan, menyajikan, dan menganalisis data banyak benda dan data hasil pengukuran dalam bentuk gambar, piktogram, diagram batang, dan tabel frekuensi untuk mendapatkan informasi; menentukan kejadian dengan kemungkinan yang lebih besar atau lebih kecil dalam suatu percobaan acak."}]
}},

"Ilmu Pengetahuan Alam dan Sosial (IPAS)": { sumber: SRC046, fase: {
 B:[
  {e:"Pemahaman IPAS", t:"Menjelaskan bentuk dan fungsi pancaindra; menganalisis siklus hidup makhluk hidup dan upaya pelestariannya; menghasilkan solusi untuk masalah yang berkaitan dengan pelestarian sumber daya alam sebagai upaya mitigasi perubahan iklim; menyimpulkan proses perubahan wujud zat; menjelaskan sumber dan bentuk energi, serta proses perubahan bentuk energi dalam kehidupan sehari-hari; membedakan jenis gaya dan pengaruhnya terhadap arah, gerak, dan bentuk benda; menjelaskan peran, tugas, dan tanggung jawab serta interaksi sosial yang terjadi di sekitar tempat tinggal dan sekolah; mengenali letak kabupaten/kota dan provinsi tempat tinggalnya dengan menggunakan peta konvensional/digital; mengklasifikasikan ragam bentang alam dan keterkaitannya dengan profesi masyarakat, ragam budaya serta upaya untuk melestarikannya; menganalisis sejarah masyarakat di lingkungan tempat tinggal; menjelaskan nilai mata uang dan fungsinya, serta cara mengelola keuangan secara bijak."},
  {e:"Keterampilan Proses", t:"Mampu menerapkan keterampilan proses yang meliputi: (1) Mengamati: murid mengamati fenomena dan peristiwa secara sederhana dan dapat mencatat hasil pengamatannya. (2) Mempertanyakan dan memprediksi: secara mandiri, murid mengajukan pertanyaan tentang hal-hal yang ingin diketahui saat melakukan pengamatan dan membuat prediksi berdasarkan pengetahuan yang dimiliki sebelumnya. (3) Merencanakan dan melakukan penyelidikan: dengan panduan pendidik, murid membuat rencana dan melakukan langkah-langkah operasional untuk menjawab pertanyaan yang diajukan; murid melakukan observasi menggunakan alat bantu pengukuran sederhana. (4) Memproses, menganalisis data dan informasi: dengan panduan pendidik, murid mengorganisasikan data dalam bentuk turus dan diagram gambar untuk menyajikan dan mengidentifikasi pola; murid membandingkan antara hasil pengamatan dengan prediksi dan memberikan penjelasan. (5) Mengevaluasi dan refleksi: murid melakukan refleksi terhadap penyelidikan yang sudah dilakukan. (6) Mengomunikasikan hasil: murid mengomunikasikan hasil penyelidikan secara lisan dan tertulis dalam berbagai media."}],
 C:[
  {e:"Pemahaman IPAS", t:"Merefleksikan sistem organ tubuh manusia yang dikaitkan dengan cara menjaga kesehatan tubuhnya; menganalisis hubungan antar komponen biotik dan abiotik, serta pengaruhnya terhadap ekosistem; menjelaskan fenomena gelombang bunyi dan cahaya dalam kehidupan sehari-hari; menghasilkan upaya penghematan energi, serta pemanfaatan sumber energi alternatif dari sumber daya yang ada di sekitarnya sebagai upaya mitigasi perubahan iklim; menjelaskan sistem tata surya, serta kaitannya dengan rotasi dan revolusi bumi; menjelaskan letak dan kondisi geografis negara Indonesia dengan menggunakan peta konvensional/digital; meninjau sejarah perjuangan para pahlawan di lingkungan sekitar tempat tinggalnya; menemukan keragaman budaya nasional dalam konteks kebhinekaan berdasarkan pemahaman terhadap nilai-nilai kearifan lokal yang berlaku di wilayah tempat tinggal; serta menerapkan kegiatan ekonomi masyarakat di lingkungan sekitar."},
  {e:"Keterampilan Proses", t:"Mampu menerapkan keterampilan proses yang meliputi: (1) Mengamati: murid mengamati fenomena dan peristiwa secara sederhana, mencatat hasil pengamatannya, serta mencari persamaan dan perbedaannya. (2) Mempertanyakan dan memprediksi: dengan panduan pendidik, murid mengidentifikasi pertanyaan yang dapat diselidiki secara ilmiah dan membuat prediksinya. (3) Merencanakan dan melakukan penyelidikan: secara mandiri, murid merencanakan dan melakukan langkah-langkah operasional untuk menjawab pertanyaan yang diajukan; murid melakukan observasi menggunakan alat bantu pengukuran sederhana. (4) Memproses serta menganalisis data dan informasi: murid mengolah data dalam bentuk tabel dan grafik, serta menjelaskan hasil pengamatan dan pola atau hubungan pada data; murid membandingkan data dengan prediksi dan memberikan alasan berdasarkan bukti. (5) Mengevaluasi dan refleksi: melakukan refleksi dan memberikan saran perbaikan terhadap penyelidikan yang sudah dilakukan. (6) Mengomunikasikan hasil: murid mengomunikasikan hasil penyelidikan secara utuh yang ditunjang dengan argumen dalam berbagai media."}]
}},

"Bahasa Inggris": { sumber: SRC046, fase: {
 B:[
  {e:"Menyimak - Berbicara (Listening - Speaking)", t:"Memahami dan merespon teks lisan atau teks multimodal sederhana tentang kehidupan sehari-hari baik secara verbal atau non-verbal sesuai konteks."},
  {e:"Membaca - Memirsa (Reading - Viewing)", t:"Memahami teks tulis pendek sederhana atau teks multimodal tentang kehidupan sehari-hari dan meresponsnya secara verbal atau non-verbal sesuai konteks."},
  {e:"Menulis - Mempresentasikan (Writing - Presenting)", t:"Mengomunikasikan gagasan tentang topik sehari-hari dalam teks tulis pendek atau teks multimodal sesuai konteks."}],
 C:[
  {e:"Menyimak - Berbicara (Listening - Speaking)", t:"Memahami alur informasi teks secara keseluruhan dan merespon teks lisan atau teks multimodal sederhana tentang topik sehari-hari secara lisan dengan kalimat pendek dan sederhana sesuai konteks."},
  {e:"Membaca - Memirsa (Reading - Viewing)", t:"Memahami alur informasi secara keseluruhan, gagasan utama dan informasi rinci dari beragam teks pendek atau teks multimodal tentang topik sehari-hari dan meresponnya sesuai konteks."},
  {e:"Menulis - Mempresentasikan (Writing - Presenting)", t:"Mengomunikasikan ide dan pengalamannya melalui berbagai jenis teks tulis sederhana atau teks multimodal tentang topik sehari-hari sesuai konteks."}]
}},

"Pendidikan Jasmani, Olahraga, dan Kesehatan": { sumber: SRC046, fase: {
 A:[
  {e:"Terampil Bergerak", t:"Mempraktikkan keterampilan gerak fundamental dan menerapkannya dalam berbagai situasi gerak yang berbeda; mengeksplorasi berbagai strategi gerak; dan mengeksplorasi berbagai konsep gerak serta menyimpulkan efektivitasnya."},
  {e:"Belajar Melalui Gerak", t:"Menaati peraturan untuk menumbuhkan fair play di dalam berbagai aktivitas jasmani; menerapkan strategi kolaborasi ketika berpartisipasi dalam aktivitas jasmani."},
  {e:"Bergaya Hidup Aktif", t:"Berpartisipasi di dalam berbagai aktivitas jasmani dan mengidentifikasi manfaatnya."},
  {e:"Memilih Hidup yang Menyehatkan", t:"Mengenali gaya hidup aktif dan sehat; mengenali manfaat komponen makanan bergizi seimbang; serta mengenali situasi dan potensi yang berisiko terhadap kesehatan dan keselamatan serta strategi mencari bantuan kepada orang dewasa terpercaya."}],
 B:[
  {e:"Terampil Bergerak", t:"Menghaluskan keterampilan gerak fundamental dan menerapkannya dalam situasi gerak yang baru; menyesuaikan strategi gerak untuk mendapatkan capaian keterampilan gerak; dan memperagakan berbagai konsep gerak yang dapat diterapkan dalam rangkaian gerak."},
  {e:"Belajar Melalui Gerak", t:"Menerapkan strategi gerak sederhana dan memecahkan masalah gerak; menerapkan peraturan untuk menumbuhkan fair play di dalam berbagai aktivitas jasmani; dan berpartisipasi secara positif dalam kelompok atau tim di dalam berbagai aktivitas jasmani."},
  {e:"Bergaya Hidup Aktif", t:"Berpartisipasi dalam berbagai aktivitas jasmani dan mengenali faktor-faktor yang menyebabkan aktivitas jasmani menyenangkan."},
  {e:"Memilih Hidup yang Menyehatkan", t:"Mengenali risiko kesehatan akibat gaya hidup dan berbagai aktivitas jasmani untuk pencegahannya; mengidentifikasi pola makan sehat dan bergizi seimbang sesuai rekomendasi kesehatan untuk menunjang aktivitas sehari-hari; dan mempraktikkan penanganan cedera ringan sesuai pemahaman tentang prinsip pertolongan pertama."}],
 C:[
  {e:"Terampil Bergerak", t:"Menyesuaikan keterampilan gerak melintasi berbagai situasi gerak; mentransfer strategi gerak yang sudah dikuasai ke dalam berbagai situasi gerak yang berbeda; dan menginvestigasi berbagai konsep gerak yang dapat diterapkan untuk meningkatkan capaian keterampilan gerak."},
  {e:"Belajar Melalui Gerak", t:"Menguji efektivitas penerapan strategi gerak dalam berbagai situasi gerak; merancang peraturan alternatif dan modifikasi permainan untuk mendukung fair play dan partisipasi inklusif; dan menjalankan berbagai peran untuk mencapai keberhasilan kelompok atau tim di dalam berbagai aktivitas jasmani."},
  {e:"Bergaya Hidup Aktif", t:"Berpartisipasi dalam aktivitas jasmani dan menjelaskan pengaruh aktivitas jasmani yang teratur terhadap kesehatan; mengidentifikasi rekomendasi aktivitas jasmani serta pencegahan perilaku sedenter."},
  {e:"Memilih Hidup yang Menyehatkan", t:"Mengidentifikasi dan menghubungkan antara gaya hidup, risiko kesehatan, dan aktivitas pencegahannya sesuai rekomendasi otoritas kesehatan; menjelaskan pola makan sehat untuk menunjang aktivitas jasmani berdasarkan informasi kandungan gizi pada makanan; dan mempraktikkan penanganan cedera sedang sesuai pemahaman tentang prinsip pertolongan pertama."}]
}},

"Seni Musik": { sumber: SRC046, fase: {
 A:[
  {e:"Mengalami (Experiencing)", t:"Mengenali unsur-unsur musik (nada dan irama) menggunakan anggota tubuh maupun alat musik."},
  {e:"Merefleksikan (Reflecting)", t:"Melakukan umpan balik mengenai praktik bermain musik diri sendiri atau orang lain menggunakan bahasa sehari-hari."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Menirukan pola irama dan nada menggunakan alat musik ritmis atau melodis; mengenali ragam alat musik dan bunyi yang dihasilkan; mengenali cara memainkan dan membersihkan instrumen/alat musik."},
  {e:"Menciptakan (Creating)", t:"Membuat pola irama menggunakan anggota tubuh atau alat musik ritmis yang tersedia di lingkungan sekitar."},
  {e:"Berdampak (Impacting)", t:"Menunjukkan ekspresi senang dalam kegiatan bermusik."}],
 B:[
  {e:"Mengalami (Experiencing)", t:"Mengenali nada dan pola irama menggunakan anggota tubuh maupun alat musik."},
  {e:"Merefleksikan (Reflecting)", t:"Melakukan umpan balik mengenai praktik bermusik diri sendiri atau orang lain menggunakan istilah musik."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Menirukan pola irama dan melodi menggunakan alat musik ritmis atau melodis; menyebutkan karakteristik ragam alat musik dan bunyi yang dihasilkan; mengetahui cara memainkan dan merawat alat musik."},
  {e:"Menciptakan (Creating)", t:"Membuat bunyi menggunakan anggota tubuh atau alat musik ritmis dan melodis yang tersedia di lingkungan sekitar."},
  {e:"Berdampak (Impacting)", t:"Menunjukkan minat dalam kegiatan bermusik."}],
 C:[
  {e:"Mengalami (Experiencing)", t:"Mengenali dan menerapkan unsur-unsur musik (nada, irama dan melodi) menggunakan alat musik ritmis dan melodis serta menunjukkan tingkat kepekaan akan unsur-unsur musik dengan menggunakan alat musik ritmis dan melodis."},
  {e:"Merefleksikan (Reflecting)", t:"Melakukan umpan balik mengenai karya dan kemampuan bermusik diri sendiri atau orang lain menggunakan istilah musik yang tepat."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Mengeksplorasi variasi pola irama, tempo dan melodi dengan alat musik ritmis dan melodis menggunakan notasi musik dan teknik dasar yang telah dipelajari; menemukan alternatif untuk menghasilkan bunyi musik sederhana melalui eksplorasi material yang tersedia di lingkungan sekitar dan menerapkan cara memainkan dan merawat alat musik dengan teknik yang tepat sesuai dengan spesifikasi bahan alat musik."},
  {e:"Menciptakan (Creating)", t:"Membuat dan mengembangkan pola irama menggunakan anggota tubuh atau alat musik ritmis yang tersedia berdasarkan nilai kearifan lokal daerahnya."},
  {e:"Berdampak (Impacting)", t:"Menunjukkan minat dan rasa ingin tahu dalam kegiatan bermusik."}]
}},

"Seni Rupa": { sumber: SRC046, fase: {
 A:[
  {e:"Mengalami (Experiencing)", t:"Mengenali dan menyebutkan unsur-unsur rupa dalam benda-benda di sekitar/karya seni rupa."},
  {e:"Merefleksikan (Reflecting)", t:"Merefleksikan dan mengapresiasi karya diri sendiri."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Mengenali dan menguji coba alat dan/atau bahan yang dimiliki."},
  {e:"Menciptakan (Making/Creating)", t:"Membuat karya seni rupa berdasarkan pengalaman dan hasil pengamatan terhadap lingkungan sekitar."},
  {e:"Berdampak (Impacting)", t:"Menghasilkan karya seni rupa yang berdampak pada perasaan dirinya."}],
 B:[
  {e:"Mengalami (Experiencing)", t:"Mengidentifikasi unsur rupa dan prinsip desain dalam benda-benda di sekitar/karya seni rupa."},
  {e:"Merefleksikan (Reflecting)", t:"Merefleksikan dan mengapresiasi karya diri sendiri dan teman sekelas menggunakan kosa kata seni rupa yang sesuai."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Mengenali dan menguji coba alat dan/atau bahan yang dimiliki serta prosedur penggunaannya."},
  {e:"Menciptakan (Making/Creating)", t:"Membuat karya seni rupa berdasarkan pengalaman dan hasil pengamatan terhadap lingkungan sekitar."},
  {e:"Berdampak (Impacting)", t:"Menghasilkan karya seni rupa yang berdampak pada perasaan atau mewakili harapannya."}],
 C:[
  {e:"Mengalami (Experiencing)", t:"Menjelaskan unsur rupa dan prinsip desain dalam benda-benda di sekitar/karya seni rupa."},
  {e:"Merefleksikan (Reflecting)", t:"Merefleksikan dan mengapresiasi karya diri sendiri dan teman sekelas menggunakan kosa kata seni rupa yang sesuai."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Mengenali dan menguji coba variasi teknik penggunaan alat dan/atau bahan."},
  {e:"Menciptakan (Making/Creating)", t:"Membuat karya seni rupa berdasarkan pengalaman dan/atau hasil pengamatan terhadap lingkungan sekitar melalui pengembangan imajinasi."},
  {e:"Berdampak (Impacting)", t:"Menghasilkan karya seni rupa yang mewakili minatnya."}]
}},

"Seni Tari": { sumber: SRC046, fase: {
 A:[
  {e:"Mengalami (Experiencing)", t:"Mengenal bentuk tari sebagai media komunikasi serta mengembangkan kesadaran diri dalam bereksplorasi unsur utama tari meliputi gerak, ruang, tenaga, waktu, gerak di tempat dan gerak berpindah."},
  {e:"Merefleksikan (Reflecting)", t:"Mengidentifikasi unsur utama tari meliputi gerak, ruang, tenaga, waktu, gerak di tempat dan gerak berpindah, serta mengemukakan pencapaian diri secara lisan, tulisan, dan kinestetik."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Meragakan hasil gerak berdasarkan etika sebagai penampil dan penonton dengan keyakinan dan percaya diri saat mengekspresikan ide, perasaan kepada penonton atau lingkungan sekitar."},
  {e:"Menciptakan (Creating)", t:"Mengembangkan unsur utama tari (gerak, ruang, waktu, dan tenaga), gerak di tempat, dan gerak berpindah untuk membuat gerak sederhana yang memiliki kesatuan gerak yang indah."},
  {e:"Berdampak (Impacting)", t:"Menerima proses pembelajaran sehingga tumbuh rasa ingin tahu dan dapat menunjukkan antusiasme yang berdampak pada kemampuan diri dalam menyelesaikan aktivitas pembelajaran tari."}],
 B:[
  {e:"Mengalami (Experiencing)", t:"Mengamati bentuk penyajian tari berdasarkan latar belakang serta mengeksplorasi unsur utama tari sesuai level gerak, dan perubahan arah hadap."},
  {e:"Merefleksikan (Reflecting)", t:"Mengidentifikasi unsur utama tari sesuai level gerak, dan perubahan arah hadap, serta menilai pencapaian diri saat melakukan aktivitas pembelajaran tari."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Meragakan hasil tari dengan bekerja secara kooperatif untuk mengembangkan kemampuan bekerja sama dan saling menghargai demi tercapainya tujuan bersama."},
  {e:"Menciptakan (Creating)", t:"Mengembangkan gerak dengan unsur utama tari, level, dan perubahan arah hadap."},
  {e:"Berdampak (Impacting)", t:"Menerima proses pembelajaran sehingga tumbuh rasa ingin tahu dan dapat menunjukkan usaha yang berdampak pada kemampuan diri dalam menyelesaikan aktivitas pembelajaran tari."}],
 C:[
  {e:"Mengalami (Experiencing)", t:"Mengamati berbagai bentuk tari tradisi yang dapat digunakan untuk mengekspresikan diri melalui unsur pendukung tari."},
  {e:"Merefleksikan (Reflecting)", t:"Mengidentifikasi unsur pendukung tari dalam tari tradisi serta menghargai hasil pencapaian diri dengan mempertimbangkan pendapat orang lain."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Meragakan hasil rangkaian gerak tari menggunakan unsur pendukung tari dengan menunjukan kerja sama dan berperan aktif dalam kelompok."},
  {e:"Menciptakan (Creating)", t:"Merangkai gerak tari yang berpijak pada tradisi/kreasi dengan menerapkan desain kelompok."},
  {e:"Berdampak (Impacting)", t:"Menanggapi kejadian-kejadian di lingkungan sekitar melalui tari yang disajikan kepada penonton atau masyarakat sekitar."}]
}},

"Seni Teater": { sumber: SRC046, fase: {
 A:[
  {e:"Mengalami (Experiencing)", t:"Mengamati, merespons, meniru gerak tubuh dan suara sebagai media untuk mengomunikasikan emosi."},
  {e:"Merefleksikan (Reflection)", t:"Mengenali pengalaman dan emosi selama proses berseni teater serta menceritakan sebuah karya dengan kosakata sehari-hari."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Mengenal jenis-jenis properti/alat bantu yang dapat mendukung cerita/permainan peran."},
  {e:"Menciptakan (Creating)", t:"Mengeksplorasi beragam peran mengenai tokoh di sekitar atau rekaan, dan memainkan sebuah lakon pertunjukan."},
  {e:"Berdampak (Impacting)", t:"Memainkan gerak dan lagu sesuai arahan dari pendidik."}],
 B:[
  {e:"Mengalami (Experiencing)", t:"Mengenal teknik dasar akting (pemeranan) melalui proses meniru (mimesis), mengenal gerak tubuh, suara/vokal sesuai tokoh/peran atau perilaku objek sekitar."},
  {e:"Merefleksikan (Reflection)", t:"Mengenali lingkungan sekitarnya dan pengalaman dalam bermain teater."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Menggunakan properti yang sesuai dengan tokoh yang diperankan."},
  {e:"Menciptakan (Creating)", t:"Mengamati berbagai peran, mengenal tokoh di sekitar, dan memainkan sebuah lakon dalam cerita."},
  {e:"Berdampak (Impacting)", t:"Mengenal bentuk lakon dalam bermain teater."}],
 C:[
  {e:"Mengalami (Experiencing)", t:"Melakukan permainan peran berkelompok, seperti improvisasi untuk melatih aksi dan reaksi dalam mengelaborasi cerita atau tokoh dan melakukan pengenalan karakter melalui pengamatan kebiasaan tokoh yang diperankan."},
  {e:"Merefleksikan (Reflection)", t:"Menceritakan pendapatnya tentang sebuah cerita sederhana (penokohan, perwatakan)."},
  {e:"Berpikir dan Bekerja Artistik (Thinking and Working Artistically)", t:"Mengidentifikasi properti sederhana berdasarkan cerita yang akan dimainkan."},
  {e:"Menciptakan (Creating)", t:"Mengenal dan memainkan ragam peran dari cerita sederhana berdasarkan hasil pengamatan."},
  {e:"Berdampak (Impacting)", t:"Memerankan lakon secara individu maupun berkelompok berdasarkan minat, pengamatan, dan pengalaman."}]
}},

"Koding dan Kecerdasan Artifisial": { sumber: SRC046, fase: {
 C:[
  {e:"Berpikir Komputasional", t:"Memahami permasalahan sederhana dalam kehidupan sehari-hari, menerapkan pemecahan masalah secara sistematis, serta menuliskan instruksi logis dan terstruktur menggunakan sekumpulan kosakata atau simbol."},
  {e:"Literasi Digital", t:"Memahami konsep dasar, manfaat, dan dampak teknologi digital, memahami sistem komputer tingkat pradasar, menerapkan pengamanan informasi pribadi dalam komunikasi daring, memanfaatkan internet, dan memproduksi serta mendiseminasi konten digital dalam bentuk teks dan gambar."},
  {e:"Literasi dan Etika Kecerdasan Artifisial", t:"Memahami konsep KA sederhana, manfaat dan dampak KA pada kehidupan sehari-hari, prinsip bahwa KA dikembangkan untuk meningkatkan kesejahteraan manusia dan tidak boleh merugikan manusia, mengetahui perbedaan manusia dan komputer dalam melakukan penginderaan, dan mengetahui perbedaan antara mesin cerdas dan mesin non-cerdas. Memahami etika dasar penggunaan KA seperti empati dan tidak menyakiti orang lain."},
  {e:"Pemanfaatan dan Pengembangan Kecerdasan Artifisial", t:"Menyimulasikan secara sederhana kerja KA saat mengenali pola, mengklasifikasi benda konkret berdasarkan sifatnya, dan mengetahui bagaimana prediksi sistem KA dipengaruhi input benda konkret."}]
}}
};

/* ===== KONSTANTA ASESMEN ===== */
const HURUF = "ABCDEFGH";
const esc = v => String(v ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const nl = v => esc(v).replace(/\n/g,"<br>");

const BENTUK = {
  pg:  { nama:"Pilihan Ganda", petunjuk:"Pilihlah satu jawaban yang paling tepat!", skor:1 },
  pgk: { nama:"Pilihan Ganda Kompleks", petunjuk:"Pilihlah lebih dari satu jawaban yang benar!", skor:2 },
  bs:  { nama:"Benar/Salah", petunjuk:"Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan!", skor:2 },
  mj:  { nama:"Menjodohkan", petunjuk:"Jodohkan pernyataan di lajur kiri dengan jawaban yang tepat di lajur kanan!", skor:2 },
  is:  { nama:"Isian Singkat", petunjuk:"Isilah dengan jawaban singkat yang tepat!", skor:2 },
  ur:  { nama:"Uraian", petunjuk:"Jawablah pertanyaan berikut dengan jelas dan lengkap!", skor:5 }
};
const URUTAN = ["pg","pgk","bs","mj","is","ur"];
const ROMAWI = ["I","II","III","IV","V","VI"];

const JENIS = {
  formatif: { nama:"Asesmen Formatif", singkat:"Formatif", komposisi:{pg:5,pgk:0,bs:0,mj:0,is:3,ur:2}, waktu:35,
    aturan:"Ini ASESMEN FORMATIF: tujuannya memantau proses belajar dan memberi umpan balik, BUKAN menentukan nilai rapor. Soal fokus pada satu atau beberapa tujuan pembelajaran yang sedang dipelajari, mampu mengungkap miskonsepsi yang umum terjadi, dan pengecohnya mencerminkan kesalahan berpikir yang khas. Untuk setiap soal WAJIB isi kolom \"umpan_balik\": saran belajar singkat bagi murid yang menjawab salah." },
  sumatif:  { nama:"Asesmen Sumatif Lingkup Materi", singkat:"Sumatif Lingkup Materi", komposisi:{pg:10,pgk:2,bs:0,mj:0,is:5,ur:3}, waktu:70,
    aturan:"Ini ASESMEN SUMATIF AKHIR LINGKUP MATERI: mengukur ketercapaian tujuan pembelajaran pada satu lingkup materi/bab yang sudah selesai dipelajari. Semua tujuan pembelajaran yang diberikan harus terwakili secara proporsional." },
  asts:     { nama:"Asesmen Sumatif Tengah Semester (ASTS)", singkat:"ASTS", komposisi:{pg:15,pgk:3,bs:2,mj:0,is:5,ur:5}, waktu:90,
    aturan:"Ini ASESMEN SUMATIF TENGAH SEMESTER (ASTS): mengukur ketercapaian seluruh tujuan pembelajaran yang dipelajari selama setengah semester. Sebaran soal harus merata dan proporsional ke semua tujuan pembelajaran/materi yang diberikan; jangan menumpuk di satu materi." },
  asas:     { nama:"Asesmen Sumatif Akhir Semester (ASAS)", singkat:"ASAS", komposisi:{pg:20,pgk:5,bs:0,mj:5,is:5,ur:5}, waktu:120,
    aturan:"Ini ASESMEN SUMATIF AKHIR SEMESTER (ASAS): mengukur ketercapaian seluruh tujuan pembelajaran satu semester penuh. Sebaran soal harus merata dan proporsional ke semua tujuan pembelajaran/materi yang diberikan, dari awal sampai akhir semester." }
};
const LEVELS = {
  LOTS:{ label:"LOTS (C1–C2)", ket:"mengingat/memahami" },
  MOTS:{ label:"MOTS (C3)", ket:"menerapkan" },
  HOTS:{ label:"HOTS (C4–C6)", ket:"menganalisis/mengevaluasi/mencipta" }
};
const MODE_GAMBAR = {
  hibrida: {
    nama: "Mode Hibrida (Otomatis)",
    ket: "SVG presisi untuk diagram, grafik & bangun datar; Gambar AI untuk ilustrasi cerita & konteks nyata."
  },
  svg: {
    nama: "Diagram SVG Saja",
    ket: "Cepat, tajam saat dicetak, 100% akurat untuk hitungan, pecahan, geometri, jam, dan bagan."
  },
  ai: {
    nama: "Ilustrasi AI Saja",
    ket: "Gambar penuh bergaya buku pelajaran modern untuk memperkaya konteks visual soal."
  }
};
const GAYA_GAMBAR = {
  fotokopi: {
    nama: "Ramah Fotokopi (Hitam-Putih Tegas)",
    ket: "Garis tinta hitam tegas di latar putih murni tanpa gradasi gelap agar tetap tajam saat difotokopi."
  },
  warna: {
    nama: "Berwarna (Digital / Cetak Warna)",
    ket: "Ilustrasi buku pelajaran berwarna cerah dan bersih untuk PDF digital atau proyektor."
  }
};
const MODEL_BAWAAN = "gemini-3.5-flash-lite";
const MODEL_GAMBAR_BAWAAN = "gemini-nano-banana-2.1";

const DEF = {
  step:1, sekolah:"", guru:"", kabupaten:"", provinsi:"",
  jenjang:"SD", kelas:"III", mapel:"Matematika", mapelLain:"",
  semester:"1 (Ganjil)", tahun:"2026/2027", jenis:"formatif", waktu:35,
  cpSel:null, cpManual:"", tp:"", materi:"", catatan:"",
  opsi:4, counts:{...JENIS.formatif.komposisi}, skor:Object.fromEntries(URUTAN.map(k=>[k,BENTUK[k].skor])),
  level:{LOTS:30,MOTS:50,HOTS:20}, stimulus:true,
  gambar:true, modeGambar:"hibrida", gayaGambar:"fotokopi",
  soal:[], tab:"soal", apiKey:"", model:MODEL_BAWAAN, modelGambar:MODEL_GAMBAR_BAWAAN
};

/* ===== TURUNAN STATE ===== */
const fase = S => FASE[S.kelas];
const namaMapel = S => (S.mapel==="Muatan Lokal" || S.mapel==="__lain") ? (S.mapelLain.trim() || "Muatan Lokal") : S.mapel;
const cpData = S => (CP[S.mapel] && CP[S.mapel].fase[fase(S)]) || null;
const cpSumber = S => CP[S.mapel] ? CP[S.mapel].sumber : "";
function cpTerpilih(S){
  const d=cpData(S);
  if(!d) return S.cpManual.trim() ? [{e:"Capaian Pembelajaran", t:S.cpManual.trim()}] : [];
  const sel = S.cpSel || d.map((_,i)=>i);
  return d.filter((_,i)=>sel.includes(i));
}
const daftarTP = S => S.tp.split("\n").map(s=>s.replace(/^\s*(\d+[.)]|[-•*])\s*/,"").trim()).filter(Boolean);
const totalSoal = S => URUTAN.reduce((a,k)=>a+(parseInt(S.counts[k])||0),0);
const skorMaks = S => S.soal.reduce((a,q)=>a+(Number(q.skor)||0),0);
const skorRencana = S => URUTAN.reduce((a,k)=>a+(parseInt(S.counts[k])||0)*(Number(S.skor[k])||0),0);
const punyaGambar = q => !!(q && (q.gambarData || q.gambarSvg));

/* ===== UTILITAS GAMBAR & SVG ===== */
function bersihkanSvg(raw){
  if(!raw || typeof raw !== "string") return "";
  const m = raw.match(/<svg[\s\S]*?<\/svg>/i);
  if(!m) return "";
  let s = m[0]
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
  if(!/xmlns=/i.test(s)) s = s.replace(/<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  if(!/viewBox=/i.test(s)) s = s.replace(/<svg/i, '<svg viewBox="0 0 360 220"');
  return s.trim();
}

function svgKePngDataUrl(svgStr){
  return new Promise(resolve => {
    const bersih = bersihkanSvg(svgStr);
    if(!bersih) return resolve("");
    try {
      const vb = bersih.match(/viewBox=["']\s*([\d.-]+)[\s,]+([\d.-]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*["']/i);
      const w = vb ? Math.max(120, Math.min(720, parseFloat(vb[3]) || 360)) : 360;
      const h = vb ? Math.max(80, Math.min(480, parseFloat(vb[4]) || 220)) : 220;
      const scale = 2;
      const blob = new Blob([bersih], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      const timer = setTimeout(() => { URL.revokeObjectURL(url); resolve(""); }, 3000);
      img.onload = () => {
        clearTimeout(timer);
        try {
          const cv = document.createElement("canvas");
          cv.width = Math.round(w * scale);
          cv.height = Math.round(h * scale);
          const ctx = cv.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, cv.width, cv.height);
          ctx.drawImage(img, 0, 0, cv.width, cv.height);
          URL.revokeObjectURL(url);
          resolve(cv.toDataURL("image/png"));
        } catch(e) {
          URL.revokeObjectURL(url);
          resolve("");
        }
      };
      img.onerror = () => { clearTimeout(timer); URL.revokeObjectURL(url); resolve(""); };
      img.src = url;
    } catch(e) { resolve(""); }
  });
}

/* ===== RANCANGAN SLOT SOAL (SEBARAN TP MERATA & ACAK LINTAS BENTUK SOAL) ===== */
function acakUrutan(list){
  const a = list.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function sebarAcakAntiDempet(items){
  const a = acakUrutan(items);
  // Minimalkan item identik muncul bersebelahan pada nomor soal berurutan
  for(let i = 1; i < a.length; i++){
    if(a[i] === a[i - 1]){
      const j = a.findIndex((v, x) => x > i && v !== a[i - 1] && (x === a.length - 1 || v !== a[x + 1]));
      if(j >= 0) [a[i], a[j]] = [a[j], a[i]];
    }
  }
  return a;
}
function rancangSlot(S){
  const slots=[]; let no=1;
  URUTAN.forEach(k=>{ const n=parseInt(S.counts[k])||0; for(let i=0;i<n;i++) slots.push({no:no++, bentuk:k}); });
  const N=slots.length; if(!N) return slots;

  // Distribusi level kognitif
  const p=S.level, tot=(+p.LOTS)+(+p.MOTS)+(+p.HOTS)||1;
  let nL=Math.round(N*p.LOTS/tot), nH=Math.round(N*p.HOTS/tot); if(nL+nH>N) nH=N-nL; const nM=N-nL-nH;
  const kuota={LOTS:nL,MOTS:nM,HOTS:nH}, sisa={...kuota}, urut=[];
  for(let i=0;i<N;i++){
    let best=null,bv=-1;
    for(const k of ["LOTS","MOTS","HOTS"]){ if(sisa[k]<=0) continue; const v=sisa[k]/(kuota[k]||1); if(v>bv){bv=v;best=k;} }
    urut.push(best); sisa[best]--;
  }
  slots.forEach((s,i)=>{ if(s.bentuk==="ur" && urut[i]!=="HOTS"){ const j=urut.findIndex((v,x)=>v==="HOTS" && slots[x].bentuk!=="ur"); if(j>=0){ [urut[i],urut[j]]=[urut[j],urut[i]]; } } });
  slots.forEach((s,i)=>{ s.level=urut[i]; });

  // Distribusi TP / Elemen CP secara merata lintas bentuk soal + diacak per bentuk soal
  const tps = daftarTP(S);
  const els = cpTerpilih(S).map(c=>c.e);
  const sumber = tps.length ? tps : els;
  const pakaiTP = tps.length > 0;

  if(sumber.length){
    const dasar = acakUrutan(sumber);
    let ptr = 0;
    URUTAN.forEach(k => {
      const grup = slots.filter(s => s.bentuk === k);
      if(!grup.length) return;
      const jatah = [];
      for(let i = 0; i < grup.length; i++){
        jatah.push(dasar[ptr % dasar.length]);
        ptr++;
      }
      const teracak = sebarAcakAntiDempet(jatah);
      grup.forEach((slot, idx) => {
        if(pakaiTP) slot.tp = teracak[idx];
        else slot.elemen = teracak[idx];
      });
    });
  }
  return slots;
}

/* ===== PANGGILAN GEMINI & IMAGEN ===== */
async function panggilAI(S, prompt, sistem, json=true){
  const apiKey = (S.apiKey||"").trim(); // kosong: disediakan otomatis oleh Canvas Gemini
  const modelAwal = (S.model||MODEL_BAWAAN).trim().replace(/^models\//,"");
  const daftarModel = apiKey
    ? [...new Set([modelAwal, "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-2.5-flash"].filter(m => m && m !== "gemini-2.5-flash-preview-09-2025"))]
    : [...new Set([modelAwal, "gemini-2.5-flash-preview-09-2025", "gemini-3.5-flash-lite", "gemini-2.5-flash"].filter(Boolean))];

  const body = { contents:[{parts:[{text:prompt}]}], systemInstruction:{parts:[{text:sistem}]}, generationConfig:{ temperature:0.7 } };
  if(json) body.generationConfig.responseMimeType="application/json";
  const jeda=[1000,2000,4000]; let akhir;

  for(const model of daftarModel){
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    let gantiModel = false;
    for(let i=0;i<=jeda.length;i++){
      let res;
      try{ res=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}); }
      catch(e){ akhir=new Error("Tidak dapat terhubung ke layanan Gemini. Periksa koneksi internet Anda atau isi Kunci API di Pengaturan."); if(i<jeda.length){ await new Promise(r=>setTimeout(r,jeda[i])); continue; } break; }
      if(res.ok){
        const d=await res.json(); const c=d?.candidates?.[0];
        const t=(c?.content?.parts||[]).map(p=>p.text||"").join("");
        if(t) return t;
        akhir=new Error("AI tidak mengembalikan jawaban ("+(c?.finishReason||d?.promptFeedback?.blockReason||"kosong")+").");
      } else {
        let pesan=""; try{ pesan=(await res.json())?.error?.message||""; }catch(e){}
        if(res.status===404){
          akhir=new Error("Model \""+model+"\" tidak tersedia. "+pesan);
          gantiModel = true;
          break;
        }
        if(res.status===400||res.status===401||res.status===403){
          if(!apiKey && model !== daftarModel[daftarModel.length - 1]){ gantiModel = true; break; }
          throw new Error("Permintaan ditolak ("+res.status+"). "+(apiKey?"Periksa kembali Kunci API Gemini di Pengaturan.":"Buka Pengaturan di pojok kanan atas dan masukkan Kunci API Gemini Anda.")+" "+pesan);
        }
        if(res.status===429){
          akhir=new Error("Batas pemakaian sementara tercapai (429). Tunggu 15–30 detik lalu coba lagi. "+pesan);
          if(i<jeda.length){ await new Promise(r=>setTimeout(r,jeda[i]*2)); continue; }
          gantiModel = true;
          break;
        }
        akhir=new Error("Layanan Gemini bermasalah ("+res.status+"). "+pesan);
      }
      if(i<jeda.length) await new Promise(r=>setTimeout(r,jeda[i]));
    }
    if(!gantiModel) break;
  }
  throw akhir || new Error("Gagal menghubungi layanan Gemini.");
}

async function buatGambarAI(S, promptGambar, q=null){
  const apiKey = (S.apiKey||"").trim();
  const modelUtama = (S.modelGambar||MODEL_GAMBAR_BAWAAN).trim().replace(/^models\//,"");
  const modeFotokopi = (S.gayaGambar || "fotokopi") === "fotokopi";

  const gayaPrompt = modeFotokopi
    ? "STYLE: High-contrast black-and-white Indonesian school exam worksheet ink line art illustration. Pure solid #FFFFFF white background, crisp bold black ink outlines (2px-3px line weight), clean flat white fills with minimal simple line-hatching ONLY where contrast is needed. STRICTLY NO gray shading, NO gradients, NO dark shadows, NO colored background, NO photorealistic textures—engineered to stay razor-sharp after black-and-white photocopying."
    : "STYLE: Clean, clear modern Indonesian school textbook illustration, crisp neat outlines, bright friendly balanced colors, pure solid #FFFFFF white background, uncluttered composition, educational clarity.";

  const konteksSoal = q
    ? `EDUCATIONAL CONTEXT: ${JENJANG[S.jenjang].nama} Class ${S.kelas}, Subject: ${namaMapel(S)}. Question stem: "${String(q.soal||"").slice(0, 260)}".${q.gambarKeterangan ? ` Caption: "${q.gambarKeterangan}".` : ""}`
    : "";

  const promptLengkap = [
    `Create a single, ultra-clear, accurate educational exam illustration matching this scene: ${promptGambar}`,
    konteksSoal,
    gayaPrompt,
    "RULES: Keep the subject centered with generous white margin, 4:3 horizontal composition, crystal-clear visual details that directly support answering the question, NO watermarks, NO borders/frames, NO random garbled text (only include clean legible labels if explicitly requested in the scene)."
  ].filter(Boolean).join("\n\n");

  const kandidatModel = [...new Set([
    modelUtama,
    "gemini-nano-banana-2.1",
    "gemini-3.1-flash-lite-image",
    "gemini-3.1-flash-image",
    "gemini-2.5-flash-image"
  ].filter(Boolean))];

  for(const mdl of kandidatModel){
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${mdl}:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptLengkap }] }],
          generationConfig: { responseModalities: ["TEXT", "IMAGE"] }
        })
      });
      if(res.ok){
        const d = await res.json();
        const parts = d?.candidates?.[0]?.content?.parts || [];
        const imgPart = parts.find(p => p.inlineData?.data);
        if(imgPart){
          return `data:${imgPart.inlineData.mimeType || "image/png"};base64,${imgPart.inlineData.data}`;
        }
      }
    } catch(e) {}
  }

  return "";
}

async function buatSvgDariSoal(S, q){
  const modeFotokopi = (S.gayaGambar || "fotokopi") === "fotokopi";
  const gayaSvg = modeFotokopi
    ? "RAMAH FOTOKOPI HITAM-PUTIH: latar putih murni (#ffffff), semua garis tegas hitam (#000000, stroke-width 2), isian putih (#ffffff) atau abu sangat tipis (#e5e7eb) atau pola arsiran garis (<pattern>), teks label hitam pekat ukuran minimal 13px font sans-serif tebal. DILARANG memakai blok warna gelap atau gradasi."
    : "BERWARNA BUKU PELAJARAN: latar putih (#ffffff), garis tegas #1e293b, aksen warna edukatif lembut (#2563eb, #0d9488, #f59e0b), teks label jelas minimal 13px.";

  const pr = `Buat SATU kode SVG edukatif yang sangat bersih, rapi, dan akurat untuk soal ${namaMapel(S)} kelas ${S.kelas} berikut:
Stimulus: ${q.stimulus || "-"}
Soal: ${q.soal}
Kunci: ${kunciTeks(q)}
Deskripsi gambar yang diinginkan: ${q.promptGambar || q.gambarKeterangan || "Ilustrasi diagram edukatif sesuai soal"}

ATURAN SVG:
- Gunakan <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg"> dengan latar belakang putih (<rect width="360" height="220" fill="#ffffff"/>).
- ${gayaSvg}
- Pastikan jumlah objek, ukuran, label angka/huruf (bila diagram) 100% konsisten dengan pokok soal dan kunci jawaban.
- Keluarkan JSON sah: {"ilustrasi_svg":"<svg ...>...</svg>","keterangan_gambar":"keterangan singkat bahasa Indonesia"}.`;
  const t = await panggilAI(S, pr, "Anda ilustrator diagram pendidikan SVG profesional. Keluarkan hanya JSON sah.");
  const d = bacaJSON(t);
  return {
    svg: bersihkanSvg(d.ilustrasi_svg || d.svg || ""),
    ket: String(d.keterangan_gambar || q.gambarKeterangan || "").trim()
  };
}

function bacaJSON(t){
  let s=String(t).trim().replace(/^```(?:json)?/i,"").replace(/```$/,"").trim();
  try{ return JSON.parse(s); }catch(e){}
  const a=s.indexOf("["), b=s.lastIndexOf("]"); if(a>=0&&b>a){ try{ return JSON.parse(s.slice(a,b+1)); }catch(e){} }
  const c=s.indexOf("{"), d=s.lastIndexOf("}"); if(c>=0&&d>c){ try{ return JSON.parse(s.slice(c,d+1)); }catch(e){} }
  throw new Error("Jawaban AI tidak dapat dibaca sebagai data.");
}

/* ===== PROMPT ===== */
function konteksPrompt(S){
  const cps=cpTerpilih(S), tps=daftarTP(S);
  return [
    `Jenjang: ${JENJANG[S.jenjang].nama} | Kelas: ${S.kelas} | Fase: ${fase(S)} | Semester: ${S.semester}`,
    `Mata pelajaran: ${namaMapel(S)}`,
    `Jenis asesmen: ${JENIS[S.jenis].nama}`,
    cps.length ? `CAPAIAN PEMBELAJARAN (CP) RESMI Fase ${fase(S)}${cpSumber(S)?" — "+cpSumber(S):""}:\n`+cps.map(c=>`- [${c.e}] ${c.t}`).join("\n") : "CP: (tidak diberikan; gunakan tujuan pembelajaran dan materi di bawah)",
    tps.length ? "TUJUAN PEMBELAJARAN (TP) YANG DIUKUR:\n"+tps.map((t,i)=>`${i+1}. ${t}`).join("\n") : "TP: (tidak diberikan; turunkan indikator soal langsung dari CP dan materi)",
    S.materi.trim() ? "MATERI/LINGKUP MATERI:\n"+S.materi.trim() : "",
    S.catatan.trim() ? "CATATAN GURU (wajib diikuti):\n"+S.catatan.trim() : ""
  ].filter(Boolean).join("\n\n");
}
const SISTEM = `Anda penyusun instrumen asesmen ahli untuk sekolah di Indonesia (Kurikulum Merdeka dengan pendekatan pembelajaran mendalam). Anda sangat teliti terhadap kebenaran isi, ketepatan visual, dan kunci jawaban.
ATURAN ISI:
- Soal HANYA mengukur Capaian Pembelajaran, tujuan pembelajaran, dan materi yang diberikan. Jangan keluar dari lingkup fase tersebut.
- Bahasa Indonesia baku, kalimat jelas, sesuai usia murid kelas tersebut. Untuk mata pelajaran bahasa asing, butir soal memakai bahasa sasaran sesuai kelaziman.
- Setiap soal berdiri sendiri, hanya punya SATU tafsir, dan kuncinya pasti benar. Periksa ulang semua hitungan.
- Pengecoh masuk akal, homogen, panjangnya setara. DILARANG opsi "semua benar", "semua salah", atau "A dan B benar".
- JANGAN merujuk gambar yang tidak ada. Bila soal merujuk gambar/diagram, WAJIB menyertakan ilustrasi pada kolom gambar yang sesuai (jika fitur gambar aktif); jika tidak, tulis data sebagai teks atau tabel teks sederhana di "stimulus".
- Konteks dekat dengan kehidupan murid Indonesia; hindari unsur SARA, kekerasan, merek dagang.
- Level kognitif memakai Taksonomi Bloom revisi (C1–C6) dan harus cocok dengan kata kerja operasional pada indikator.
- Indikator soal berpola: kondisi/stimulus + "murid dapat" + kata kerja operasional + objek.
ATURAN KELUARAN:
- Keluarkan HANYA JSON yang sah berupa array objek, tanpa teks lain dan tanpa markdown.
- Teks polos saja pada teks soal (tanpa markdown). Pecahan ditulis 1/2; pangkat ditulis ^; baris baru memakai \\n.`;

const SKEMA = `FORMAT TIAP OBJEK (isi semua kolom umum, lalu kolom khusus sesuai "bentuk"):
Kolom umum: "no" (nomor soal), "bentuk", "stimulus" (teks bacaan/data/kasus; "" bila tidak perlu), "soal" (pokok soal), "pembahasan" (penjelasan langkah demi langkah mengapa kuncinya benar; untuk pg jelaskan juga mengapa pengecoh salah), "level" ("C1".."C6"), "kko" (kata kerja operasional), "indikator", "materi", "tp" (tujuan pembelajaran yang diukur), "elemen" (nama elemen CP yang diukur, persis seperti nama elemen pada CP di atas), "dimensi" (satu dimensi profil lulusan yang paling relevan), "kesulitan" ("mudah"|"sedang"|"sulit"), "umpan_balik" (saran belajar singkat; boleh "" kecuali diminta), "tipe_gambar" (""|"svg"|"ai"), "ilustrasi_svg" (kode <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">...</svg> lengkap jika tipe_gambar="svg", selain itu ""), "prompt_gambar" (deskripsi visual bahasa Inggris bergaya buku pelajaran bersih tanpa teks jika tipe_gambar="ai", selain itu ""), "keterangan_gambar" (keterangan singkat bahasa Indonesia di bawah gambar; "" jika tanpa gambar).
Kolom khusus:
- bentuk "pg": "opsi" = array teks pilihan TANPA huruf; "kunci" = indeks (mulai 0) pilihan yang benar.
- bentuk "pgk": "opsi" = array teks pilihan TANPA huruf; "kunci" = array indeks pilihan yang benar (minimal 2, tidak boleh semua).
- bentuk "bs": "pernyataan" = array 3–4 objek {"teks": "...", "benar": true/false} (campuran benar dan salah).
- bentuk "mj": "kiri" = array 3–5 pernyataan; "kanan" = array jawaban (boleh 1 lebih banyak sebagai pengecoh); "kunci" = array indeks "kanan" untuk tiap butir "kiri" secara berurutan.
- bentuk "is": "kunci" = jawaban singkat yang benar (kata/frasa/angka); bila ada beberapa bentuk jawaban yang diterima, pisahkan dengan " / ".
- bentuk "ur": "kunci" = jawaban ideal lengkap; "rubrik" = array {"skor": angka, "kriteria": "..."} dari skor tertinggi sampai 0.`;

function aturanGambarPrompt(S){
  if(!S.gambar) return `FITUR GAMBAR NONAKTIF: Isi "tipe_gambar": "", "ilustrasi_svg": "", "prompt_gambar": "", "keterangan_gambar": "" untuk semua soal. Jangan merujuk gambar.`;
  const modeFotokopi = (S.gayaGambar || "fotokopi") === "fotokopi";
  const catatanSvg = modeFotokopi
    ? `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg"> berlatar #ffffff, RAMAH FOTOKOPI HITAM-PUTIH: garis tegas hitam (#000000, stroke-width 2), isian putih atau abu tipis (#e5e7eb)/arsiran, label teks hitam pekat >=13px, tanpa warna gelap/gradasi`
    : `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg"> berlatar #ffffff, garis tegas #1e293b, warna edukatif lembut`;
  const catatanAi = modeFotokopi
    ? `deskripsi visual bahasa Inggris yang sangat detail dan konkret (objek utama, pose/posisi, sudut pandang jelas) untuk ilustrasi garis hitam-putih ramah fotokopi (clean black-and-white ink line art, pure white background, no dark shading)`
    : `deskripsi visual bahasa Inggris yang sangat detail dan konkret (objek utama, pose/posisi, sudut pandang jelas) bergaya ilustrasi buku pelajaran modern berlatar putih bersih`;

  if(S.modeGambar === "svg"){
    return `FITUR SOAL BERGAMBAR AKTIF (MODE DIAGRAM SVG):
- Sertakan ilustrasi SVG ("tipe_gambar": "svg") pada 35%–60% soal yang diperkuat oleh visual (bangun datar/ruang, pecahan, garis bilangan, jam, grafik/diagram batang, rangkaian/bagan IPA, denah).
- Kode "ilustrasi_svg" WAJIB lengkap (${catatanSvg}) dan 100% presisi sesuai data/hitungan di soal & kunci jawaban.
- Isi "prompt_gambar": "". Untuk soal yang tidak butuh gambar, isi "tipe_gambar": "".`;
  }
  if(S.modeGambar === "ai"){
    return `FITUR SOAL BERGAMBAR AKTIF (MODE ILUSTRASI AI — NANO BANANA 2.1):
- Sertakan ilustrasi AI ("tipe_gambar": "ai") pada 35%–55% soal yang diperkuat oleh gambar kontekstual (cerita, hewan/tumbuhan, fenomena alam, aktivitas masyarakat Indonesia, benda sehari-hari).
- Isi "prompt_gambar" dengan ${catatanAi}, yang 100% selaras dengan isi soal dan kunci jawaban.
- JANGAN membuat soal yang jawabannya bergantung pada menghitung jumlah objek kecil secara eksak dari gambar AI. Isi "ilustrasi_svg": "". Untuk soal tanpa gambar, isi "tipe_gambar": "".`;
  }
  return `FITUR SOAL BERGAMBAR AKTIF (MODE HIBRIDA OTOMATIS — SVG + NANO BANANA 2.1):
- Sertakan ilustrasi pada sekitar 40%–60% soal yang memang lebih kuat jika memakai visual (minimal 1–2 soal per kelompok jika relevan).
- Pilih "tipe_gambar": "svg" untuk diagram, bangun datar/ruang, pecahan, jam, grafik/diagram batang, garis bilangan, pola bentuk, atau skema sains yang menuntut ketepatan jumlah/ukuran/label; tulis kode lengkap di "ilustrasi_svg" (${catatanSvg}, rapi, dan 100% cocok dengan kunci).
- Pilih "tipe_gambar": "ai" untuk ilustrasi kontekstual/naratif (hewan, tumbuhan, ekosistem, suasana pasar/sekolah/keluarga Indonesia, cerita, profesi, budaya); tulis ${catatanAi} di "prompt_gambar".
- Untuk soal yang tidak memerlukan gambar, isi "tipe_gambar": "", "ilustrasi_svg": "", "prompt_gambar": "", "keterangan_gambar": "".`;
}

function promptBatch(S, slots, sudah){
  const spes=slots.map(s=>({no:s.no, bentuk:s.bentuk, target_level:LEVELS[s.level].label+" — "+LEVELS[s.level].ket, tp:s.tp||undefined, elemen:s.elemen||undefined, skor_maks:Number(S.skor[s.bentuk])||1}));
  return `${konteksPrompt(S)}

${JENIS[S.jenis].aturan}

${aturanGambarPrompt(S)}

TUGAS: Buat ${slots.length} butir soal sesuai spesifikasi berikut. Patuhi "no", "bentuk", dan "target_level" tiap butir. Bila "tp" diisi, soal itu harus mengukur TP tersebut.
SPESIFIKASI_SOAL_JSON: ${JSON.stringify(spes)}

Jumlah pilihan untuk pg dan pgk: ${S.opsi} pilihan.
${S.stimulus ? "Gunakan stimulus (teks pendek, data, tabel teks, atau kasus kontekstual) pada soal MOTS dan HOTS bila memperkuat pengukuran. Stimulus harus benar-benar diperlukan untuk menjawab." : "Gunakan stimulus hanya bila mutlak diperlukan."}
Untuk bentuk "ur", total skor tertinggi pada rubrik = "skor_maks".
${sudah.length ? "SOAL YANG SUDAH ADA (jangan mengulang hal yang sama; variasikan konteks dan aspek yang diukur):\n"+sudah.map(q=>`- (${q.no}) ${String(q.soal).slice(0,110)}`).join("\n") : ""}

${SKEMA}`;
}

/* ===== VALIDASI & NORMALISASI ===== */
function acak(arr){ const a=arr.map((v,i)=>i); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function normalisasi(S, q, slot){
  if(!q || typeof q!=="object") return null;
  const tipeG = String(q.tipe_gambar || "").trim().toLowerCase();
  const svgBersih = bersihkanSvg(q.ilustrasi_svg || "");
  const promptG = String(q.prompt_gambar || "").trim();
  const o={ no:slot.no, bentuk:slot.bentuk, stimulus:String(q.stimulus||"").trim(), soal:String(q.soal||"").trim(), pembahasan:String(q.pembahasan||"").trim(),
    level:(String(q.level||"").toUpperCase().match(/C[1-6]/)||[""])[0], kko:String(q.kko||"").trim(), indikator:String(q.indikator||"").trim(), materi:String(q.materi||"").trim(),
    tp:String(q.tp||slot.tp||"").trim(), elemen:String(q.elemen||slot.elemen||"").trim(), dimensi:String(q.dimensi||"").trim(), kesulitan:String(q.kesulitan||"").trim().toLowerCase(),
    umpan_balik:String(q.umpan_balik||"").trim(), skor:Number(S.skor[slot.bentuk])||1, target:slot.level,
    tipeGambar: S.gambar ? (tipeG === "svg" && svgBersih ? "svg" : tipeG === "ai" && promptG ? "ai" : svgBersih ? "svg" : "") : "",
    gambarSvg: S.gambar && (tipeG === "svg" || (!tipeG && svgBersih)) ? svgBersih : "",
    promptGambar: S.gambar ? promptG : "",
    gambarData: "",
    gambarKeterangan: S.gambar ? String(q.keterangan_gambar || "").trim() : ""
  };
  if(!o.soal) return null;
  if(!o.level) o.level={LOTS:"C2",MOTS:"C3",HOTS:"C4"}[slot.level];
  const bersih = t => String(t??"").replace(/^\s*[A-Ha-h][.)]\s+/,"").trim();
  const k=slot.bentuk;
  if(k==="pg"||k==="pgk"){
    const ops=(Array.isArray(q.opsi)?q.opsi:[]).map(bersih).filter(Boolean); if(ops.length<3) return null;
    let kc = k==="pg" ? [q.kunci] : (Array.isArray(q.kunci)?q.kunci:[q.kunci]);
    kc=[...new Set(kc.map(v=> typeof v==="string" && /^[A-Ha-h]$/.test(v.trim()) ? HURUF.indexOf(v.trim().toUpperCase()) : parseInt(v)).filter(v=>Number.isInteger(v)&&v>=0&&v<ops.length))];
    if(k==="pg" && kc.length!==1) return null;
    if(k==="pgk" && (kc.length<2 || kc.length>=ops.length)) return null;
    const urut=acak(ops); o.opsi=urut.map(i=>ops[i]); const baru=kc.map(v=>urut.indexOf(v)).sort((a,b)=>a-b);
    o.kunci = k==="pg" ? baru[0] : baru;
  } else if(k==="bs"){
    const p=(Array.isArray(q.pernyataan)?q.pernyataan:[]).map(x=>({teks:String(x?.teks||"").trim(), benar: x?.benar===true || ["true","benar"].includes(String(x?.benar).toLowerCase())})).filter(x=>x.teks);
    if(p.length<2) return null; o.pernyataan=p;
  } else if(k==="mj"){
    const ki=(Array.isArray(q.kiri)?q.kiri:[]).map(v=>String(v).trim()).filter(Boolean), ka=(Array.isArray(q.kanan)?q.kanan:[]).map(bersih).filter(Boolean);
    const kc=(Array.isArray(q.kunci)?q.kunci:[]).map(v=>parseInt(v));
    if(ki.length<2 || ka.length<ki.length || kc.length!==ki.length || kc.some(v=>!Number.isInteger(v)||v<0||v>=ka.length) || new Set(kc).size!==kc.length) return null;
    const urut=acak(ka); o.kiri=ki; o.kanan=urut.map(i=>ka[i]); o.kunci=kc.map(v=>urut.indexOf(v));
  } else if(k==="is"){
    o.kunci=String(q.kunci??"").trim(); if(!o.kunci) return null;
  } else if(k==="ur"){
    o.kunci=String(q.kunci??"").trim(); if(!o.kunci) return null;
    let r=(Array.isArray(q.rubrik)?q.rubrik:[]).map(x=>({skor:Number(x?.skor), kriteria:String(x?.kriteria||"").trim()})).filter(x=>x.kriteria && !isNaN(x.skor));
    if(!r.length) r=[{skor:o.skor,kriteria:"Jawaban benar dan lengkap sesuai kunci."},{skor:Math.max(1,Math.round(o.skor/2)),kriteria:"Jawaban benar sebagian."},{skor:0,kriteria:"Jawaban salah atau tidak menjawab."}];
    const mx=Math.max(...r.map(x=>x.skor)); if(mx>0 && mx!==o.skor) r=r.map(x=>({skor:Math.round(x.skor*o.skor/mx*10)/10, kriteria:x.kriteria}));
    o.rubrik=r.sort((a,b)=>b.skor-a.skor);
  }
  return o;
}
function kunciTeks(q){
  switch(q.bentuk){
    case "pg": return HURUF[q.kunci];
    case "pgk": return q.kunci.map(i=>HURUF[i]).join(", ");
    case "bs": return q.pernyataan.map((p,i)=>`${i+1}) ${p.benar?"Benar":"Salah"}`).join("; ");
    case "mj": return q.kunci.map((k,i)=>`${i+1}–${HURUF[k]}`).join("; ");
    default: return q.kunci;
  }
}
async function buatBatch(S, slots, sudah){
  const hasil=[]; let sisa=slots.slice();
  for(let coba=0; coba<2 && sisa.length; coba++){
    const teks=await panggilAI(S, promptBatch(S, sisa, sudah.concat(hasil)), SISTEM);
    let arr; try{ arr=bacaJSON(teks); }catch(e){ if(coba===1) throw e; continue; }
    if(!Array.isArray(arr)) arr=arr.soal||arr.items||arr.data||[arr];
    const belum=[];
    sisa.forEach((slot,i)=>{
      const cocok=x=>!x?.bentuk || String(x.bentuk).toLowerCase()===slot.bentuk;
      const kand=arr.find(x=>parseInt(x?.no)===slot.no && cocok(x)) || (cocok(arr[i])?arr[i]:null);
      const n=normalisasi(S, kand, slot); if(n) hasil.push(n); else belum.push(slot);
    });
    sisa=belum;
  }
  return {hasil, gagal:sisa};
}

async function lengkapiGambarBatch(S, daftarSoal, onProgres){
  if(!S.gambar) return daftarSoal;
  const hasil = [];
  for(const q of daftarSoal){
    if(q.tipeGambar === "ai" && q.promptGambar && !q.gambarData){
      if(onProgres) onProgres(`Membuat ilustrasi Nano Banana 2.1 soal nomor ${q.no}…`);
      let dataUrl = await buatGambarAI(S, q.promptGambar, q);
      if(dataUrl){
        hasil.push({ ...q, gambarData: dataUrl, gambarSvg: "" });
      } else {
        // Fallback halus ke SVG jika endpoint gambar tidak aktif di kunci/lingkungan ini
        if(onProgres) onProgres(`Menyusun ilustrasi SVG alternatif soal nomor ${q.no}…`);
        try {
          const alt = await buatSvgDariSoal(S, q);
          if(alt.svg) hasil.push({ ...q, tipeGambar: "svg", gambarSvg: alt.svg, gambarKeterangan: alt.ket || q.gambarKeterangan });
          else hasil.push({ ...q, tipeGambar: "" });
        } catch(e) {
          hasil.push({ ...q, tipeGambar: "" });
        }
      }
    } else {
      hasil.push(q);
    }
  }
  return hasil;
}

/* ===== PEMBANGUN DOKUMEN (HTML ramah Word) ===== */
const TB='border="1" cellspacing="0" cellpadding="5" style="border-collapse:collapse;width:100%;"';
function identitas(S, judul){
  return `<p align="center" style="text-align:center;margin:0;font-size:14pt;"><b>${esc(judul)}</b></p>
<p align="center" style="text-align:center;margin:0;font-size:13pt;"><b>${esc(JENIS[S.jenis].nama.toUpperCase())}</b></p>
<p align="center" style="text-align:center;margin:0 0 6pt;font-size:12pt;"><b>${esc((S.sekolah||"........................................").toUpperCase())}</b><br>TAHUN PELAJARAN ${esc(S.tahun)}</p>
<hr size="2" color="black">`;
}
function tabelIdentitas(S, murid){
  const tdNo = 'border:0 none;mso-border-alt:none;padding:2pt 3pt;';
  const b=(a,v)=>`<td width="18%" style="${tdNo}width:18%;">${a}</td><td width="32%" style="${tdNo}width:32%;">: ${v}</td>`;
  return `<table class="tanpa" border="0" cellspacing="0" cellpadding="2" style="width:100%;border:0 none;mso-border-alt:none;border-collapse:collapse;margin:4pt 0 8pt;">
<tr>${b("Mata Pelajaran",esc(namaMapel(S)))}${b(murid?"Nama":"Penyusun", murid?"..............................":esc(S.guru||".............................."))}</tr>
<tr>${b("Kelas/Fase",esc(S.kelas)+"/"+fase(S))}${b(murid?"No. Absen":"Jumlah Soal", murid?"..............":S.soal.length+" butir")}</tr>
<tr>${b("Semester",esc(S.semester))}${b("Waktu",esc(S.waktu)+" menit")}</tr></table><hr size="1" color="black">`;
}
function blokGambarHTML(q, untukWord, tanpaIndent=false){
  const ml = tanpaIndent ? "0" : "22pt";
  const ket = q.gambarKeterangan ? `<p style="font-size:9.5pt;font-style:italic;color:#334155;margin:3pt 0 0;text-align:center;">${esc(q.gambarKeterangan)}</p>` : "";
  if(q.gambarData){
    return `<div class="ilustrasi-wrap" style="text-align:center;margin:5pt 0 6pt ${ml};"><img src="${q.gambarData}" alt="${esc(q.gambarKeterangan || 'Ilustrasi soal ' + q.no)}" width="300" style="max-width:320px;max-height:210px;width:auto;height:auto;border:1px solid #cbd5e1;" />${ket}</div>`;
  }
  if(q.gambarSvg){
    if(untukWord && q.gambarPngWord){
      return `<div class="ilustrasi-wrap" style="text-align:center;margin:5pt 0 6pt ${ml};"><img src="${q.gambarPngWord}" alt="${esc(q.gambarKeterangan || 'Diagram soal ' + q.no)}" width="320" style="max-width:340px;max-height:220px;width:auto;height:auto;border:1px solid #cbd5e1;" />${ket}</div>`;
    }
    return `<div class="ilustrasi-wrap" style="text-align:center;margin:5pt 0 6pt ${ml};"><div class="ilustrasi-svg" style="display:inline-block;max-width:360px;width:100%;border:1px solid #cbd5e1;background:#ffffff;padding:4pt;">${q.gambarSvg}</div>${ket}</div>`;
  }
  return "";
}
function butirHTML(q, alat, untukWord=false, untukKartu=false){
  let h="";
  const ml = untukKartu ? "0" : "22pt";
  if(q.stimulus){
    h+=`<div class="stimulus-box" style="border:1px solid #334155;background:#f8fafc;padding:6pt 8pt;margin:4pt 0 5pt ${ml};text-align:justify;">${nl(q.stimulus)}</div>`;
  }
  if(punyaGambar(q)) h+=blokGambarHTML(q, untukWord, untukKartu);

  const pokok = untukKartu
    ? `<p class="soal-pokok" style="margin:3pt 0 3pt 0;text-align:justify;">${nl(q.soal)}</p>`
    : `<p class="soal-pokok" style="margin:4pt 0 3pt 22pt;text-indent:-22pt;text-align:justify;"><b>${q.no}.</b>&nbsp;&nbsp;${nl(q.soal)}</p>`;

  if(q.bentuk==="pg"||q.bentuk==="pgk"){
    const isPgk = q.bentuk === "pgk";
    const opsiMl = untukKartu ? (isPgk ? "24pt" : "18pt") : (isPgk ? "46pt" : "40pt");
    const opsiTi = isPgk ? "-24pt" : "-18pt";
    h+=pokok+q.opsi.map((o,i)=>`<p class="soal-opsi" style="margin:1.5pt 0 1.5pt ${opsiMl};text-indent:${opsiTi};text-align:justify;">${isPgk?"☐ ":""}${HURUF[i]}.&nbsp;&nbsp;${nl(o)}</p>`).join("");
  } else if(q.bentuk==="bs"){
    h+=pokok+`<div style="margin:4pt 0 6pt ${ml};"><table ${TB}><tr><th style="width:8%;">No.</th><th>Pernyataan</th><th style="width:12%;">Benar</th><th style="width:12%;">Salah</th></tr>`+
      q.pernyataan.map((p,i)=>`<tr><td align="center">${i+1}</td><td>${nl(p.teks)}</td><td></td><td></td></tr>`).join("")+`</table></div>`;
  } else if(q.bentuk==="mj"){
    const n=Math.max(q.kiri.length,q.kanan.length);
    h+=pokok+`<div style="margin:4pt 0 6pt ${ml};"><table ${TB}><tr><th style="width:50%;">Pernyataan</th><th style="width:14%;">Jawaban</th><th>Pilihan Jawaban</th></tr>`+
      Array.from({length:n},(_,i)=>`<tr><td>${q.kiri[i]!==undefined?(i+1)+". "+nl(q.kiri[i]):""}</td><td align="center">${q.kiri[i]!==undefined?"( ...... )":""}</td><td>${q.kanan[i]!==undefined?HURUF[i]+". "+nl(q.kanan[i]):""}</td></tr>`).join("")+`</table></div>`;
  } else {
    h+=pokok;
  }
  if(alat){
    const labelG = punyaGambar(q) ? "Ganti gambar" : "Tambah gambar";
    const badgeG = punyaGambar(q) ? `<span class="badge-g">${q.gambarData ? "Ilustrasi AI" : "Diagram SVG"}</span>` : "";
    const hapusG = punyaGambar(q) ? `<button type="button" data-hapus-gambar="${q.no}" class="btn-hapus">Hapus gambar</button>` : "";
    h+=`<div class="alat">${badgeG}<button type="button" data-sunting="${q.no}">Sunting</button><button type="button" data-ganti="${q.no}">Ganti soal</button><button type="button" data-ganti-gambar="${q.no}">${labelG}</button>${hapusG}</div>`;
  }
  return `<div class="butir" style="margin-bottom:8pt;page-break-inside:avoid;break-inside:avoid;">${h}</div>`;
}
const kelompok = S => URUTAN.map(k=>({k, daftar:S.soal.filter(q=>q.bentuk===k)})).filter(g=>g.daftar.length);
function docSoal(S, alat, untukWord=false){
  let h=identitas(S,"NASKAH SOAL")+tabelIdentitas(S,true);
  kelompok(S).forEach((g,i)=>{ h+=`<p style="margin:10pt 0 4pt;"><b>${ROMAWI[i]}. ${BENTUK[g.k].nama.toUpperCase()}</b><br><i>${BENTUK[g.k].petunjuk}</i></p>`+g.daftar.map(q=>butirHTML(q,alat,untukWord)).join(""); });
  return h;
}
function docKunci(S){
  const f=S.jenis==="formatif";
  return identitas(S,"KUNCI JAWABAN DAN PEMBAHASAN")+tabelIdentitas(S,false)+
   `<table ${TB}><tr><th style="width:6%;">No.</th><th style="width:13%;">Bentuk</th><th style="width:20%;">Kunci</th><th>Pembahasan${f?" dan Umpan Balik":""}</th><th style="width:7%;">Skor</th></tr>`+
   S.soal.map(q=>`<tr><td align="center">${q.no}</td><td>${BENTUK[q.bentuk].nama}</td><td>${nl(kunciTeks(q))}</td><td>${nl(q.pembahasan)}${f&&q.umpan_balik?`<br><i><b>Umpan balik:</b> ${nl(q.umpan_balik)}</i>`:""}</td><td align="center">${q.skor}</td></tr>`).join("")+
   `<tr><td colspan="4" align="right"><b>Skor maksimum</b></td><td align="center"><b>${skorMaks(S)}</b></td></tr></table>`;
}
function docSkor(S){
  let h=identitas(S,"PEDOMAN PENSKORAN")+tabelIdentitas(S,false)+
   `<table ${TB}><tr><th style="width:6%;">No.</th><th>Bentuk Soal</th><th style="width:16%;">Nomor Soal</th><th style="width:12%;">Jumlah</th><th style="width:14%;">Skor/soal</th><th style="width:14%;">Skor Total</th><th>Ketentuan</th></tr>`;
  const ket={pg:"Benar = skor penuh; salah = 0.", pgk:"Skor penuh bila semua pilihan benar dipilih dan tidak ada pilihan salah; selain itu 0.", bs:"Skor soal dibagi rata untuk tiap pernyataan yang dijawab benar.", mj:"Skor soal dibagi rata untuk tiap pasangan yang benar.", is:"Benar = skor penuh; salah = 0. Variasi ejaan yang bermakna sama diterima.", ur:"Sesuai rubrik tiap soal di bawah."};
  kelompok(S).forEach((g,i)=>{ const n=g.daftar.map(q=>q.no); const tot=g.daftar.reduce((a,q)=>a+q.skor,0);
    h+=`<tr><td align="center">${i+1}</td><td>${BENTUK[g.k].nama}</td><td align="center">${n[0]}${n.length>1?"–"+n[n.length-1]:""}</td><td align="center">${n.length}</td><td align="center">${g.daftar[0].skor}</td><td align="center">${tot}</td><td>${ket[g.k]}</td></tr>`; });
  h+=`<tr><td colspan="5" align="right"><b>Skor maksimum</b></td><td align="center"><b>${skorMaks(S)}</b></td><td></td></tr></table>
<p style="margin:8pt 0;"><b>Nilai = (skor perolehan ÷ ${skorMaks(S)}) × 100</b></p>`;
  const ur=S.soal.filter(q=>q.bentuk==="ur");
  if(ur.length) h+=`<p style="margin:10pt 0 4pt;"><b>RUBRIK SOAL URAIAN</b></p><table ${TB}><tr><th style="width:8%;">No.</th><th style="width:38%;">Jawaban Ideal</th><th>Kriteria</th><th style="width:9%;">Skor</th></tr>`+
    ur.map(q=>q.rubrik.map((r,i)=>`<tr>${i===0?`<td align="center" rowspan="${q.rubrik.length}">${q.no}</td><td rowspan="${q.rubrik.length}">${nl(q.kunci)}</td>`:""}<td>${nl(r.kriteria)}</td><td align="center">${r.skor}</td></tr>`).join("")).join("")+`</table>`;
  if(S.jenis==="formatif") h+=`<p style="margin:8pt 0;"><i>Catatan: hasil asesmen formatif dipakai untuk umpan balik dan perbaikan pembelajaran, bukan untuk menentukan nilai rapor.</i></p>`;
  return h;
}
function docKisi(S){
  const cps=cpTerpilih(S);
  let h=identitas(S,"KISI-KISI SOAL")+tabelIdentitas(S,false);
  if(cps.length) h+=`<p style="margin:4pt 0;"><b>Capaian Pembelajaran Fase ${fase(S)}</b>${cpSumber(S)?` <i>(${esc(cpSumber(S))})</i>`:""}</p><table ${TB}><tr><th style="width:24%;">Elemen</th><th>Capaian Pembelajaran</th></tr>`+cps.map(c=>`<tr><td>${esc(c.e)}</td><td>${nl(c.t)}</td></tr>`).join("")+`</table><br>`;
  h+=`<table ${TB}><tr><th style="width:4%;">No.</th><th style="width:11%;">Elemen</th><th style="width:19%;">Tujuan Pembelajaran</th><th style="width:11%;">Materi</th><th>Indikator Soal</th><th style="width:7%;">Level Kognitif</th><th style="width:10%;">Dimensi Profil Lulusan</th><th style="width:9%;">Bentuk Soal</th><th style="width:5%;">No. Soal</th></tr>`+
    S.soal.map((q,i)=>`<tr><td align="center">${i+1}</td><td>${esc(q.elemen)}</td><td>${nl(q.tp)}</td><td>${esc(q.materi)}</td><td>${nl(q.indikator)}</td><td align="center">${esc(q.level)}</td><td>${esc(q.dimensi)}</td><td>${BENTUK[q.bentuk].nama}</td><td align="center">${q.no}</td></tr>`).join("")+`</table>`;
  const lv={}; S.soal.forEach(q=>lv[q.level]=(lv[q.level]||0)+1);
  h+=`<p style="margin:8pt 0 2pt;"><b>Rekap level kognitif:</b> `+["C1","C2","C3","C4","C5","C6"].filter(k=>lv[k]).map(k=>`${k} = ${lv[k]} soal`).join("; ")+`</p>`;
  return h;
}
function docKartu(S, untukWord=false){
  const cpOf=q=>{ const c=cpTerpilih(S); const m=c.find(x=>x.e===q.elemen) || c.find(x=>q.elemen && (x.e.includes(q.elemen)||q.elemen.includes(x.e))); return m? m.t : (c.length===1?c[0].t:""); };
  const b=(a,v)=>`<tr><td style="border:none;width:38%;">${a}</td><td style="border:none;">: ${v}</td></tr>`;
  return S.soal.map((q,i)=>`${i?'<br clear="all" style="page-break-before:always;">':""}
<table ${TB}><tr><td colspan="2" align="center"><b>PROFIL BUTIR SOAL<br>${esc(JENIS[S.jenis].nama.toUpperCase())}<br>TAHUN PELAJARAN ${esc(S.tahun)}</b></td></tr>
<tr><td style="width:50%;vertical-align:top;"><table class="tanpa" cellspacing="0" cellpadding="1" style="width:100%;border:none;">
${b("Satuan Pendidikan",esc(S.sekolah||"...................."))}${b("Kabupaten/Kota",esc(S.kabupaten||"...................."))}${b("Provinsi",esc(S.provinsi||"...................."))}${b("Mata Pelajaran",esc(namaMapel(S)))}</table></td>
<td style="vertical-align:top;"><table class="tanpa" cellspacing="0" cellpadding="1" style="width:100%;border:none;">
${b("Kelas/Fase/Semester",esc(S.kelas)+"/"+fase(S)+"/"+esc(S.semester))}${b("Bentuk Soal",BENTUK[q.bentuk].nama)}${b("Kurikulum","Kurikulum Merdeka")}${b("Penyusun",esc(S.guru||"...................."))}</table></td></tr>
<tr><td style="vertical-align:top;"><b>Capaian Pembelajaran${q.elemen?" (Elemen "+esc(q.elemen)+")":""}:</b><br>${nl(cpOf(q))||"-"}<br><br>
<b>Tujuan Pembelajaran:</b><br>${nl(q.tp)||"-"}<br><br><b>Materi:</b><br>${esc(q.materi)||"-"}<br><br>
<b>Indikator Soal:</b><br>${nl(q.indikator)||"-"}<br><br><b>Level Kognitif:</b> ${esc(q.level)}${q.kko?" ("+esc(q.kko)+")":""}<br><b>Tingkat Kesulitan:</b> ${esc(q.kesulitan)||"-"}<br><b>Dimensi Profil Lulusan:</b> ${esc(q.dimensi)||"-"}</td>
<td style="vertical-align:top;"><b>Nomor Soal: ${q.no}</b><br><b>Rumusan Butir Soal:</b><br>${butirHTML(q,false,untukWord,true)}
<br><b>Kunci Jawaban:</b> ${nl(kunciTeks(q))}<br><b>Skor:</b> ${q.skor}<br><br><b>Pembahasan:</b><br>${nl(q.pembahasan)}</td></tr></table>`).join("");
}
const DOK = {
  soal: ["Naskah Soal", (S, w=false)=>docSoal(S,false,w)],
  kunci: ["Kunci & Pembahasan", docKunci],
  skor: ["Pedoman Penskoran", docSkor],
  kisi: ["Kisi-kisi", docKisi],
  kartu: ["Profil Butir Soal", (S, w=false)=>docKartu(S,w)]
};
const CSSDOK = `body{font-family:'Times New Roman',serif;font-size:11pt;line-height:1.3;color:#000;} table{border-collapse:collapse;width:100%;} th,td{border:1px solid #000;padding:4pt 5pt;vertical-align:top;} th{background:#e6e6e6;text-align:center;} table.tanpa,table.tanpa td{border:0 none !important;mso-border-alt:none !important;} .butir{margin-bottom:8pt;page-break-inside:avoid;break-inside:avoid;} p{margin:0 0 3pt;} .soal-pokok,.soal-opsi{line-height:1.35;} .stimulus-box{border:1px solid #334155;background:#f8fafc;padding:6pt 8pt;} .ilustrasi-svg svg{max-width:100%;height:auto;display:block;margin:0 auto;}`;

function unduh(nama, isi, tipe){
  const blob=new Blob(isi,{type:tipe}); const url=URL.createObjectURL(blob);
  const a=document.createElement("a"); a.href=url; a.download=nama; document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); },300);
}
async function eksporWord(S, hanya){
  const soalSiap = await Promise.all(S.soal.map(async q => {
    if(q.gambarSvg && !q.gambarData){
      const png = await svgKePngDataUrl(q.gambarSvg);
      return png ? { ...q, gambarPngWord: png } : q;
    }
    return q;
  }));
  const snapWord = { ...S, soal: soalSiap };
  const kunciDok=hanya?[hanya]:Object.keys(DOK);
  const isi=kunciDok.map((k,i)=>`${i?'<br clear="all" style="page-break-before:always;">':""}${DOK[k][1](snapWord, true)}`).join("");
  const html=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>Paket Asesmen — Edu Cakra ID</title><!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]--><style>@page{size:21cm 29.7cm;margin:2cm;} ${CSSDOK}</style></head><body>${isi}</body></html>`;
  const nm=`${JENIS[S.jenis].singkat}_${namaMapel(S)}_Kelas_${S.kelas}${hanya?"_"+DOK[hanya][0]:""}`.replace(/[^A-Za-z0-9]+/g,"_")+".doc";
  unduh(nm, ["",html], "application/msword");
}

/* ===== KOMPONEN APLIKASI ===== */
const muatAwal = () => {
  try {
    const r = localStorage.getItem("gsa_canvas");
    if (r) {
      const s = Object.assign(JSON.parse(JSON.stringify(DEF)), JSON.parse(r));
      if (!s.model || s.model === "gemini-2.5-flash-preview-09-2025") s.model = MODEL_BAWAAN;
      if (!s.modelGambar || s.modelGambar.includes("imagen-3")) s.modelGambar = MODEL_GAMBAR_BAWAAN;
      if (!s.gayaGambar) s.gayaGambar = "fotokopi";
      if (s.step === 4 && !s.soal.length) s.step = 3;
      return s;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEF));
};

const inputCls = "w-full mt-1.5 bg-slate-950/70 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100 placeholder:text-slate-500 focus:border-amber-400/80 focus:ring-4 focus:ring-amber-400/15 focus:bg-slate-950 outline-none transition-all";
const labelCls = "text-[11px] font-bold text-slate-400 uppercase tracking-wider block";
const btnUtama = "bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:via-amber-400 hover:to-orange-400 text-slate-950 px-5 py-2.5 rounded-xl font-extrabold text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer";
const btnNavy = "bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer";
const btnSek = "bg-white/6 hover:bg-white/12 text-slate-200 border border-white/12 hover:border-white/25 px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-40 transition-all cursor-pointer";

const LANGKAH = [
  { n: 1, label: "Identitas", ikon: GraduationCap },
  { n: 2, label: "CP & TP", ikon: BookOpen },
  { n: 3, label: "Konfigurasi", ikon: SlidersHorizontal },
  { n: 4, label: "Hasil", ikon: FileCheck2 }
];

export default function App() {
  const [S, setS] = useState(muatAwal);
  const [pesan, setPesan] = useState({ jenis: "", teks: "" });
  const [status, setStatus] = useState(null);
  const [sibuk, setSibuk] = useState(false);
  const [atur, setAtur] = useState(false);
  const [sunting, setSunting] = useState(null);
  const [konfirm, setKonfirm] = useState("");
  const ref = useRef(S); ref.current = S;
  const sibukRef = useRef(false), batalRef = useRef(false), fileRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem("gsa_canvas", JSON.stringify(S)); } catch (e) {}
  }, [S]);

  const up = patch => setS(p => ({ ...p, ...(typeof patch === "function" ? patch(p) : patch) }));
  const info = (jenis, teks) => setPesan({ jenis, teks });

  const mapelList = daftarMapel(S.jenjang, S.kelas);
  const adaCP = !!cpData(S);
  const ok1 = S.sekolah.trim() !== "" && namaMapel(S).trim() !== "" && +S.waktu > 0;
  const ok2 = cpTerpilih(S).length > 0 || daftarTP(S).length > 0 || S.materi.trim() !== "";
  const ok3 = totalSoal(S) > 0;

  const gantiJenjang = (jenjang, kelas) => up(p => {
    const kls = kelas || JENJANG[jenjang].kelas[0]; const mp = daftarMapel(jenjang, kls);
    return { jenjang, kelas: kls, mapel: mp.includes(p.mapel) || p.mapel === "__lain" ? p.mapel : (mp.includes("Matematika") ? "Matematika" : mp[0]), cpSel: null };
  });
  const keLangkah = n => { up({ step: n }); info("", ""); window.scrollTo({ top: 0, behavior: "smooth" }); };

  /* ---- AI ---- */
  async function buatSemua(lanjut) {
    if (sibukRef.current) return; sibukRef.current = true; setSibuk(true); batalRef.current = false; info("", "");
    let soal = lanjut ? ref.current.soal : [];
    up({ step: 4, tab: "soal", soal });
    const snap = { ...ref.current, soal };
    const rencana = rancangSlot(snap); const ada = new Set(soal.map(q => q.no));
    const antre = rencana.filter(s => !ada.has(s.no)); const UK = 6; let galat = "";
    try {
      for (let i = 0; i < antre.length; i += UK) {
        if (batalRef.current) break;
        const grup = antre.slice(i, i + UK);
        setStatus({ teks: `Menyusun soal nomor ${grup[0].no}–${grup[grup.length - 1].no} dari ${rencana.length}…`, frac: soal.length / rencana.length });
        const { hasil } = await buatBatch(snap, grup, soal);
        const hasilBergambar = await lengkapiGambarBatch(snap, hasil, teks => {
          setStatus({ teks, frac: (soal.length + hasil.length * 0.5) / rencana.length });
        });
        soal = soal.concat(hasilBergambar).sort((a, b) => a.no - b.no); snap.soal = soal; up({ soal });
      }
    } catch (e) { galat = e.message; }
    sibukRef.current = false; setSibuk(false); setStatus(null);
    const kurang = rencana.length - soal.length;
    const jmlG = soal.filter(punyaGambar).length;
    if (galat) info("err", galat + (soal.length ? " Soal yang sudah jadi tetap tersimpan; tekan \"Lanjutkan yang belum\" untuk meneruskan." : ""));
    else if (batalRef.current) info("warn", `Proses dihentikan. ${soal.length} dari ${rencana.length} soal sudah jadi.`);
    else if (kurang > 0) info("warn", `${kurang} soal belum berhasil dibuat. Tekan "Lanjutkan yang belum" untuk mencoba lagi.`);
    else info("ok", `Selesai: ${soal.length} soal tersusun merata & acak antar-TP${jmlG ? ` (${jmlG} soal bergambar otomatis)` : ""}. Periksa setiap butir sebelum digunakan.`);
  }

  async function gantiSoal(no) {
    if (sibukRef.current) return; const snap = { ...ref.current }; const lama = snap.soal.find(q => q.no === no); if (!lama) return;
    const slot = { no, bentuk: lama.bentuk, level: lama.target || "MOTS", tp: lama.tp, elemen: lama.elemen };
    sibukRef.current = true; setSibuk(true); setStatus({ teks: `Mengganti soal nomor ${no}…`, frac: null }); info("", "");
    try {
      const { hasil } = await buatBatch(snap, [slot], snap.soal);
      if (hasil.length) {
        const [finalQ] = await lengkapiGambarBatch(snap, hasil, teks => setStatus({ teks, frac: null }));
        up(p => ({ soal: p.soal.map(q => q.no === no ? finalQ : q) }));
        info("ok", `Soal nomor ${no} sudah diganti.`);
      } else info("warn", "Soal pengganti tidak berhasil dibuat. Coba lagi.");
    } catch (e) { info("err", e.message); }
    sibukRef.current = false; setSibuk(false); setStatus(null);
  }

  async function gantiGambarSoal(no) {
    if (sibukRef.current) return;
    const snap = { ...ref.current };
    const q = snap.soal.find(x => x.no === no);
    if (!q) return;
    sibukRef.current = true; setSibuk(true); info("", "");
    setStatus({ teks: `Menyiapkan ilustrasi untuk soal nomor ${no}…`, frac: null });
    try {
      let targetTipe = q.tipeGambar;
      let promptBaru = q.promptGambar;
      let ketBaru = q.gambarKeterangan;

      if (!targetTipe) {
        if (snap.modeGambar === "svg") {
          targetTipe = "svg";
        } else if (snap.modeGambar === "ai") {
          targetTipe = "ai";
        } else {
          const putus = await panggilAI(snap, `Tentukan jenis ilustrasi paling tepat untuk soal ${namaMapel(snap)} kelas ${snap.kelas} ini:
Stimulus: ${q.stimulus || "-"}
Soal: ${q.soal}
Kunci: ${kunciTeks(q)}
Pilih "svg" untuk diagram, bangun datar/ruang, pecahan, grafik, jam, garis bilangan, atau skema sains; pilih "ai" untuk ilustrasi cerita, hewan, tumbuhan, budaya, atau aktivitas sehari-hari.
Keluarkan JSON: {"tipe":"svg"|"ai","prompt_gambar":"deskripsi visual bahasa Inggris bersih tanpa teks (isi jika ai)","keterangan_gambar":"keterangan singkat bahasa Indonesia"}.`, "Anda editor asesmen visual. Keluarkan hanya JSON sah.");
          const d = bacaJSON(putus);
          targetTipe = d.tipe === "ai" ? "ai" : "svg";
          promptBaru = String(d.prompt_gambar || "").trim();
          ketBaru = String(d.keterangan_gambar || "").trim();
        }
      }

      if (targetTipe === "ai") {
        if (!promptBaru) {
          const pr = await panggilAI(snap, `Buat deskripsi visual bahasa Inggris singkat bergaya buku pelajaran Indonesia (tanpa teks/angka di gambar, latar putih bersih) untuk soal berikut:
Stimulus: ${q.stimulus || "-"}
Soal: ${q.soal}
Keluarkan JSON: {"prompt_gambar":"...","keterangan_gambar":"keterangan singkat bahasa Indonesia"}.`, "Keluarkan hanya JSON sah.");
          const d = bacaJSON(pr);
          promptBaru = String(d.prompt_gambar || "").trim();
          ketBaru = String(d.keterangan_gambar || ketBaru || "").trim();
        }
        setStatus({ teks: `Menghasilkan ilustrasi Nano Banana 2.1 soal nomor ${no}…`, frac: null });
        const dataUrl = await buatGambarAI(snap, promptBaru, { ...q, gambarKeterangan: ketBaru });
        if (dataUrl) {
          up(p => ({ soal: p.soal.map(x => x.no === no ? { ...x, tipeGambar: "ai", gambarData: dataUrl, gambarSvg: "", promptGambar: promptBaru, gambarKeterangan: ketBaru } : x) }));
          info("ok", `Ilustrasi AI soal nomor ${no} berhasil diperbarui.`);
        } else {
          setStatus({ teks: `Menyusun diagram SVG alternatif soal nomor ${no}…`, frac: null });
          const alt = await buatSvgDariSoal(snap, { ...q, promptGambar: promptBaru, gambarKeterangan: ketBaru });
          if (alt.svg) {
            up(p => ({ soal: p.soal.map(x => x.no === no ? { ...x, tipeGambar: "svg", gambarData: "", gambarSvg: alt.svg, promptGambar: promptBaru, gambarKeterangan: alt.ket || ketBaru } : x) }));
            info("ok", `Ilustrasi SVG alternatif soal nomor ${no} berhasil dibuat.`);
          } else {
            info("warn", "Gambar belum berhasil dibuat. Coba lagi atau periksa model gambar di Pengaturan.");
          }
        }
      } else {
        setStatus({ teks: `Menyusun diagram SVG soal nomor ${no}…`, frac: null });
        const resSvg = await buatSvgDariSoal(snap, { ...q, promptGambar: promptBaru, gambarKeterangan: ketBaru });
        if (resSvg.svg) {
          up(p => ({ soal: p.soal.map(x => x.no === no ? { ...x, tipeGambar: "svg", gambarData: "", gambarSvg: resSvg.svg, gambarKeterangan: resSvg.ket || ketBaru } : x) }));
          info("ok", `Diagram SVG soal nomor ${no} berhasil diperbarui.`);
        } else {
          info("warn", "Diagram SVG belum berhasil dibuat. Coba lagi.");
        }
      }
    } catch (e) { info("err", e.message); }
    sibukRef.current = false; setSibuk(false); setStatus(null);
  }

  function hapusGambarSoal(no) {
    up(p => ({
      soal: p.soal.map(x => x.no === no ? { ...x, tipeGambar: "", gambarData: "", gambarSvg: "", promptGambar: "", gambarKeterangan: "" } : x)
    }));
    info("ok", `Ilustrasi pada soal nomor ${no} dihapus.`);
  }

  async function sarankanTP() {
    if (sibukRef.current) return; const snap = ref.current;
    if (!cpTerpilih(snap).length && !snap.materi.trim()) { info("warn", "Pilih elemen CP atau isi materi terlebih dahulu."); return; }
    sibukRef.current = true; setSibuk(true); info("", "");
    try {
      const t = await panggilAI(snap, `${konteksPrompt(snap)}\n\nTUGAS: Rumuskan tujuan pembelajaran (TP) yang dapat diukur lewat tes tertulis untuk ${JENIS[snap.jenis].nama} ini, diturunkan dari CP${snap.materi.trim() ? " dan dibatasi pada materi yang disebutkan" : ""}. Tiap TP memuat kompetensi (kata kerja operasional) dan lingkup materi, satu kalimat. Jumlah: ${snap.jenis === "formatif" ? "2–4" : snap.jenis === "sumatif" ? "3–6" : "6–10"} TP.\nKeluarkan JSON: array string.`, "Anda ahli kurikulum Indonesia. Keluarkan hanya JSON yang sah.");
      let a = bacaJSON(t); if (!Array.isArray(a)) a = a.tp || a.tujuan || Object.values(a)[0];
      up({ tp: a.map(x => String(typeof x === "object" ? (x.tp || x.teks || Object.values(x)[0]) : x).trim()).filter(Boolean).join("\n") });
      info("ok", "TP disarankan dari CP. Sunting bila perlu agar sesuai ATP sekolah Anda.");
    } catch (e) { info("err", e.message); }
    sibukRef.current = false; setSibuk(false);
  }

  /* ---- sunting ---- */
  function bukaSunting(no) {
    const q = S.soal.find(x => x.no === no); if (!q) return;
    const f = {
      no, bentuk: q.bentuk, stimulus: q.stimulus, soal: q.soal, pembahasan: q.pembahasan,
      indikator: q.indikator, level: q.level, skor: q.skor,
      gambarKeterangan: q.gambarKeterangan || "", promptGambar: q.promptGambar || "",
      adaGambar: punyaGambar(q), hapusGambar: false, galat: ""
    };
    if (q.bentuk === "pg" || q.bentuk === "pgk") { f.opsi = q.opsi.join("\n"); f.kunci = kunciTeks(q); }
    else if (q.bentuk === "bs") f.pern = q.pernyataan.map(p => (p.benar ? "B|" : "S|") + p.teks).join("\n");
    else if (q.bentuk === "mj") { f.pas = q.kiri.map((k, i) => k + " | " + q.kanan[q.kunci[i]]).join("\n"); f.peng = q.kanan.filter((_, i) => !q.kunci.includes(i)).join("\n"); }
    else f.kunci = q.kunci;
    setSunting(f);
  }
  function simpanSunting() {
    const f = sunting, q = S.soal.find(x => x.no === f.no); const g = t => setSunting({ ...f, galat: t });
    const baris = v => String(v || "").split("\n").map(s => s.trim()).filter(Boolean);
    const n = {
      ...q,
      stimulus: f.stimulus.trim(), soal: f.soal.trim(), pembahasan: f.pembahasan.trim(),
      indikator: f.indikator.trim(), level: f.level, skor: Number(f.skor) || q.skor,
      gambarKeterangan: f.hapusGambar ? "" : f.gambarKeterangan.trim(),
      promptGambar: f.hapusGambar ? "" : f.promptGambar.trim(),
      ...(f.hapusGambar ? { tipeGambar: "", gambarData: "", gambarSvg: "" } : {})
    };
    if (!n.soal) return g("Pokok soal tidak boleh kosong.");
    if (q.bentuk === "pg" || q.bentuk === "pgk") {
      const o = baris(f.opsi); if (o.length < 3) return g("Minimal 3 pilihan jawaban.");
      const k = [...new Set(String(f.kunci).toUpperCase().split(/[^A-H]+/).filter(Boolean).map(h => HURUF.indexOf(h)))].sort((a, b) => a - b);
      if (!k.length || k.some(i => i < 0 || i >= o.length)) return g("Kunci harus berupa huruf pilihan yang tersedia.");
      if (q.bentuk === "pg" && k.length !== 1) return g("Pilihan ganda hanya punya satu kunci.");
      if (q.bentuk === "pgk" && (k.length < 2 || k.length >= o.length)) return g("Pilihan ganda kompleks perlu minimal dua kunci dan tidak boleh semua pilihan.");
      n.opsi = o; n.kunci = q.bentuk === "pg" ? k[0] : k;
    } else if (q.bentuk === "bs") {
      const p = baris(f.pern).map(s => { const m = s.match(/^([BS])\s*\|\s*(.+)$/i); return m ? { benar: m[1].toUpperCase() === "B", teks: m[2].trim() } : null; });
      if (p.length < 2 || p.some(x => !x)) return g("Setiap baris harus diawali B| atau S|.");
      n.pernyataan = p;
    } else if (q.bentuk === "mj") {
      const ps = baris(f.pas).map(s => s.split("|").map(x => x.trim()));
      if (ps.length < 2 || ps.some(x => x.length !== 2 || !x[0] || !x[1])) return g("Setiap baris berformat: pernyataan | jawaban.");
      const kanan = ps.map(x => x[1]).concat(baris(f.peng)); const urut = acak(kanan);
      n.kiri = ps.map(x => x[0]); n.kanan = urut.map(i => kanan[i]); n.kunci = ps.map((_, i) => urut.indexOf(i));
    } else {
      n.kunci = String(f.kunci).trim(); if (!n.kunci) return g("Kunci tidak boleh kosong.");
      if (q.bentuk === "ur" && n.skor !== q.skor && q.rubrik) { const mx = Math.max(...q.rubrik.map(r => r.skor)) || 1; n.rubrik = q.rubrik.map(r => ({ skor: Math.round(r.skor * n.skor / mx * 10) / 10, kriteria: r.kriteria })); }
    }
    up(p => ({ soal: p.soal.map(x => x.no === f.no ? n : x) })); setSunting(null); info("ok", `Soal nomor ${f.no} diperbarui.`);
  }

  /* ---- proyek ---- */
  const simpanProyek = () => unduh(`Proyek_${JENIS[S.jenis].singkat}_${namaMapel(S)}_${S.kelas}`.replace(/[^A-Za-z0-9]+/g, "_") + ".json", [JSON.stringify({ ...S, apiKey: "" }, null, 1)], "application/json");
  const bukaProyek = file => { const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); setS(p => ({ ...JSON.parse(JSON.stringify(DEF)), ...d, apiKey: p.apiKey, model: p.model, modelGambar: p.modelGambar })); info("ok", "Proyek dimuat."); } catch (e) { info("err", "Berkas proyek tidak dapat dibaca."); } }; r.readAsText(file); };
  const cetak = () => {
    const w = window.open("", "_blank"); if (!w) { info("warn", "Jendela cetak diblokir. Gunakan Ekspor Word lalu cetak dari Word."); return; }
    w.document.write(`<html><head><meta charset="utf-8"><title>${esc(DOK[S.tab][0])}</title><style>@page{margin:1.8cm;} ${CSSDOK}</style></head><body>${DOK[S.tab][1](S, false)}</body></html>`); w.document.close(); w.focus(); setTimeout(() => w.print(), 300);
  };
  const asesmenBaru = () => { setS(p => ({ ...JSON.parse(JSON.stringify(DEF)), apiKey: p.apiKey, model: p.model, modelGambar: p.modelGambar, sekolah: p.sekolah, guru: p.guru, kabupaten: p.kabupaten, provinsi: p.provinsi, tahun: p.tahun })); setKonfirm(""); info("", ""); };

  const klikKertas = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.sunting) bukaSunting(+b.dataset.sunting);
    if (b.dataset.ganti) gantiSoal(+b.dataset.ganti);
    if (b.dataset.gantiGambar) gantiGambarSoal(+b.dataset.gantiGambar);
    if (b.dataset.hapusGambar) hapusGambarSoal(+b.dataset.hapusGambar);
  };

  const lv = { LOTS: 0, MOTS: 0, HOTS: 0 };
  S.soal.forEach(q => { const n = +String(q.level)[1]; lv[n <= 2 ? "LOTS" : n === 3 ? "MOTS" : "HOTS"]++; });
  const jmlBergambar = S.soal.filter(punyaGambar).length;
  const sumLevel = (+S.level.LOTS) + (+S.level.MOTS) + (+S.level.HOTS);
  const kurang = totalSoal(S) - S.soal.length;
  const warnaPesan = {
    ok: "bg-emerald-500/15 border-emerald-400/30 text-emerald-200",
    warn: "bg-amber-500/15 border-amber-400/30 text-amber-200",
    err: "bg-rose-500/15 border-rose-400/30 text-rose-200"
  };

  const bisaKeLangkah = n => {
    if (n === 1) return true;
    if (n === 2) return ok1;
    if (n === 3) return ok1 && ok2;
    if (n === 4) return ok1 && ok2 && ok3 && S.soal.length > 0;
    return false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#060d1b] via-[#0c1a33] to-[#111827] font-sans text-slate-100 flex flex-col relative overflow-x-hidden">
      {/* CAHAYA AMBIENT ELEGAN */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* HEADER GLASSMORPHISM GELAP */}
      <nav className="bg-[#071122]/85 backdrop-blur-xl text-white py-3.5 px-5 md:px-10 shadow-2xl shadow-black/40 sticky top-0 z-40 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3.5">
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-2.5 rounded-2xl shadow-lg shadow-amber-500/30 ring-1 ring-white/25">
              <Edit3 size={22} className="text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg md:text-xl font-extrabold tracking-tight leading-none text-white">Generator Soal Asesmen</h1>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">by Edu Cakra ID</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-medium tracking-wide">
                Formatif · Sumatif · ASTS · ASAS — SD, SMP, SMA · Visual Hibrida AI
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <button onClick={() => setKonfirm("baru")} className="bg-white/6 hover:bg-white/14 border border-white/12 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-100 flex items-center gap-1.5 transition-all cursor-pointer">
              <FilePlus size={14} className="text-amber-400" /> Asesmen baru
            </button>
            <button onClick={() => fileRef.current?.click()} className="bg-white/6 hover:bg-white/14 border border-white/12 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-100 flex items-center gap-1.5 transition-all cursor-pointer">
              <FolderOpen size={14} className="text-indigo-300" /> Buka proyek
            </button>
            <button onClick={() => setAtur(true)} className="bg-white/6 hover:bg-white/14 border border-white/12 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-100 flex items-center gap-1.5 transition-all cursor-pointer">
              <Settings size={14} className="text-slate-300" /> Pengaturan
            </button>
            <input ref={fileRef} type="file" accept=".json,application/json" className="hidden" onChange={e => { if (e.target.files[0]) bukaProyek(e.target.files[0]); e.target.value = ""; }} />
          </div>
        </div>
      </nav>

      {/* KONTEN UTAMA */}
      <main className="max-w-5xl mx-auto px-4 mt-7 w-full pb-16 flex-1 relative z-10">
        {/* STEPPER MODERN DARK GLASS */}
        <div className="bg-slate-900/75 backdrop-blur-xl rounded-2xl p-2 grid grid-cols-2 md:grid-cols-4 gap-2 shadow-xl shadow-black/30 border border-white/10 mb-6">
          {LANGKAH.map(({ n, label, ikon: Ikon }) => {
            const aktif = S.step === n;
            const selesai = S.step > n;
            const klikable = bisaKeLangkah(n) && !sibuk;
            return (
              <button
                key={n}
                type="button"
                disabled={!klikable}
                onClick={() => klikable && keLangkah(n)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-left transition-all ${
                  aktif
                    ? "bg-gradient-to-r from-indigo-600/90 to-blue-600/80 text-white shadow-lg shadow-indigo-500/20 ring-1 ring-white/20"
                    : selesai
                    ? "bg-emerald-500/12 text-emerald-200 border border-emerald-500/25 hover:bg-emerald-500/20 cursor-pointer"
                    : klikable
                    ? "bg-white/5 text-slate-300 hover:bg-white/10 cursor-pointer"
                    : "text-slate-500 opacity-60 cursor-not-allowed"
                }`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                  aktif ? "bg-amber-400 text-slate-950" : selesai ? "bg-emerald-500 text-slate-950" : "bg-white/8 text-slate-400"
                }`}>
                  {selesai ? <Check size={14} /> : <Ikon size={14} />}
                </span>
                <div className="min-w-0">
                  <span className={`block text-[10px] font-bold uppercase tracking-wider ${aktif ? "text-indigo-100" : selesai ? "text-emerald-400" : "text-slate-500"}`}>
                    Langkah {n}
                  </span>
                  <span className="font-bold text-xs sm:text-sm truncate block">{label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* BANNER KONFIRMASI & PESAN */}
        {konfirm && (
          <div className="mb-5 p-4 rounded-2xl border border-amber-400/30 bg-amber-500/12 backdrop-blur-md shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-3">
            <p className="font-semibold text-amber-100 text-sm">
              {konfirm === "baru"
                ? "Mulai asesmen baru? Soal yang belum disimpan akan hilang (identitas sekolah tetap)."
                : "Semua soal yang ada akan diganti dengan yang baru. Lanjutkan?"}
            </p>
            <div className="flex gap-2 shrink-0">
              <button className={btnSek} onClick={() => setKonfirm("")}>Batal</button>
              <button className={btnUtama} onClick={() => { if (konfirm === "baru") asesmenBaru(); else { setKonfirm(""); buatSemua(false); } }}>Ya, lanjutkan</button>
            </div>
          </div>
        )}
        {pesan.teks && (
          <div className={`mb-5 px-4 py-3.5 rounded-2xl border text-sm font-medium flex gap-2.5 items-start backdrop-blur-md ${warnaPesan[pesan.jenis]}`}>
            {pesan.jenis === "ok" ? <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-400" /> : <AlertCircle size={18} className="shrink-0 mt-0.5" />}
            <span>{pesan.teks}</span>
          </div>
        )}

        {/* KARTU UTAMA DARK GLASS */}
        <div className="bg-slate-900/75 backdrop-blur-xl p-6 md:p-9 rounded-3xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] border border-white/10">
          {S.step === 1 && (<>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/25 flex items-center justify-center"><GraduationCap size={20} /></div>
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">A. Identitas Asesmen</h2>
                <p className="text-xs text-slate-400">Lengkapi data satuan pendidikan, jenjang, dan jenis asesmen.</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <label className="md:col-span-2"><span className={labelCls}>Nama sekolah</span><input className={inputCls} value={S.sekolah} onChange={e => up({ sekolah: e.target.value })} placeholder="mis. UPT SD Negeri Wonodadi 01" /></label>
              <label><span className={labelCls}>Nama guru / penyusun</span><input className={inputCls} value={S.guru} onChange={e => up({ guru: e.target.value })} placeholder="Nama lengkap & gelar" /></label>
              <label><span className={labelCls}>Tahun pelajaran</span><input className={inputCls} value={S.tahun} onChange={e => up({ tahun: e.target.value })} /></label>
              <label><span className={labelCls}>Kabupaten/Kota (profil butir soal)</span><input className={inputCls} value={S.kabupaten} onChange={e => up({ kabupaten: e.target.value })} /></label>
              <label><span className={labelCls}>Provinsi</span><input className={inputCls} value={S.provinsi} onChange={e => up({ provinsi: e.target.value })} /></label>
              <label><span className={labelCls}>Jenjang</span><select className={inputCls} value={S.jenjang} onChange={e => gantiJenjang(e.target.value)}>{Object.keys(JENJANG).map(k => <option key={k} value={k} className="bg-slate-900 text-slate-100">{JENJANG[k].nama}</option>)}</select></label>
              <label><span className={labelCls}>Kelas</span><select className={inputCls} value={S.kelas} onChange={e => gantiJenjang(S.jenjang, e.target.value)}>{JENJANG[S.jenjang].kelas.map(k => <option key={k} value={k} className="bg-slate-900 text-slate-100">Kelas {k} (Fase {FASE[k]})</option>)}</select></label>
              <label className="md:col-span-2"><span className={labelCls}>Mata pelajaran</span>
                <select className={inputCls} value={S.mapel} onChange={e => up({ mapel: e.target.value, cpSel: null })}>{mapelList.map(m => <option key={m} value={m} className="bg-slate-900 text-slate-100">{m}</option>)}<option value="__lain" className="bg-slate-900 text-slate-100">Lainnya (ketik sendiri)…</option></select></label>
              {(S.mapel === "__lain" || S.mapel === "Muatan Lokal") && <label className="md:col-span-2"><span className={labelCls}>Nama mata pelajaran</span><input className={inputCls} value={S.mapelLain} onChange={e => up({ mapelLain: e.target.value })} placeholder="mis. Bahasa Jawa" /></label>}
              <label><span className={labelCls}>Semester</span><select className={inputCls} value={S.semester} onChange={e => up({ semester: e.target.value })}>{["1 (Ganjil)", "2 (Genap)"].map(s => <option key={s} className="bg-slate-900 text-slate-100">{s}</option>)}</select></label>
              <label><span className={labelCls}>Alokasi waktu (menit)</span><input type="number" min="5" className={inputCls} value={S.waktu} onChange={e => up({ waktu: e.target.value })} /></label>
            </div>
            <h3 className="font-bold text-slate-300 mt-8 mb-3 text-xs uppercase tracking-wider">Jenis Asesmen</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.entries(JENIS).map(([k, j]) => (
                <button key={k} onClick={() => up({ jenis: k, counts: { ...j.komposisi }, waktu: j.waktu })} className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${S.jenis === k ? "bg-gradient-to-br from-amber-400/20 to-orange-500/15 border-amber-400/70 text-white shadow-lg shadow-amber-500/10" : "bg-slate-950/50 border-white/10 hover:border-indigo-400/50 hover:bg-slate-900"}`}>
                  <b className={`block text-sm ${S.jenis === k ? "text-amber-300" : "text-slate-100"}`}>{j.singkat}</b>
                  <span className={`block text-[11px] mt-1 leading-snug ${S.jenis === k ? "text-slate-200" : "text-slate-400"}`}>{j.nama}</span>
                </button>))}
            </div>
            <div className={`mt-5 px-4 py-3 rounded-xl text-xs font-medium border ${adaCP ? "bg-emerald-500/10 border-emerald-400/25 text-emerald-200" : "bg-white/5 border-white/10 text-slate-300"}`}>
              {adaCP ? `CP resmi Fase ${fase(S)} untuk mata pelajaran ini sudah tertanam (${cpSumber(S)}).` : `CP mata pelajaran ini pada Fase ${fase(S)} belum tertanam. Di langkah berikutnya Anda dapat menempelkan teks CP-nya.`}
            </div>
          </>)}

          {S.step === 2 && (<>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/25 flex items-center justify-center"><BookOpen size={20} /></div>
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">B. Capaian & Tujuan Pembelajaran</h2>
                <p className="text-xs text-slate-400">{namaMapel(S)} · Kelas {S.kelas} (Fase {fase(S)})</p>
              </div>
            </div>
            <h3 className="font-bold text-slate-200 mb-1 text-sm">Capaian Pembelajaran — {namaMapel(S)}, Fase {fase(S)}</h3>
            {adaCP ? (<>
              <p className="text-xs text-slate-400 mb-3">Sumber: {cpSumber(S)}. Centang elemen yang diukur pada asesmen ini.</p>
              <div className="space-y-2.5">{cpData(S).map((c, i) => { const sel = S.cpSel || cpData(S).map((_, j) => j); const on = sel.includes(i); return (
                <label key={i} className={`flex gap-3 items-start p-3.5 rounded-2xl border transition-all cursor-pointer text-sm ${on ? "border-indigo-400/50 bg-indigo-500/12" : "border-white/10 bg-slate-950/40 hover:bg-white/5"}`}>
                  <input type="checkbox" className="mt-1 accent-amber-400 w-4 h-4 rounded" checked={on} onChange={e => up(p => { const s = p.cpSel || cpData(p).map((_, j) => j); return { cpSel: e.target.checked ? [...new Set(s.concat(i))].sort((a, b) => a - b) : s.filter(x => x !== i) }; })} />
                  <span><b className="text-amber-300">{c.e}</b><br /><span className="text-slate-300 leading-relaxed">{c.t}</span></span>
                </label>); })}</div>
            </>) : (<>
              <p className="text-xs text-slate-400 mb-2">Tempel teks CP mata pelajaran ini untuk Fase {fase(S)} dari dokumen resmi (Keputusan Kepala BSKAP No. 046/H/KR/2025{AGAMA.includes(S.mapel) ? " yang diubah dengan Keputusan Kepala BKPDM No. 020 Tahun 2026" : ""}).</p>
              <textarea rows={6} className={inputCls} value={S.cpManual} onChange={e => up({ cpManual: e.target.value })} placeholder="Tempel Capaian Pembelajaran di sini…" />
            </>)}
            <h3 className="font-bold text-slate-200 mt-7 mb-1 text-sm">Tujuan Pembelajaran (TP) yang Diukur</h3>
            <p className="text-xs text-slate-400 mb-2">Satu TP per baris, sesuai ATP sekolah. {S.jenis === "asts" ? "Untuk ASTS, masukkan semua TP setengah semester." : S.jenis === "asas" ? "Untuk ASAS, masukkan semua TP satu semester." : S.jenis === "formatif" ? "Untuk formatif, cukup TP yang sedang dipelajari." : "Masukkan TP pada lingkup materi yang diujikan."} Soal akan dibagi <b className="text-amber-300">merata dan acak lintas bentuk soal</b> (tidak menumpuk di satu jenis soal).</p>
            <textarea rows={5} className={inputCls} value={S.tp} onChange={e => up({ tp: e.target.value })} placeholder="mis. Murid dapat membandingkan dan mengurutkan bilangan cacah sampai 10.000" />
            <button className={btnSek + " mt-3"} disabled={sibuk} onClick={sarankanTP}>{sibuk ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} className="text-amber-400" />} {sibuk ? "Menyusun TP…" : "Sarankan TP dari CP (AI)"}</button>
            <h3 className="font-bold text-slate-200 mt-7 mb-1 text-sm">Materi / Lingkup Materi</h3>
            <textarea rows={3} className={inputCls} value={S.materi} onChange={e => up({ materi: e.target.value })} placeholder="mis. Bilangan cacah sampai 10.000: nilai tempat, membandingkan, mengurutkan" />
            <h3 className="font-bold text-slate-200 mt-6 mb-1 text-sm">Catatan Khusus untuk AI <span className="font-normal text-slate-500">(opsional)</span></h3>
            <textarea rows={2} className={inputCls} value={S.catatan} onChange={e => up({ catatan: e.target.value })} placeholder="mis. gunakan konteks pasar tradisional di Jawa Timur" />
          </>)}

          {S.step === 3 && (<>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/25 flex items-center justify-center"><SlidersHorizontal size={20} /></div>
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">C. Konfigurasi Soal & Ilustrasi</h2>
                <p className="text-xs text-slate-400">Atur bentuk soal, bobot skor, sebaran kognitif, dan mode soal bergambar otomatis.</p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/50">
              <table className="w-full text-sm">
                <thead className="bg-white/5 text-slate-400 text-[11px] uppercase tracking-wider">
                  <tr><th className="py-3 px-4 text-left">Bentuk Soal</th><th className="py-3 px-4 text-left">Jumlah</th><th className="py-3 px-4 text-left">Skor / Soal</th></tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {URUTAN.map(k => (
                    <tr key={k} className="hover:bg-white/4">
                      <td className="py-2.5 px-4 font-semibold text-slate-200">{BENTUK[k].nama}</td>
                      <td className="py-2 px-4"><input type="number" min="0" max="60" className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-bold text-white focus:border-amber-400 outline-none" value={S.counts[k]} onChange={e => up(p => ({ counts: { ...p.counts, [k]: Math.max(0, Math.min(60, parseInt(e.target.value) || 0)) } }))} /></td>
                      <td className="py-2 px-4"><input type="number" min="1" max="50" className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-bold text-white focus:border-amber-400 outline-none" value={S.skor[k]} onChange={e => up(p => ({ skor: { ...p.skor, [k]: Math.max(1, Number(e.target.value) || 1) } }))} /></td>
                    </tr>))}
                  <tr className="bg-indigo-600/25 text-white font-bold border-t border-indigo-400/30">
                    <td className="py-3 px-4">Total Rencana</td>
                    <td className="py-3 px-4 text-amber-300">{totalSoal(S)} soal</td>
                    <td className="py-3 px-4 text-amber-300">Skor maks {skorRencana(S)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button className={btnSek + " mt-3"} onClick={() => up(p => ({ counts: { ...JENIS[p.jenis].komposisi } }))}>Pakai komposisi anjuran {JENIS[S.jenis].singkat}</button>

            <div className="grid md:grid-cols-2 gap-6 mt-7">
              <div>
                <h3 className="font-bold text-slate-200 mb-2.5 text-sm">Jumlah Pilihan Jawaban (PG)</h3>
                <div className="grid grid-cols-3 gap-2.5">{[3, 4, 5].map(n => (
                  <button key={n} onClick={() => up({ opsi: n })} className={`py-2.5 rounded-xl border font-bold text-sm transition-all cursor-pointer ${+S.opsi === n ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md shadow-amber-500/20" : "bg-slate-950/60 border-white/10 text-slate-300 hover:border-white/25"}`}>A – {HURUF[n - 1]}</button>))}</div>
              </div>
              <div>
                <h3 className="font-bold text-slate-200 mb-2.5 text-sm">Stimulus Kontekstual</h3>
                <label className="flex items-start gap-3 p-3 rounded-xl border border-white/10 bg-slate-950/50 cursor-pointer hover:bg-white/5">
                  <input type="checkbox" className="mt-0.5 accent-amber-400 w-4 h-4" checked={S.stimulus} onChange={e => up({ stimulus: e.target.checked })} />
                  <span className="text-xs font-medium text-slate-300 leading-relaxed">Gunakan stimulus (teks, data, atau kasus) pada soal penerapan (MOTS) dan penalaran (HOTS).</span>
                </label>
              </div>
            </div>

            <h3 className="font-bold text-slate-200 mt-7 mb-2.5 text-sm">Sebaran Level Kognitif (%)</h3>
            <div className="grid md:grid-cols-3 gap-4">{Object.entries(LEVELS).map(([k, l]) => (
              <label key={k} className="bg-slate-950/50 border border-white/10 rounded-2xl p-3.5">
                <span className={labelCls}>{l.label}</span>
                <span className="text-[11px] text-slate-500 block mb-1">{l.ket}</span>
                <input type="number" min="0" max="100" className={inputCls} value={S.level[k]} onChange={e => up(p => ({ level: { ...p.level, [k]: Math.max(0, Number(e.target.value) || 0) } }))} />
              </label>))}</div>
            <p className="text-xs text-slate-400 mt-2">{sumLevel === 100 ? "Jumlah sebaran pas 100%." : `Jumlah saat ini ${sumLevel}%; aplikasi akan menyesuaikannya secara proporsional.`}</p>

            {/* PENGATURAN SOAL BERGAMBAR HIBRIDA */}
            <div className="mt-7 p-5 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-amber-950/30 border border-indigo-400/25">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center shadow-md shadow-amber-500/20"><ImageIcon size={19} /></div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Soal Bergambar Otomatis (Mode Hibrida)</h3>
                    <p className="text-xs text-slate-400">AI membuat diagram SVG presisi &amp; ilustrasi Nano Banana 2.1 yang selaras dengan isi soal.</p>
                  </div>
                </div>
                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none shrink-0 bg-slate-950/70 px-3.5 py-2 rounded-xl border border-white/15">
                  <input type="checkbox" className="accent-amber-400 w-4 h-4" checked={S.gambar} onChange={e => up({ gambar: e.target.checked })} />
                  <span className="text-xs font-bold text-slate-100">{S.gambar ? "Aktif" : "Nonaktif"}</span>
                </label>
              </div>
              {S.gambar && (
                <div className="grid md:grid-cols-3 gap-3 mt-4">
                  {[
                    { k: "hibrida", ikon: Layers },
                    { k: "svg", ikon: Shapes },
                    { k: "ai", ikon: Wand2 }
                  ].map(({ k, ikon: Ikon }) => {
                    const aktif = S.modeGambar === k;
                    return (
                      <button key={k} type="button" onClick={() => up({ modeGambar: k })} className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${aktif ? "bg-indigo-600/30 border-amber-400/70 text-white shadow-md" : "bg-slate-950/60 border-white/10 hover:border-white/25"}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <Ikon size={15} className={aktif ? "text-amber-400" : "text-indigo-400"} />
                          <span className="font-bold text-xs">{MODE_GAMBAR[k].nama}</span>
                        </div>
                        <p className={`text-[11px] leading-snug ${aktif ? "text-slate-200" : "text-slate-400"}`}>{MODE_GAMBAR[k].ket}</p>
                      </button>
                    );
                  })}
                </div>
              )}
              {S.gambar && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <span className={labelCls + " mb-2"}>Gaya Cetak Ilustrasi (Nano Banana 2.1 &amp; SVG)</span>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {Object.entries(GAYA_GAMBAR).map(([k, g]) => {
                      const aktif = (S.gayaGambar || "fotokopi") === k;
                      return (
                        <button key={k} type="button" onClick={() => up({ gayaGambar: k })} className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${aktif ? "bg-indigo-600/30 border-amber-400/70 text-white shadow-sm" : "bg-slate-950/60 border-white/10 hover:border-white/25"}`}>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-bold text-xs flex items-center gap-1.5">
                              {k === "fotokopi" ? <Printer size={14} className={aktif ? "text-amber-400" : "text-slate-400"} /> : <Sparkles size={14} className={aktif ? "text-amber-400" : "text-indigo-400"} />}
                              {g.nama}
                            </span>
                            {k === "fotokopi" && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${aktif ? "bg-amber-400 text-slate-950" : "bg-emerald-500/20 text-emerald-300"}`}>Rekomendasi</span>}
                          </div>
                          <p className={`text-[11px] leading-snug ${aktif ? "text-slate-200" : "text-slate-400"}`}>{g.ket}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </>)}

          {S.step === 4 && (<div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/25 flex items-center justify-center"><FileCheck2 size={20} /></div>
                <div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">D. Hasil Paket Asesmen</h2>
                  <p className="text-xs text-slate-400">{namaMapel(S)} · Kelas {S.kelas} · {JENIS[S.jenis].singkat}</p>
                </div>
              </div>
            </div>

            {status && (
              <div className="flex flex-wrap items-center gap-3 bg-indigo-500/15 border border-indigo-400/30 rounded-2xl p-4 mb-5 text-sm font-semibold text-indigo-100">
                <Loader2 size={18} className="animate-spin text-amber-400 shrink-0" />
                <span>{status.teks}</span>
                <div className="flex-1 min-w-[120px] h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r from-amber-400 to-indigo-400 transition-all ${status.frac == null ? "animate-pulse w-full" : ""}`} style={status.frac == null ? {} : { width: Math.max(4, Math.round(status.frac * 100)) + "%" }} />
                </div>
                <button className={btnSek} onClick={() => { batalRef.current = true; setStatus(s => s && { ...s, teks: "Menghentikan setelah kelompok soal ini selesai…" }); }}>Hentikan</button>
              </div>)}

            {S.soal.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5 text-xs">
                {[
                  ["Soal", `${S.soal.length}/${totalSoal(S)}`],
                  ["Skor Maks", skorMaks(S)],
                  ["Bergambar", jmlBergambar],
                  ["LOTS", lv.LOTS],
                  ["MOTS", lv.MOTS],
                  ["HOTS", lv.HOTS]
                ].map(([a, b]) => (
                  <span key={a} className="bg-slate-950/70 border border-white/10 rounded-xl px-3 py-1.5 font-medium text-slate-400">
                    {a} <b className="text-amber-300 ml-1">{b}</b>
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-5">
              {S.soal.length > 0 && <>
                <button className={btnUtama} onClick={() => eksporWord(S)}><Download size={15} /> Ekspor Word (semua)</button>
                <button className={btnSek} onClick={() => eksporWord(S, S.tab)}><FileText size={15} /> Ekspor tab ini</button>
                <button className={btnSek} onClick={cetak}><Printer size={15} /> Cetak tab ini</button>
                <button className={btnSek} onClick={simpanProyek}><Save size={15} /> Simpan proyek</button>
              </>}
              {S.soal.length > 0 && kurang > 0 && <button className={btnUtama} disabled={sibuk} onClick={() => buatSemua(true)}><Sparkles size={15} /> Lanjutkan yang belum ({kurang})</button>}
              <button className={S.soal.length ? btnSek : btnUtama} disabled={sibuk} onClick={() => S.soal.length ? setKonfirm("ulang") : buatSemua(false)}><RefreshCw size={15} /> {S.soal.length ? "Buat ulang semua" : "Buat soal"}</button>
            </div>

            {S.soal.length > 0 ? (<>
              <div className="flex bg-slate-950/70 p-1.5 rounded-2xl overflow-x-auto mb-4 border border-white/10 gap-1">
                {Object.entries(DOK).map(([k, v]) => (
                  <button key={k} onClick={() => up({ tab: k })} className={`px-4 py-2 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer ${S.tab === k ? "bg-amber-400 text-slate-950 shadow-sm" : "text-slate-400 hover:text-white"}`}>
                    {v[0]}
                  </button>
                ))}
              </div>
              {/* AREA PRATINJAU KERTAS A4 PUTIH BERSIH DI ATAS MEJA KERJA GELAP */}
              <div className="p-3 md:p-8 bg-slate-950/80 rounded-2xl overflow-auto max-h-[820px] border border-white/10">
                <div className={`bg-white p-5 md:p-10 shadow-2xl shadow-black/60 rounded-sm exam-paper ${S.tab === "kisi" || S.tab === "kartu" ? "kecil" : ""}`} onClick={klikKertas}
                  dangerouslySetInnerHTML={{ __html: S.tab === "soal" ? docSoal(S, true, false) : DOK[S.tab][1](S, false) }} />
              </div>
            </>) : !sibuk && <p className="text-sm text-slate-400 py-8 text-center">Belum ada soal. Tekan &quot;Buat soal&quot; untuk memulai.</p>}
          </div>)}

          {/* NAVIGASI BAWAH */}
          <div className="mt-8 pt-5 border-t border-white/10 flex justify-between gap-3 flex-wrap">
            {S.step > 1 ? <button className={btnSek} onClick={() => keLangkah(S.step - 1)}><ChevronLeft size={16} /> {S.step === 4 ? "Kembali ke konfigurasi" : "Kembali"}</button> : <span />}
            {S.step === 1 && <button className={btnNavy} disabled={!ok1} onClick={() => keLangkah(2)}>Lanjut: CP &amp; TP <ChevronRight size={17} /></button>}
            {S.step === 2 && <button className={btnNavy} disabled={!ok2} onClick={() => keLangkah(3)}>Lanjut: Konfigurasi <ChevronRight size={17} /></button>}
            {S.step === 3 && <button className={btnUtama} disabled={!ok3 || sibuk} onClick={() => buatSemua(false)}><Sparkles size={18} /> BUAT {totalSoal(S)} SOAL{S.gambar ? " + VISUAL" : ""}</button>}
          </div>
        </div>
      </main>

      {/* MODAL PENGATURAN */}
      {atur && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setAtur(false)}>
          <div className="bg-[#0e192d] rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-white/15 text-slate-100" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-lg font-extrabold text-white">Pengaturan API &amp; Model</h3>
              <button onClick={() => setAtur(false)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">Di Canvas Gemini, kolom kunci API <b className="text-amber-300">dikosongkan saja</b> karena akses disediakan otomatis. Isi kunci hanya bila aplikasi dijalankan di luar Canvas.</p>
            <label><span className={labelCls}>Kunci API Gemini (opsional)</span><input type="password" className={inputCls} value={S.apiKey} onChange={e => up({ apiKey: e.target.value })} placeholder="Kosongkan bila di Canvas Gemini" /></label>
            <label className="block mt-4"><span className={labelCls}>Model Teks &amp; Diagram SVG</span><input className={inputCls} value={S.model} onChange={e => up({ model: e.target.value })} /></label>
            <label className="block mt-4"><span className={labelCls}>Model Ilustrasi AI (Nano Banana 2.1)</span><input className={inputCls} value={S.modelGambar} onChange={e => up({ modelGambar: e.target.value })} placeholder="gemini-nano-banana-2.1" /></label>
            <button className="text-xs text-amber-400 hover:text-amber-300 font-bold mt-3 cursor-pointer" onClick={() => up({ model: MODEL_BAWAAN, modelGambar: MODEL_GAMBAR_BAWAAN })}>
              Kembalikan ke model bawaan ({MODEL_BAWAAN} &amp; {MODEL_GAMBAR_BAWAAN})
            </button>
            <div className="flex justify-end mt-6"><button className={btnNavy} onClick={() => setAtur(false)}>Selesai</button></div>
          </div>
        </div>)}

      {/* MODAL SUNTING SOAL */}
      {sunting && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0e192d] rounded-3xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-white/15 text-slate-100">
            <div className="flex justify-between items-center mb-3 pb-3 border-b border-white/10">
              <h3 className="text-lg font-extrabold text-white">Sunting Soal Nomor {sunting.no} — {BENTUK[sunting.bentuk].nama}</h3>
              <button onClick={() => setSunting(null)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>
            {[["stimulus", "Stimulus", 3], ["soal", "Pokok soal", 3]].map(([k, l, r]) => <label key={k} className="block mt-3"><span className={labelCls}>{l}</span><textarea rows={r} className={inputCls} value={sunting[k]} onChange={e => setSunting({ ...sunting, [k]: e.target.value })} /></label>)}
            {sunting.adaGambar && (
              <div className="mt-3 p-3.5 rounded-2xl bg-slate-950/60 border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5"><ImageIcon size={14} className="text-amber-400" /> Pengaturan Ilustrasi Soal</span>
                  <label className="text-xs font-semibold text-rose-400 flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" className="accent-rose-500" checked={sunting.hapusGambar} onChange={e => setSunting({ ...sunting, hapusGambar: e.target.checked })} />
                    <Trash2 size={13} /> Hapus gambar
                  </label>
                </div>
                {!sunting.hapusGambar && (
                  <label className="block"><span className={labelCls}>Keterangan / Caption Gambar</span><input className={inputCls} value={sunting.gambarKeterangan} onChange={e => setSunting({ ...sunting, gambarKeterangan: e.target.value })} placeholder="mis. Gambar 1: Bangun gabungan persegi dan segitiga" /></label>
                )}
              </div>
            )}
            {(sunting.bentuk === "pg" || sunting.bentuk === "pgk") && <>
              <label className="block mt-3"><span className={labelCls}>Pilihan jawaban (satu per baris, tanpa huruf)</span><textarea rows={5} className={inputCls} value={sunting.opsi} onChange={e => setSunting({ ...sunting, opsi: e.target.value })} /></label>
              <label className="block mt-3"><span className={labelCls}>Kunci (huruf{sunting.bentuk === "pgk" ? ", pisahkan koma" : ""})</span><input className={inputCls} value={sunting.kunci} onChange={e => setSunting({ ...sunting, kunci: e.target.value })} /></label></>}
            {sunting.bentuk === "bs" && <label className="block mt-3"><span className={labelCls}>Pernyataan (satu per baris, awali B| atau S|)</span><textarea rows={5} className={inputCls} value={sunting.pern} onChange={e => setSunting({ ...sunting, pern: e.target.value })} /></label>}
            {sunting.bentuk === "mj" && <>
              <label className="block mt-3"><span className={labelCls}>Pasangan (satu per baris: pernyataan | jawaban)</span><textarea rows={5} className={inputCls} value={sunting.pas} onChange={e => setSunting({ ...sunting, pas: e.target.value })} /></label>
              <label className="block mt-3"><span className={labelCls}>Jawaban pengecoh (opsional, satu per baris)</span><textarea rows={2} className={inputCls} value={sunting.peng} onChange={e => setSunting({ ...sunting, peng: e.target.value })} /></label></>}
            {(sunting.bentuk === "is" || sunting.bentuk === "ur") && <label className="block mt-3"><span className={labelCls}>Kunci / jawaban ideal</span><textarea rows={3} className={inputCls} value={sunting.kunci} onChange={e => setSunting({ ...sunting, kunci: e.target.value })} /></label>}
            {[["pembahasan", "Pembahasan", 3], ["indikator", "Indikator soal", 2]].map(([k, l, r]) => <label key={k} className="block mt-3"><span className={labelCls}>{l}</span><textarea rows={r} className={inputCls} value={sunting[k]} onChange={e => setSunting({ ...sunting, [k]: e.target.value })} /></label>)}
            <div className="grid grid-cols-2 gap-4 mt-3">
              <label><span className={labelCls}>Level kognitif</span><select className={inputCls} value={sunting.level} onChange={e => setSunting({ ...sunting, level: e.target.value })}>{["C1", "C2", "C3", "C4", "C5", "C6"].map(l => <option key={l} className="bg-slate-900 text-slate-100">{l}</option>)}</select></label>
              <label><span className={labelCls}>Skor</span><input type="number" min="1" className={inputCls} value={sunting.skor} onChange={e => setSunting({ ...sunting, skor: e.target.value })} /></label>
            </div>
            {sunting.galat && <p className="text-rose-400 text-sm font-semibold mt-3">{sunting.galat}</p>}
            <div className="flex justify-end gap-2 mt-6"><button className={btnSek} onClick={() => setSunting(null)}>Batal</button><button className={btnNavy} onClick={simpanSunting}><Check size={16} /> Simpan</button></div>
          </div>
        </div>)}

      {/* FOOTER EDU CAKRA ID */}
      <footer className="mt-auto py-8 border-t border-white/10 bg-[#060c18]/80 backdrop-blur-md px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <p className="text-amber-300/90 text-xs font-extrabold uppercase tracking-widest">© 2026 Edu Cakra ID · Generator Soal Asesmen</p>
          <p className="text-slate-500 text-[11px] mt-2 leading-relaxed">
            CP mengacu Keputusan Kepala BSKAP No. 046/H/KR/2025 dan Keputusan Kepala BKPDM No. 020 Tahun 2026. Soal &amp; ilustrasi buatan AI wajib ditelaah guru sebelum digunakan.
          </p>
        </div>
      </footer>

      <style>{`
        .exam-paper { font-family: 'Times New Roman', serif; line-height: 1.35; color: #0f172a; font-size: 11pt; }
        .exam-paper.kecil { font-size: 10pt; }
        .exam-paper table { width: 100%; border-collapse: collapse; }
        .exam-paper th, .exam-paper td { border: 1px solid #1e293b; padding: 4pt 5pt; vertical-align: top; }
        .exam-paper th { background: #f1f5f9; text-align: center; }
        .exam-paper table.tanpa, .exam-paper table.tanpa td { border: 0 none !important; }
        .exam-paper p { margin: 0 0 3pt; }
        .exam-paper .butir { margin-bottom: 10pt; }
        .exam-paper .ilustrasi-svg svg { max-width: 100%; height: auto; display: block; margin: 0 auto; }
        .exam-paper .alat { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 4pt 0 8pt 22pt; }
        .exam-paper .alat .badge-g { font: 700 11px system-ui, sans-serif; background: #eef2ff; color: #3730a3; border: 1px solid #c7d2fe; border-radius: 999px; padding: 2px 9px; }
        .exam-paper .alat button { font: 600 12px system-ui, sans-serif; border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; border-radius: 8px; padding: 3px 10px; cursor: pointer; transition: all 0.15s; }
        .exam-paper .alat button:hover { background: #e2e8f0; border-color: #94a3b8; }
        .exam-paper .alat button.btn-hapus { color: #be123c; border-color: #fecdd3; background: #fff1f2; }
        .exam-paper .alat button.btn-hapus:hover { background: #ffe4e6; }
      `}</style>
    </div>
  );
}
