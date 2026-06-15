// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [
{
  id: 102,
  soal: "Notasi yang digunakan dalam model ER untuk menunjukkan entitas adalah ....",
  opsi_a: "Persegi panjang",
  opsi_b: "Lingkaran",
  opsi_c: "Oval",
  opsi_d: "Panah",
  jawaban: "A",
  rationale: "Dalam Entity Relationship Diagram (ERD), entitas digambarkan dengan simbol persegi panjang (rectangle). Oval digunakan untuk atribut, sedangkan belah ketupat digunakan untuk relasi."
},
{
  id: 103,
  soal: "Perhatikan pernyataan-pernyataan berikut ini.<br><br>1. Tidak memiliki ketergantungan dengan himpunan entitas lainnya atau dapat berdiri sendiri.<br>2. Entitas yang kemunculannya tergantung pada eksistensinya dalam sebuah relasi terhadap entitas lain.<br>3. Kemunculan entitas di dalamnya tidak tergantung pada keberadaan entitas di himpunan entitas yang lain.<br>4. Bukan merupakan bagian sub dari himpunan entitas yang lain.<br><br>Berdasarkan pernyataan di atas, yang dimaksud dengan himpunan entitas yang kuat atau bebas adalah ....",
  opsi_a: "1, 2 dan 3",
  opsi_b: "1, 2 dan 4",
  opsi_c: "1, 3 dan 4",
  opsi_d: "2, 3 dan 4",
  jawaban: "C",
  rationale: "Strong Entity Set adalah entitas yang dapat berdiri sendiri, tidak bergantung pada entitas lain, dan bukan bagian dari entitas lain. Pernyataan nomor 2 merupakan ciri Weak Entity Set sehingga tidak termasuk."
},
{
  id: 104,
  soal: "Kardinalitas Relasi menunjukkan jumlah maksimum entitas yang dapat berelasi dengan entitas pada himpunan entitas yang lain. Kardinalitas relasi merujuk pada symbol adalah ....",
  gambar: "5.png",
  opsi_a: "Selalu hanya satu",
  opsi_b: "Satu atau banyak",
  opsi_c: "Nol atau satu",
  opsi_d: "Nol, satu atau banyak",
  jawaban: "C",
  rationale: "Simbol o| pada kardinalitas ERD menunjukkan hubungan 'nol atau satu' (0..1), artinya suatu entitas boleh tidak memiliki pasangan atau memiliki tepat satu pasangan."
},
{
  id: 105,
  soal: "Perhatikan pernyataan-pernyataan berikut ini.<br><br>1. Atribut Turunan<br>2. Atribut yang Berlebihan<br>3. Tabel Transaksi<br>4. Tabel Rekapitulasi<br><br>Berdasarkan pernyataan di atas, yang termasuk dalam bentuk denormalisasi adalah ....",
  opsi_a: "1, 2 dan 3",
  opsi_b: "1, 2 dan 4",
  opsi_c: "1, 3 dan 4",
  opsi_d: "2, 3 dan 4",
  jawaban: "B",
  rationale: "Bentuk denormalisasi yang umum adalah atribut turunan, atribut berlebihan, dan tabel rekapitulasi untuk meningkatkan performa akses data. Tabel transaksi bukan bentuk denormalisasi."
},
{
  id: 106,
  soal: "Perhatikan pernyataan-pernyataan berikut ini.<br><br>1. Data didistribusikan di semua node.<br>2. DBMS yang berbeda dapat digunakan di setiap node.<br>3. DBMS yang sama digunakan di setiap node.<br>4. Ada skema global, yang memungkinkan pengguna lokal mengakses data jarak jauh.<br><br>Berdasarkan pernyataan di atas, yang merupakan ciri-ciri dari basis data terdistribusi Heterogeneous adalah ....",
  opsi_a: "1, 2 dan 3 benar",
  opsi_b: "1, 2 dan 4 benar",
  opsi_c: "1, 3 dan 4 benar",
  opsi_d: "2, 3 dan 4 benar",
  jawaban: "B",
  rationale: "Basis data terdistribusi Heterogeneous memungkinkan penggunaan DBMS yang berbeda pada setiap node, data tersebar pada berbagai node, dan menyediakan skema global untuk mengakses data jarak jauh. Pernyataan nomor 3 merupakan ciri Homogeneous, bukan Heterogeneous."
},
{
  id: 107,
  soal: "Menurut Connolly Begg, Concurrency Control adalah aturan yang mengatur operasi pada sebuah transaksi agar ....",
  opsi_a: "Sebuah transaksi tidak mengganggu transaksi lain",
  opsi_b: "Meminimalikan kerangkapan data dalam sebuah basis data",
  opsi_c: "Menjaga struktur record pada sebuah basis data",
  opsi_d: "Mempermudah pemeliharaan basis data",
  jawaban: "A",
  rationale: "Concurrency Control bertujuan mengatur transaksi yang berjalan bersamaan agar tidak saling mengganggu dan tetap menjaga konsistensi data."
},
{
  id: 108,
  soal: "Pada basis data relational, redudansi tidak bisa dihilangkan sama sekali karena diperlukannya atribut-atribut yang berfungsi sebagai ....",
  opsi_a: "Candidate Key",
  opsi_b: "Index",
  opsi_c: "Primary Key",
  opsi_d: "Composite Key",
  jawaban: "C",
  rationale: "Dalam basis data relasional, sejumlah redundansi tetap diperlukan untuk mempertahankan hubungan antar tabel melalui penggunaan Primary Key dan Foreign Key. Primary Key menjadi identitas unik setiap record."
},
{
  id: 109,
  soal: "Tipe data pada MySQL/MariaDB yang digunakan untuk menyimpan data tanggal adalah ....",
  opsi_a: "TIMEDATE",
  opsi_b: "YEAR",
  opsi_c: "DATETIME",
  opsi_d: "DATE",
  jawaban: "D",
  rationale: "Tipe data DATE digunakan untuk menyimpan nilai tanggal dengan format YYYY-MM-DD tanpa informasi waktu."
},
{
  id: 110,
  soal: "Urutan tahapan normalisasi yang tepat dimulai dari 2NF adalah ....",
  opsi_a: "2NF, 3NF, 4NF",
  opsi_b: "2NF, 3NF, BCNF",
  opsi_c: "2NF, 4NF, BCNF",
  opsi_d: "2NF, BCNF, 4NF",
  jawaban: "B",
  rationale: "Urutan normalisasi yang benar setelah 2NF adalah 3NF, kemudian BCNF. BCNF merupakan penyempurnaan dari 3NF."
},
{
  id: 111,
  soal: "Yang termasuk kriteria relasi bentuk UNF adalah ....",
  opsi_a: "Relasi memuat set atribut berulang",
  opsi_b: "Relasi mempunyai bentuk flat file",
  opsi_c: "Relasi memuat set atribut tidak berulang",
  opsi_d: "Relasi membuat atribut atomic value",
  jawaban: "A",
  rationale: "UNF (Unnormalized Form) masih mengandung repeating group atau atribut yang berulang. Penghapusan atribut berulang baru dilakukan pada proses menuju 1NF."
},
{
  id: 112,
  soal: "Terdapat properti-properti yang menjamin bahwa transaksi dalam basis data berjalan dengan baik, yaitu ACID. Yang TIDAK termasuk dalam properti ACID tersebut adalah ....",
  opsi_a: "Isolation",
  opsi_b: "Atomicity",
  opsi_c: "Integrity",
  opsi_d: "Durability",
  jawaban: "C",
  rationale: "ACID terdiri dari Atomicity, Consistency, Isolation, dan Durability. Integrity bukan bagian dari properti ACID."
},
{
  id: 113,
  soal: "Perhatikan pernyataan-pernyataan berikut ini.<br><br>1. Berjalan hanya pada Sistem Operasi Windows<br>2. Pengendalian terpusat<br>3. Berbayar<br>4. Kurang cocok untuk skala besar<br><br>Berdasarkan pernyataan di atas, yang termasuk kekurangan dari Microsoft SQL Server adalah ....",
  opsi_a: "1, 2 dan 3",
  opsi_b: "1, 2 dan 4",
  opsi_c: "1, 3 dan 4",
  opsi_d: "2, 3 dan 4",
  jawaban: "C",
  rationale: "Kekurangan Microsoft SQL Server yang sering disebut dalam materi perkuliahan adalah berjalan terutama pada platform Windows, berbayar, dan dianggap kurang fleksibel untuk skala sangat besar dibanding beberapa DBMS enterprise lainnya. Pengendalian terpusat justru merupakan kelebihannya."
},
{
  id: 114,
  soal: "Perhatikan pernyataan-pernyataan berikut ini.<br><br>1. DDL<br>2. DML<br>3. DCL<br>4. DPL<br><br>Berdasarkan pernyataan di atas, yang termasuk pembagian dari Structured Query Language adalah ....",
  opsi_a: "1, 2 dan 3",
  opsi_b: "1, 2 dan 4",
  opsi_c: "1, 3 dan 4",
  opsi_d: "2, 3 dan 4",
  jawaban: "A",
  rationale: "Pembagian utama SQL terdiri dari DDL (Data Definition Language), DML (Data Manipulation Language), dan DCL (Data Control Language). DPL bukan bagian dari SQL."
},
{
  id: 115,
  soal: "Perhatikan pernyataan-pernyataan berikut ini.<br><br>1. Maksimalisasi kerangkapan data guna meningkatkan kinerja sistem.<br>2. Memiliki struktur record yang konsisten secara logis.<br>3. Memiliki struktur record yang mudah untuk dimengerti.<br>4. Memiliki struktur record yang sederhana dalam pemeliharaan.<br><br>Berdasarkan pernyataan di atas, yang termasuk ciri dari relasi yang optimal adalah ....",
  opsi_a: "1, 2 dan 3",
  opsi_b: "1, 2 dan 4",
  opsi_c: "1, 3 dan 4",
  opsi_d: "2, 3 dan 4",
  jawaban: "D",
  rationale: "Relasi yang optimal memiliki struktur yang konsisten secara logis, mudah dipahami, dan mudah dipelihara. Maksimalisasi kerangkapan data bukan ciri relasi yang optimal karena justru meningkatkan redundansi data."
},
{
  id: 116,
  soal: "Untuk menambahkan entitas, pada yEd Graph Editor dengan cara melakukan ... icon Entity dari Palette ke halaman editor.",
  opsi_a: "Copy and paste",
  opsi_b: "Double click",
  opsi_c: "Drag and drop",
  opsi_d: "Klik kanan pada mouse dan klik Apply",
  jawaban: "C",
  rationale: "Pada yEd Graph Editor, objek Entity dari Palette ditambahkan ke area kerja dengan cara drag and drop ke Editor Window."
},
{
  id: 117,
  soal: "Bahasa khusus yang berisi fitur-fitur yang menentukan aksi yang dapat dilakukan dikenal dengan nama ....",
  opsi_a: "Structured Query Language",
  opsi_b: "Data Control Language",
  opsi_c: "Data Definition Language",
  opsi_d: "Data Manipulation Language",
  jawaban: "D",
  rationale: "Data Manipulation Language (DML) berisi perintah-perintah untuk melakukan aksi terhadap data seperti INSERT, UPDATE, DELETE, dan SELECT."
},
{
  id: 118,
  soal: "Perintah DML untuk melakukan perubahan data pada tblpembeli dengan Nama_pembeli menjadi 'Mauliani' untuk pembeli dengan Kode_pembeli 12 adalah ....",
  opsi_a: "UPDATE tblpembeli SET Nama_pembeli=Mauliani WHERE Kode_pembeli=12;",
  opsi_b: "UPDATE tblpembeli SET Nama_pembeli=Mauliani WHICH Kode_pembeli=12;",
  opsi_c: "UPDATE tblpembeli SET Nama_pembeli=\"Mauliani\" WHERE Kode_pembeli=12;",
  opsi_d: "UPDATE tblpembeli SET Nama_pembeli=\"Mauliani\" WHICH Kode_pembeli=12;",
  jawaban: "C",
  rationale: "Sintaks UPDATE yang benar menggunakan SET dan WHERE. Nilai string harus diapit tanda petik."
},
{
  id: 119,
  soal: "Perhatikan pernyataan-pernyataan berikut ini.<br><br>1. CREATE BACKUP<br>2. CREATE DATABASE<br>3. CREATE TABLE<br>4. CREATE INDEX<br><br>Berdasarkan pernyataan di atas, yang termasuk dalam perintah DDL adalah ....",
  opsi_a: "1, 2 dan 3",
  opsi_b: "1, 2 dan 4",
  opsi_c: "1, 3 dan 4",
  opsi_d: "2, 3 dan 4",
  jawaban: "D",
  rationale: "CREATE DATABASE, CREATE TABLE, dan CREATE INDEX termasuk perintah DDL. CREATE BACKUP bukan perintah DDL standar."
},
{
  id: 120,
  soal: "Tipe data pada MySQL/MariaDB yang digunakan untuk menyimpan data bilangan bulat mulai dari –2.147.483.648 s.d +2.147.483.647 adalah ....",
  opsi_a: "SMALLINT",
  opsi_b: "DOUBLE",
  opsi_c: "MEDIUMINT",
  opsi_d: "INT",
  jawaban: "D",
  rationale: "INT (INTEGER) memiliki rentang nilai -2.147.483.648 sampai +2.147.483.647 untuk tipe signed 32-bit."
},
{
  id: 121,
  soal: "Tipe data pada MySQL/MariaDB yang digunakan untuk menyimpan data string dengan ukuran tetap adalah ....",
  opsi_a: "TEXT",
  opsi_b: "VARCHAR",
  opsi_c: "CHAR",
  opsi_d: "BLOB",
  jawaban: "C",
  rationale: "CHAR digunakan untuk menyimpan string dengan panjang tetap (fixed length), sedangkan VARCHAR digunakan untuk panjang yang berubah-ubah."
},
{
  id: 122,
  soal: "Perintah DDL yang digunakan untuk menghapus kolom Kelamin pada tabel tblpembeli adalah ....",
  opsi_a: "ALTER TABLE tblpembeli DELETE Kelamin CHAR(1);",
  opsi_b: "ALTER TABLE tblpembeli DROP Kelamin;",
  opsi_c: "ALTER TABLE tblpembeli DROP Kelamin CHAR(1);",
  opsi_d: "ALTER TABLE tblpembeli DELETE Kelamin;",
  jawaban: "B",
  rationale: "Untuk menghapus kolom pada tabel digunakan perintah ALTER TABLE ... DROP COLUMN. Pada pilihan yang tersedia, bentuk yang paling benar adalah ALTER TABLE tblpembeli DROP Kelamin."
},
{
  id: 123,
  soal: "Yang TIDAK termasuk contoh masalah yang berhubungan dengan pemilihan desain sistem basis data adalah ....",
  opsi_a: "Sistem backup",
  opsi_b: "Waktu tanggapan",
  opsi_c: "Perincian tampilan",
  opsi_d: "Mutu data",
  jawaban: "A",
  rationale: "Masalah yang berkaitan dengan desain sistem basis data meliputi waktu tanggapan, perincian tampilan, dan mutu data. Sistem backup lebih berkaitan dengan administrasi dan pemeliharaan basis data, bukan pemilihan desain."
},
{
  id: 124,
  soal: "Lapisan yang menjelaskan bagaimana data sesungguhnya disimpan dan dimana struktur data dijabarkan secara terperinci disebut dengan ....",
  opsi_a: "Level Fisik",
  opsi_b: "Level Logik",
  opsi_c: "Level Pandangan",
  opsi_d: "Level Sistem",
  jawaban: "A",
  rationale: "Level Fisik (Physical Level) menjelaskan bagaimana data disimpan secara fisik di media penyimpanan serta struktur data secara rinci."
},
{
  id: 125,
  soal: "Model database yang diperkenalkan oleh Edgar F. Codd adalah ....",
  opsi_a: "Model Database Jaringan",
  opsi_b: "Model Database Relasi",
  opsi_c: "Model Database Hierarki",
  opsi_d: "Model Database Entiti",
  jawaban: "B",
  rationale: "Edgar F. Codd memperkenalkan Model Database Relasional (Relational Database Model) pada tahun 1970 yang menjadi dasar sistem basis data modern."
},
{
  id: 126,
  soal: "Untuk mengakses halaman phpMyAdmin yang akan digunakan untuk mengelola basis data adalah melalui alamat URL ....",
  opsi_a: "http://phpmyadmin.net",
  opsi_b: "http://localhost/phpmyadmin",
  opsi_c: "http://localhost/php-my-admin",
  opsi_d: "http://phpmyadmin.com",
  jawaban: "B",
  rationale: "Pada instalasi XAMPP atau server lokal, phpMyAdmin diakses melalui URL http://localhost/phpmyadmin."
},
{
  id: 127,
  soal: "DBMS generasi pertama yaitu model ....",
  opsi_a: "Relational Model",
  opsi_b: "Hierarchical Model",
  opsi_c: "Object Oriented",
  opsi_d: "Object Relational",
  jawaban: "B",
  rationale: "DBMS generasi pertama adalah Hierarchical Model yang menggunakan struktur pohon (tree structure). Model ini muncul sebelum Network Model dan Relational Model."
},
{
  id: 128,
  soal: "Yang merupakan sebuah perintah atau event yang dapat memicu perubahan sebuah basis data adalah ....",
  opsi_a: "Commit",
  opsi_b: "Trigger",
  opsi_c: "Rollback",
  opsi_d: "Errorpoint",
  jawaban: "B",
  rationale: "Trigger adalah prosedur yang akan dijalankan secara otomatis ketika terjadi event tertentu seperti INSERT, UPDATE, atau DELETE pada basis data."
},
{
  id: 129,
  soal: "Yang TIDAK termasuk perintah-perintah transaksi dalam basis data adalah ....",
  opsi_a: "Commit",
  opsi_b: "Errorpoint",
  opsi_c: "Trigger",
  opsi_d: "Checkpoint",
  jawaban: "C",
  rationale: "Perintah transaksi yang umum adalah COMMIT, ROLLBACK, dan CHECKPOINT. Trigger bukan perintah transaksi, melainkan objek basis data yang dieksekusi otomatis saat terjadi event tertentu."
},
{
  id: 130,
  soal: "Sistem basis data dapat diartikan ....",
  opsi_a: "Suatu sistem yang di dalamnya terdiri dari koleksi berkas digital yang mencegah berbagai program untuk mengakses dan memanipulasi data tersebut",
  opsi_b: "Suatu sistem yang di dalamnya terdiri dari koleksi data atau suatu kumpulan data yang tidak saling berhubungan",
  opsi_c: "Suatu sistem yang menyusun dan mengelola data suatu organisasi, sehingga mampu menyediakan informasi yang diperlukan oleh pemakai",
  opsi_d: "Suatu sistem yang menyusun dan mengelola berkas digital suatu organisasi, sehingga mampu membatasi informasi yang diperlukan oleh pemakai",
  jawaban: "C",
  rationale: "Sistem basis data adalah sistem yang mengelola data organisasi sehingga mampu menyediakan informasi yang diperlukan oleh pengguna."
},
{
  id: 131,
  soal: "Basis data sebagai satu kesatuan dapat didefinisikan sebagai ....",
  opsi_a: "Himpunan kelompok data yang saling berhubungan dan terorganisasi dengan baik agar kelak dapat dimanfaatkan kembali dengan cepat dan mudah",
  opsi_b: "Kumpulan data yang saling berhubungan dan disimpan dengan baik secara bersama-sama dengan pengulangan (redundansi) yang tidak diperlukan",
  opsi_c: "Kumpulan file, tabel, atau arsip yang tidak saling berhubungan dan disimpan dalam satu media penyimpanan elektronik",
  opsi_d: "Kumpulan data yang tidak saling berhubungan dan disimpan dengan baik secara bersama-sama tanpa pengulangan (redundansi) yang tidak diperlukan",
  jawaban: "B",
  rationale: "Basis data merupakan kumpulan data yang saling berhubungan, disimpan secara terintegrasi, dan meminimalkan redundansi yang tidak diperlukan."
},
{
  id: 132,
  soal: "Dalam konfigurasi basis data terdistribusi dalam hal replikasi basis data, opsi pengaturan akun untuk mengaktifkan penggunaan pernyataan SHOW MASTER STATUS adalah ....",
  opsi_a: "Replication slave",
  opsi_b: "Replication client",
  opsi_c: "Replication server",
  opsi_d: "Replication master",
  jawaban: "D",
  rationale: "Pada materi replikasi basis data, SHOW MASTER STATUS digunakan pada sisi master sehingga jawaban yang biasanya diharapkan adalah Replication master."
},
{
  id: 133,
  soal: "Yang merupakan bagian terkecil dalam database dapat berupa karakter numerik, huruf maupun karakter khusus disebut dengan ....",
  opsi_a: "Attribute",
  opsi_b: "Tuple",
  opsi_c: "Entity",
  opsi_d: "Character",
  jawaban: "D",
  rationale: "Character merupakan satuan data terkecil yang dapat berupa huruf, angka, maupun simbol khusus."
},
{
  id: 134,
  soal: "Yang bukan merupakan kelebihan dari basis data adalah ....",
  opsi_a: "Data dalam sebuah basis data dilakukan penyimpanan dengan cara disimpan beberapa kali.",
  opsi_b: "Basis data dapat digunakan untuk bermacam-macam aplikasi tanpa harus mengubah format data yang sudah ada.",
  opsi_c: "Konsistensi, ketika dilakukan perubahan pada sebuah nilai, nilai baru tersebut akan tersedia untuk semua pengguna.",
  opsi_d: "Meningkatkan aksesibilitas terhadap data dan respon yang lebih baik.",
  jawaban: "A",
  rationale: "Penyimpanan data berkali-kali (redundansi) bukan kelebihan basis data. Justru basis data dirancang untuk meminimalkan redundansi data."
},
{
  id: 135,
  soal: "Diketahui IP Address PC1 adalah 192.168.10.11, IP Address PC2 adalah 192.168.10.12 dan IP Address PC3 adalah 192.168.10.13. Jika ingin mengetahui koneksi telah tersambung dari PC1 ke PC3 maka perintah yang ditulis adalah ....",
  opsi_a: "ping 192.168.10.11",
  opsi_b: "ping 192.168.10.12",
  opsi_c: "ping 192.168.10.13",
  opsi_d: "ping 192.168.10.14",
  jawaban: "C",
  rationale: "Untuk menguji koneksi dari PC1 ke PC3, perintah ping harus diarahkan ke alamat IP milik PC3 yaitu 192.168.10.13."
},


];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};