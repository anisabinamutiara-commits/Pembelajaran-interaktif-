// Data aplikasi
const appData = {
    userName: '',
    currentPage: 'home',
    currentMaterial: '',
    currentQuestion: 0,
    userAnswers: [],
    quizStarted: false,
    userProgress: {
        completedMaterials: [],
        quizScores: {}
    },
    // Timer variables
    studyTimer: null,
    quizTimer: null,
    studyTimeLeft: 30 * 60, // 30 menit untuk belajar
    quizTimeLeft: 30 * 60   // 30 menit untuk kuis
};

// Data materi - HANYA SPLDV SAJA
const materials = {
    
    'spldv': {
        title: 'Sistem Persamaan Linear Dua Variabel (SPLDV)اَلْكِفَايَةُ اَلْمِعْيَارِيَّةُ',
        duration: '45 menit',
        questions: 8,
        content: `    
        
                <nav>
                    <a href="index.html">Sitem Persamaan Linear Dua Variabel</a>
                    
                </nav> 

                <section>
                <h1>Sistem Persamaan Linear Dua Variabel (SPLDV)</h1>

                <h2>Identitas Pembelajaran</h2>
                <p>Mata Pelajaran: Matematika</p>
                <p>Kelas: VIII</p>

                <h2>Tujuan Pembelajaran</h2>
                <p> بَعْدَ دِرَاسَةِ الْمَادَّةِ السَّابِقَةِ، يَسْتَطِيعُ الْمُتَعَلِّمُونَ أَنْ يَحُلُّوا نِظَامَ الْمُعَادَلَاتِ الْخَطِّيَّةِ ذَاتِ الْمُتَغَيِّرَيْنِ بِاسْتِخْدَامِ طَرِيقَتَيِ الْحَذْفِ وَالتَّعْوِيضِ بِشَكْلٍ مَنْطِقِيٍّ وَمُنَظَّمٍ.</p>
                <p> Artinya</p>
                <p>
                Setelah mempelajari materi sebelumnya, peserta didik mampu menyelesaikan
                sistem persamaan linear dua variabel menggunakan metode eliminasi
                dan substitusi secara logis dan sistematis.
                </p>

            </section>

                <div class="material-section">
                <h3>📘 Pengantar Materi Pembelajaran</h3>
                
                <div class="content-block">
                    <h4>1. Pengantar SPLDV (Sistem Persamaan Linear Dua Variabel)</h4>
                    <p>تُعَدُّ التَّرْبِيَةُ مِحْوَرًا أَسَاسِيًّا لِتَنْوِيرِ حَيَاةِ الْأُمَّةِ. وَتُعْتَبَرُ التَّرْبِيَةُ جِسْرًا سَيَنْقُلُ الْأُمَّةَ إِلَى سُلَّمِ التَّقَدُّمِ فِي مُخْتَلِفِ مَجَالَاتِ الْحَيَاةِ. </p>
                    <p>artinya: </p>
                    <p>Pendidikan menjadi fokus utama untuk mencerdaskan kehidupan bangsa. Pendidikan diandaikan sebagai jembatan yang akan mengantarkan suatu bangsa menuju kemajuan dalam berbagai aspek kehidupan.</p>

                    <p> وَتُعَدُّ الْمَوَادُّ التَّعْلِيمِيَّةُ فِي هٰذَا السِّيَاقِ مَرْجِعًا مُهِمًّا تَكُونُ كَوَسِيلَةٍ أَوْ أَدَاةٍ فِي نَقْلِ الْمَعْرِفَةِ.</p>
                    <p>artinya: </p>
                    <P>Bahan ajar dalam hal ini menjadi pegangan yang memiliki peranan penting sebagai media atau alat dalam mentransfer ilmu pengetahuan. </p>
                    
                    
                    <p> تُعَدُّ "الْمَوَادُّ التَّعْلِيمِيَّةُ الثُّنَائِيَّةُ اللُّغَةِ فِي مَادَّةِ نِظَامِ الْمُعَادَلَاتِ الْخَطِّيَّةِ ذَاتِ الْمُتَغَيِّرَيْنِ" مَصْدَرًا لِلرَّجُوعِ لَدَى الْمُتَعَلِّمِينَ فِي التَّفْكِيرِ الْمَنْطِقِيِّ الرِّيَاضِيِّ الْمُتَعَلِّقِ بِمَوْضُوعِ نِظَامِ الْمُعَادَلَاتِ الْخَطِّيَّةِ ذَاتِ الْمُتَغَيِّرَيْنِ.</p>
                    <p>artinya: </p>
                    <p>Bahan Ajar Bilingual Pada Materi Sistem Persamaan Linier Dua Variabel sebagai sumber referensi peserta didik dalam penalaran logis matematis pada materi sistem persamaan linier dua variabel. </p>

                    
                    <p> وَيُرْجَى أَنْ يُصْبِحَ هٰذَا النَّمُوذَجُ التَّعْلِيمِيُّ خِبْرَةً تَعَلُّمِيَّةً ذَاتَ أَثَرٍ طَيِّبٍ لَدَى الْمُتَعَلِّمِينَ.</p>
                    <p>artinya: </p>
                    <p> Model pembelajaran ini diharapkan dapat menjadi pengalaman belajar yang memiliki kesan yang baik bagi peserta didik.</p>
            
                </div>
                <h2> AYO KITA BELAJAR</h2>

                <h3> 📘 Persamaan Linear Dua Variabel (PLDV)</h3>
                <div class="content-block">
                    <p> مَا شَكْلُ الْمُعَادَلَةِ الْخَطِّيَّةِ ذَاتِ الْمُتَغَيِّرَيْنِ؟ وَمَا الْفَرْقُ بَيْنَ الْمُعَادَلَةِ الْخَطِّيَّةِ ذَاتِ الْمُتَغَيِّرَيْنِ وَالْمُعَادَلَةِ الْخَطِّيَّةِ ذَاتِ الْمُتَغَيِّرِ الْوَاحِدِ؟</p>
                    <p> Artinya: </p>
                    <p> bagaimana bentuk persamaan linear dua variabel? Apa perbedaan persamaan linear dua variabel dengan persamaan linear satu variabel? </p>

                    <p>لِمَعْرِفَةِ ذَلِكَ، اِنْظُرْ إِلَى بَعْضِ الْمُعَادَلَاتِ الْآتِيَةِ: </p>
                    <p> Artinya:</p>
                    <p>Untuk mengetahuinya, perhatikan beberapa persamaan berikut ini: </p>
                    <p> Empat bentuk persamaan diatas dapat dikelompokkan berdasarkan jumlah variabelnya, sebagai berikut: </p>
                
                   
                    <div class="content-block">
                    <li> 15-x=5</li>
                    <p> Persmaan 15-x=5 hannya memiliki satu avriabel, yaitu x sehingga disebut persamaan linear satu variabel</p>
                    
                    <li> 3p+4q=26</li>
                    <p> Persmaan 3p+4q= 26 memiliki dua avriabel, yaitu p dan q sehingga disebut persamaan linear dua variabel</p>

                    <li> 5a+2+17</li>
                    <p> Persmaan 5a+2+17 hannya memiliki satu avriabel, yaitu a sehingga disebut persamaan linear satu variabel</p>

                    <li> 2m-3=10-3n</li> 
                    <p> Persmaan 2m-3=10-3n memiliki dua avriabel, yaitu m dan n sehingga disebut persamaan linear dua variabel</p>
                    
                 </div>
                 </div>   

                <h3>📘 Materi: Sistem Persamaan Linear Dua Variabel (SPLDV)</h3>

                <div class="content-block">
                    <h4> Pengertian SPLDV (Sistem Persamaan Linear Dua Variabel)</h4>
                    
                    
                    <p> ثُمَّ، مَا هِيَ الْمُعَادَلَةُ؟</p> 
                    <p>Artinya: </p>
                    <p> Apasih persamaan? </p>

                    
                    <p> الْمُعَادَلَةُ هِيَ عِبَارَةٌ رِيَاضِيَّةٌ تَدُلُّ عَلَى أَنَّ تَعْبِيرَيْنِ أَوْ عِبَارَتَيْنِ لَهُمَا الْقِيمَةُ نَفْسُهَا، وَتُمَثَّلُ عَادَةً بِالرَّمْزِ (=).</p>
                    <p>Artinya: </p>
                    <p>Persamaan adalah suatu pernyataan matematika yang menyatakan bahwa dua ekspresi atau ungkapan memiliki nilai yang sama, biasa dilambangkan dengan (=).</p>
                    
                    
                    
                    <p> وَأَمَّا كَلِمَةُ "خَطِّيّ" فِي الْمُعَادَلَةِ فَتَعْنِي أَنَّ الْمُتَغَيِّرَاتِ فِي الْمُعَادَلَةِ لَهَا أُسٌّ أَعْلَى يُسَاوِي وَاحِدًا، وَأَنَّهَا تُمَثِّلُ خَطًّا مُسْتَقِيمًا.</p>
                    <p>Artinya: </p>
                    <p>Sedangkan linear dalam persamaan berarti bahwa variabel-variabel dalam persamaan memiliki pangkat tertinggi satu dengan membentuk garis lurus. Dan dua variabel berarti ada simbil variabel yang terlibat dalam persamaan itu berbeda misalnya x dan y.</p>
            
                    <p> وَعَلَيْهِ، فَإِنَّ نِظَامَ الْمُعَادَلَاتِ الْخَطِّيَّةِ ذَاتِ الْمُتَغَيِّرَيْنِ (SPLDV) هُوَ مَجْمُوعَةٌ مِنَ الْمُعَادَلَاتِ الْخَطِّيَّةِ الَّتِي يَمْتَلِكُ كُلٌّ مِنْهَا مُتَغَيِّرًا.</p>
                    <p> Artinya: </p>
                    <P>Sehingga, Sistem Persamaan Linear Dua Variabel (SPLDV) adalah gabungan dari persamaan linear yang masing-masing mempunyai variabel. </p> 
                </div>

                <div class="content-block">
                    <h3>Perhatikan </h3>
                    
                    <p> تَأَمَّلِ الْمُشْكِلَةَ الرِّيَاضِيَّةَ التَّالِيَةَ:</p>
                    <p> Artinya</p>
                    <p>Perhatikan masalah matematika berikut ini: </p> 
                    
                    
                    <p> إِدَا وَدَانِي هُمَا أَخَوَانِ. عُمْرُ إِدَا الْآنَ أَكْبَرُ بِنَحْوِ ثَمَانِي سَنَوَاتٍ مِنْ عُمْرِ دَانِي. الْيَوْمَ بَلَغَ دَانِي خَمْسَ سَنَوَاتٍ كَامِلَةٍ. فَكَمْ عُمْرُ إِدَا الْآنَ؟</p>
                    <p> Artinya: </p>
                    <p>Ida dan Dani adalah dua kakak beradik. Saat ini umur Ida 8 tahun lebih tua daripada umur Dani. Hari ini Dani genap berusia 5 tahun. Berapakah umur Ida saat ini? </p>
                    
                    
                    
                    <p> مَاذَا تَعْلَمُونَ عَنْ عُمْرِ إِيدَا؟ نَعَمْ، إِنَّهَا أَكْبَرُ بِـ ٨ سَنَوَاتٍ مِنْ أَخِيهَا دَانِي. إِذَا فَرَضْنَا أَنَّ عُمْرَ إِيدَا هُوَ سِنٌّ مَقْدَارُهُ x، فَمَاذَا نَسْتَنْتِجُ؟</p>
                    <p> Artinya: </p>
                    <p>Apa yang kalian ketahui tentang umur Ida? Ya, dia 8 tahun lebih tua dari Dani adiknya. Kalau kita misalkan umur Ida x tahun, apa yang kita peroleh? </p>
                    
                    <p>x-8= umur Dani</p>
                    <p>Jadi bila hari ini Dani berulangtahun yang ke 5, maka </p>
                      <p>x-8=5</p>
                    <p>x-8+8=5+8</p>
                      <p>x+0=13</p>
                        <p>x=13</p>
                    <p>Dengan demikian, hari ini Ida berumur 13 tahun</p>
                    <p><strong>Bentuk umumnya:</strong></p>

                    <div class="math-formula">ax + by = c</div>
                    <p><strong>Penjelasan:</strong></p>
                    
                    <p> الْمُتَغَيِّرُ هُوَ رَمْزٌ أَوْ حَرْفٌ يُسْتَخْدَمُ لِلدَّلَالَةِ عَلَى قِيمَةٍ يُمْكِنُ أَنْ تَتَغَيَّرَ أَوْ تَكُونَ مَجْهُولَةً. فَمَثَلًا فِي الْمُعَادَلَةِ ٢x + ٣ = ٧، فَإِنَّ الْحَرْفَ x هُوَ مُتَغَيِّرٌ يُمْكِنُ أَنْ يُسْتَبْدَلَ بِأَيِّ رَقْمٍ (وَفِي هٰذَا الْمِثَالِ قِيمَتُهُ x = ٢).</p>
                    <p>Artinya: </p>
                    <div class="math-formula">x dan y disebut variabel, dimana varibel adalah Variabel adalah simbol atau huruf yang digunakan untuk mewakili nilai yang bisa berubah atau tidak diketahui. Misalnya 2x+3=7, huruf x adalah variabel yang bisa diganti dengan angka berapapun (dalam kasus ini x=2). </div>
                    

                    
                    <p> المُعَامِلُ هُوَ الرَّقْمُ الَّذِي يَضْرِبُ المُتَغَيِّرَ فِي تَعْبِيرٍ جَبْرِيٍّ، وَهُوَ يُبَيِّنُ عَدَدَ مَرَّاتِ ضَرْبِ ذٰلِكَ المُتَغَيِّرِ. فَمَثَلًا فِي العِبَارَةِ 5x، فَإِنَّ الرَّقْمَ 5 هُوَ مُعَامِلُ المُتَغَيِّرِ x. وَإِذَا لَمْ يُوجَدْ رَقْمٌ، فَيُعْتَبَرُ المُعَامِلُ 1 (كَمَا فِي x أَيْ 1x). وَيُمْكِنُ أَنْ يَكُونَ المُعَامِلُ مُوجَبًا أَوْ سَالِبًا أَوْ كَسْرًا.</p>
                    <p>Artinya: </p>
                    <div class="math-formula">a dan b disebut koefisien, dimana Koefisien adalah angka yang mangalikan variabel dalam suatu ekpresi aljabar. Ini menunjukkan berapa kali variabel tersebut dikalikan. Misalnya, dalam istilah 5x, angka 5 adalah koefisien variabel x. Jika tidak ada angka, koefisien dianggap (seperti dalam x yang sama dengan 1x).  Koefisien dapat berupa positif, negatif, atau pecahan</div>
                    
                    
                    <div class="math-formula">c adalah konstanta, dimana Konstanta adalah nilai tetap yang tidak berubah dalam suatu ekspresi atau persamaan matematika, dapat berupa angka atau simbol yang nilainya sudah ditentukan. Contohnya dalam persamaan 5x+3y=13, angka 13 adalah konstanta, karena nilainya tidak berubah selama persamaan tersebut. </div>
                    
                     <p> الثَّابِتُ هُوَ قِيمَةٌ لَا تَتَغَيَّرُ فِي تَعْبِيرٍ أَوْ مَعَادَلَةٍ رِيَاضِيَّةٍ، وَيُمْكِنُ أَنْ تَكُونَ رَقْمًا أَوْ رَمْزًا ذُو قِيمَةٍ مُحَدَّدَةٍ. فَمَثَلًا فِي الْمُعَادَلَةِ 5س + 3ص = 13، فَإِنَّ الرَّقْمَ 13 هُوَ الثَّابِتُ لِأَنَّ قِيمَتَهُ لَا تَتَغَيَّرُ.</p>
                     <p>Artinya: </p>
                 </div>

                    <p><strong>Contoh:</strong></p>
                    <p><strong>Selesaikan sistem persamaan linear {(x+y=12 dan 2x+3y=31)</strong></p>
                    <div class="penyelesaian"></p>
                        <p>Persamaan pertama  x+y=12 dapat diubah menjadi x=12-y selanjutnya pada persamaan kedua 2x+3y=31, variabel x diganti dengan 12-y, sehingga persamaan kedua menjadi:<br>
                        <p>2(12 - y) + 3y	= 31</p>
                        <p>24 - 2 y + 3y	= 31</p>
                              <p>24+	y   = 31</p>            
                                       <p>y = 31 - 24</p>
                                       <p>y = 7</p>
                        <p>Selanjutnya y = 7 disubstitusikan dalam persamaan pertama, yaitu:</p>
                        <p>x + y= 12</p>
                        <p>x + 7= 12</p>
                            <p>x= 12 - 7</p>
                            <p>x= 5</p>
                        <p>Jadi himpunan penyelesaian sistem persamaan x + y = 12 dan 2 x + 3 y = 31 adalah { (5 , 7) }.</p>
                    </div>
                    
                </div>

                <div class="content-block">
                <h3> Lengkapilah latihan berikut ini:</h3>
                <p> Selesaikan sistem persamaan linear dua variabel berikut ini dengan metode substitusi:</P>
                <p> 4x+3y=24 </p>
                <p> 3y-2x=6</p>
                
                <p> Penyelesaian:</p>
                <p> 4x+3y=24       persamaan (i) </p>
                <p> 3y-2x=6        persamaan (ii)</p>
                <p> y=24-4x/3    persamaan (i) </p>
                <p> Substitusikan persamaan (iii) ke persamaan (ii) sehingga diperoleh:</p>
                <p> 3(24-4x/3)-...=6</p>
                <p> ...-4x-2x=6</p>
                <p> ...=-18</p>
                <p> x=...</p>
                <p> Substitusikan x=... ke persamaan (iii), sehingga diperoleh:</p>
                <p> y=24-4x/3 </p>
                <p> y=24-4.../3</p>
                <p> y=12/...</p>
                <p> y=...</p>
                <p> Sehingga, penyelesaiannya adalah x=... dan y=...</p>

                </div>

                <div class="content-block">
                    <h4> Metode Eliminasi</h4>
                    <p><strong>Konsep dasar metode eliminasi</strong> adalah dengan menghilangkan salah satu variabel yang ada di dalam persamaan, variabel x atau y.</P>
                    <P>misalnya:</P>
                     <P>x+y=3....(1)</P>
                    <P>2x+y=5....(2)</P>
                    <P>pertama, tentukan variabel mana yang ingin dihilangkan, misalnya ingin menghilangkan variabel x. Untuk menghilangkan variabel x maka hal yang pertama dilakukan adalah menyamakan nilai koefisien x lalu mengurangkan agar variabe x menjadi 0.</P>
                    <P>Lalu jumlah x pada peramaan 1 dan 2, perbandingannya adalah 1:2 maka perkalian yang digunakan adalah 2 dan 1.</p>
                    <div class="math-formula"></p>
                        <p> x+y=3 (dikali 2) 2x+2y=6 <br>
                        <p>2x+y=5 (dikali 1)  2x+y=5  (-)</p>
                                            <p> y=1</p>
                    </div>
                    <p>Lihat jumlah y pada persamaan 1 dan 2, perbandingannya adalah 1:1 maka kurangkan saja (tidak perlu dikalikan).</p>
                    <div class="math-formula"></p>
                         <p>x+y=3<br>
                        <p>2x+y=5<p>
                          <p>-x+0=-2</p>
                           <p>-x=-2</p>
                           <p> x=2</p>
                    </div>
                    <p>Maka, himpunan penyelesaian tersebut adalah x=2 dan y=1</p>
                    <div class="math-formula">
                        hp={2,1}
                    </div>
                </div>

                <div class="content-block">
                
                <h3> Lengkapilah latihan berikut ini:</h3>
                <p> Gunakan metode eliminasi untuk mencari penyelesaian SPLDV berikut:</p>
                <p> 2x+5y=20</p>
                <p> 4x+2y=24</p>
                <p> Penyelesaian</p>
                <p> Langkah 1: Lakukan eliminasi pada salah satu variabel</p>
                <p> 2x+5y=20    persamaan (i)</p>
                <p> 4x+2y=24    persamaan (ii)</p>
                <p> Karena akan mengeliminasi variabel x, maka perhatikan koefisien x dari kedua persamaan tersebut. Koefisien x untuk persamaan (i) adalah 2 dan koefisien x untuk persamaan (ii) adalah 4. Samakan koefisien x pada kedua persamaan, sebagai berikut:</p>
                <p> 2x+5y=20  (x2)</p> 
                <p> 4x+2y=24  (x1)</p>
                <p> Sehingga hasilnnya: ...</p>
                <p> 8y=...</p>
                <p> y=...</p>

                <p> Langkah ke 2: Lakukan eliminasi pada variabel lain</p>
                <p> Karena kita telah mengeliminasi variabel x, maka selanjutnya kita mengeliminasi variabel y. Untuk mengeliminasi variabel y, maka perhatikan koefisien y dari kedua persamaan tersebut.</p>
                <p> Koefisien y untuk persamaan (i) adalah 5 dan koefisien y pada persamaan (ii) adalah 2. Samakan koefisien y pada kedua persamaan tersebut</p>
                <p> 2x+5y=20  (x2)</p>
                <p> 4x+2y=24  (x5)</p>
                <p> -16x=...</p>
                <p> 16x=...</p>
                <p> x=...</p>

                <p> Langkah 3: Menentukan penyelesaian SPLDV</p>
                <p> jadii, penyelesaian SPLDV dari persamaan tersebut adalah x=... dan y=... sehingga himpunan penyelesaiannya adalah (...,...)</p>


                <div> 

                <div class="content-block">
                    <h4>c. Metode Campuran (Eliminasi dan Substitusi)</h4>
                    <p>Metode berikutnya yang dapat digunakan untuk menyelesaikan persoalan SPLDV yaitu melalui penggabungan dua metode campuran (metode eliminasi dan substitusi). Hal pertama yang dilakukan adalah mencari salah satu nilai variabel menggunakan metode elimainasi. Setelah memperoleh nilai variabelnya, lakukan substitusi nilai variabel tersebut terhadap salah satu persamaan sehingga nilai variabel yang lainnya akan diketahui.</p>
                </div>
                <p>Jika diketahui persamaan 2p - 2q = 8 dan 4p+ q = 6, tentukan penyelesaiannya! </p>
                    <div class="math-formula">
                        <p>2p - 2q = 8 ...(1)</p>
                          <p>4p+ q = 6 ...(2)</p>
                    </div>    
                </div>
                <p>Langkah 1: setelah menyamakan koefisien variabel p, kemudian eliminasi nilai p dari kedua persamaan untuk memperoleh nilai q </p>
                    <div class="math-formula">
                        <p>2p - 2q = 8 (dikali 2)4p - 4q = 16</p>
                         <p>4p + q = 6 (dikali 1) 4p + q = 6</p>
                        <p>-5q = 10</p>
                         <p>q = -2</p>
                    </div>
                </div>
                 <p>Langkah 2: untuk memperoleh nilai p, maka substitusikan niai q = 2 ke dalam persamaan (2) </p>
                    <div class="math-formula">
                        <p>4p + q = 6</p>
                        <p>4p + (-2) = 6</p>
                            <p>4p = 6 + 2</p>
                            <p>4p = 8</p>
                             <p>p = 2</p>
                        <P>Sehingga, penyelesaian dari persamaan x - 2y= 4 dan 2x + y = 3 adalah p = 2 dan q =-2</p>
                    </div>
                </div>

                <div class="content-block">
                <h4> Latihan soal HOTS</h4>
                <LI> Tentukan nilai x dan y dari sistem persamaan 2x-y=12 dan x+3y+1=0. Kemudian carilah nilai m sehingga y=mx+3</LI>
                <li> Tentukan nilai x dan y dari sistem persamaan 4x-3y+17=0 dan 5x+y+7=0. Kemudian carilah nilai n sehingga y=nx-1</li>

                <div>

                <div class="content-block">
                    <h4>4. Ringkasan</h4>
                    <ul>
                        
                       
                      <p> نِظَامُ الْمُعَادَلَتَيْنِ الْخَطِّيَّتَيْنِ ذَاتِ الْمُتَغَيِّرَيْنِ (SPLDV) هُوَ نِظَامٌ يَتَكَوَّنُ مِنْ مُعَادَلَتَيْنِ خَطِّيَّتَيْنِ لَهُمَا مُتَغَيِّرَانِ.</p>
                        <p> Artinya: </p>
                      <li> SPLDV (Sistem Persamaan Linear Dua Variabel) adalah sistem yang terdiri dari dua persamaan linear dengan dua variabel</li>
                        
                      
                        <p> يُمْكِنُ حَلُّ نِظَامِ الْمُعَادَلَتَيْنِ الْخَطِّيَّتَيْنِ ذَاتِ الْمُتَغَيِّرَيْنِ (SPLDV) بِطَرِيقَةِ التَّعْوِيضِ أَوِ الْحَذْفِ أَوِ الطَّرِيقَةِ الْمُزْدَوِجَةِ.</p>
                        <p> Artinya: </p>
                        <li>Penyelesaian SPLDV dapat menggunakan cara Substitusi, Eliminasi, dan campuran</li>
                        
                        
                        
                        <p> تُجْرَى طَرِيقَةُ الْحَذْفِ بِإِزَالَةِ أَحَدِ الْمُتَغَيِّرَيْنِ عَلَى التَّوَالِي.</p>
                        <p> Artinya:</p>
                        <li> Cara eliminasi dilakukan dengan menghilangkan salah satu variabel secara bergantian.</li>
                        

                        
                        <p> تُجْرَى طَرِيقَةُ التَّعْوِيضِ بِتَعْبِيرِ أَحَدِ الْمُتَغَيِّرَيْنِ بِمُتَغَيِّرٍ آخَرَ، ثُمَّ إِدْخَالِهِ فِي الْمُعَادَلَةِ الْأُخْرَى.</p>
                        <p> Artinya: </p> 
                        <li> Cara substitusi dilakukan dengan menyatakan salah satu variabel dalam variabel yang lain kemudian memasukkannya  (mensubstitusikan) pada persamaan yang lain.</li>
                        

                    </ul>
                </div>

                <div class="content-block tips">
                    <h4>⚡ Tips belajar</h4>
                    <ol>
                        <div class="math-formula">
                        <div class="content-block">
                        <li> Pahami Konsep Dasar Terlebih Dahulu </li>
                        
                        <p> نَبْدَأُ مِنَ الْمُعَادَلَةِ الْخَطِّيَّةِ: تَذْكُرُوا أَنَّ الْمُعَادَلَةَ الْخَطِّيَّةَ هِيَ بِالصِّيغَةِ  ax + by = c  حَيْثُ إِنَّ  a وَ b وَ c ثَوَابِتُ، وَأَمَّا x وَ y فَهُمَا مُتَغَيِّرَانِ. وَإِنَّ نِظَامَ الْمُعَادَلَتَيْنِ الْخَطِّيَّتَيْنِ ذَاتِ الْمُتَغَيِّرَيْنِ (SPLDV) هُوَ عِبَارَةٌ عَنْ مُعَادَلَتَيْنِ مِنْ هٰذَا النَّوْعِ يَجِبُ حَلُّهُمَا مَعًا.</p>
                        
                        <p> Artinya: </p>
                        <h5> Mulai dari Persamaan Linear: Ingat, persamaan linear adalah bentuk ax + by = c, di mana a, b, c adalah konstanta, dan x, y adalah variabel. SPLDV adalah dua persamaan seperti itu yang harus diselesaikan bersama.</h5>
                        </div> 
                     </div>  

                        <div class="math-formula">
                        <div class="content-block">
                        <li> Kuasi Metode Penyelesaian dengan Logika</li>
                       
                        <p> الطُّرُقُ الرَّئِيسِيَّةُ: هُنَاكَ ثَلَاثُ طُرُقٍ ـ التَّعْوِيضُ، وَالْحَذْفُ، وَالطَّرِيقَةُ الْمُزْدَوِجَةُ. اِخْتَرْ مَا يَكُونُ أَسْهَلَ فِي التَّعَامُلِ مَعَ الْمُعَامِلَاتِ.</p>
                         <p>Artinya:</p>
                        <h5> Metode Utama: Ada 3 cara - substitusi, eliminasi, dan campuran. Pilih berdasarkan kemudahan koefisien.</h5>
                        
                        
                        <p>  الاسْتِبْدَالُ: احْلِلْ أَحَدَ الْمُعَادَلَتَيْنِ لِمُتَغَيِّرٍ وَاحِدٍ (مِثَالًا: y = ...)، ثُمَّ اسْتَبْدِلْهُ فِي الْمُعَادَلَةِ الْأُخْرَى.</p> 
                        <p>Artinya:</p>
                        <h5> substitusi: Selesaikan satu persamaan untuk satu variabel (misal, y = ...), lalu ganti ke persamaan lain.</h5>
                        
                       
                        <p> طَرِيقَةُ الْحَذْفِ: ضَاعِفِ الْمُعَادَلَتَيْنِ حَتَّى تَصْبِحَ مُعَامِلاتُ الْمُتَغَيِّراتِ مُتَسَاوِيَةً، ثُمَّ اجْمَعْ أَوِ اطْرَحْ لِإِزَالَةِ أَحَدِ الْمُتَغَيِّرَيْنِ.</p>
                        <p>Artinya:</p>
                        <h5> Eliminasi: Kalikan persamaan agar koefisien variabel sama, lalu tambah atau kurang untuk menghilangkan variabel.</h5>

                        <p> الطَّرِيقَةُ المُزْدَوِجَةُ: وَهِيَ الِاسْتِعَانَةُ بِالتَّعْوِيضِ وَالإِلْغَاءِ مَعًا.</p>
                        <p>Artinya:</p>
                        <h5> Campuran yaitu dengan menggunakan substitusi dan eliminasi</h5>

                        </div>   

                        <div class="math-formula">
                        <div class="content-block">
                        
                        <p> نَصِيحَةٌ: اِسْتَخْدِمُوا التَّفْكِيرَ الْمَنْطِقِيَّ، وَاسْأَلُوا أَنْفُسَكُمْ: "مَاذَا يُمْكِنُ إِلْغَاؤُهُ أَوَّلًا؟" تَدَرَّبُوا أَوَّلًا عَلَى أَمْثِلَةٍ بَسِيطَةٍ، مِثْلَ: x + y = 5 وَ x - y = 1، وَالنَّتِيجَةُ هِيَ: x = 3 وَ y = 2.</p>
                        <p> Artinya:</p>
                        <li> Tips: Gunakan penalaran logis - tanyakan: "Apa yang bisa dihilangkan dulu?" Latih dengan contoh sederhana dulu, seperti x + y = 5 dan x - y = 1 (solusi: x=3, y=2).</li>
                    </div> 
                        
                        <div class="math-formula">
                        <div class="content-block">
                        <li> Latihan Rutin dan Bertahap</li>
                        
                        <p> اِبْدَأْ بِالسَّهْلِ: اِحْلُلْ مَا بَيْنَ ٥ إِلَى ١٠ مَسَائِلَ يَوْمِيًّا، وَابْدَأْ بِطَرِيقَةِ التَّعْوِيضِ ثُمَّ طَرِيقَةِ التَّخْلِيصِ. وَاسْتَعْمِلْ مَسَائِلَ ذَاتَ تَفْكِيرٍ مَنْطِقِيٍّ، مِثْلَ: "إِذَا مَثَّلَتْ مُعَادَلَتَانِ سِعْرَ السِّلَعِ، فَابْحَثْ عَنْ سِعْرِ كُلٍّ مِنْهَا."</p>
                        <p> Artinya:</p>
                        <h5> Mulai dari Mudah: Kerjakan 5-10 soal per hari, mulai dari substitusi, lalu eliminasi. Gunakan soal penalaran logis, seperti "Jika dua persamaan mewakili harga barang, carilah harga masing-masing."</h5>
                        
                        
                        <p> نَصِيحَةٌ: ضَعْ جَدْوَلًا لِلتَّعَلُّمِ، ٢٠ دَقِيقَةً لِلنَّظَرِيَّةِ، وَ٢٥ دَقِيقَةً لِلتَّطْبِيقِ. وَاسْتَخْدِمْ تَطْبِيقًا مِثْلَ "فُوتُوماثْ" لِفَحْصِ الْإِجَابَاتِ، وَلٰكِنْ افْهَمِ الْخُطُوَاتِ بِنَفْسِكَ.</p>
                        <p> Artinya:</p>
                        <h5> Tips: Buat jadwal: 20 menit teori, 25 menit latihan. Gunakan aplikasi seperti Photomath untuk cek jawaban, tapi pahami langkahnya sendiri.</h5>

                        
                        <p> التَّعَلُّمُ الْعَمِيقُ: نَاقِشُوا الْمَسَائِلَ مَعَ الْمَجْمُوعَةِ، وَاشْرَحُوا "لِمَاذَا" فِي كُلِّ خُطْوَةٍ وَلَيْسَ فَقَطْ "كَيْفَ".</p>
                        <p> Artinya:</p>
                        <h5> Deep Learning: Diskusikan soal dengan kelompok - jelaskan "mengapa" setiap langkah, bukan hanya "bagaimana".</h5>

                    </div>  

                       <div class="math-formula">
                       <div class="content-block">
                        <li> Aplikasikan ke Kehidupan Nyata</li>
                        
                        <p> مِثَالٌ: يُمْكِنُ اسْتِخْدَامُ نِظَامِ الْمُعَادَلَاتِ الْخَطِّيَّةِ ذَاتِ الْمُتَغَيِّرَيْنِ لِحِسَابِ الْتَكْلِفَةِ. فَلْنَفْرِضْ أَنَّهُ ثَمَانِي وَاحِدَةُ تُفَّاحَةٍ وَثَلاَثُ بُرْتُقَالَةٍ تُكَلِّفُ ١٠٫٠٠٠ رُبِيَّا، وَأَنَّهُ تُفَّاحَةٌ وَاحِدَةٌ وَأَرْبَعُ بُرْتُقَالَاتٍ تُكَلِّفُ ١٢٫٠٠٠ رُبِيَّا. فَمَا سِعْرُ التُّفَّاحَةِ وَالْبُرْتُقَالَةِ الْوَاحِدَةِ؟</p>
                        <p> Artinya:</p>
                        <h5> Contoh: SPLDV bisa untuk hitung biaya (misal, 2 buah apel + 3 buah jeruk = Rp10.000, 1 buah apel + 4 buah jeruk = Rp12.000). Cari harga satu apel dan satu jeruk.</h5>

                        
                        <p> نَصِيحَةٌ: ابْحَثْ عَنْ مَسَائِلَ مِنَ الْحَيَاةِ الْيَوْمِيَّةِ، مِثْلَ خَلِيطِ الْمَوَادِّ الْغِذَائِيَّةِ أَوْ جَدْوَلِ دُرُوسِ الدَّعْمِ فِي الرِّيَاضِيَّاتِ. فَهٰذَا يُجَعِلُ التَّعَلُّمَ مُشَوِّقًا وَيُسَاعِدُ عَلَى تَذَكُّرِ الْمَفَاهِيمِ.</p>
                        <p> Artinya:</p>
                        <h5> Tips: Cari masalah sehari-hari, seperti campuran bahan makanan atau jadwal bimbingan belajar matematika. Ini membuat belajar menarik dan membantu ingat konsep.</h5>

                    </div> 
                        
                        <div class="math-formula">
                        <div class="content-block">
                        <li> Gunakan Sumber Daya Tambahan</li>
                        
                        <p> الْكُتُبُ وَالْفِيدْيُوهَاتُ: كِتَابُ الرِّيَاضِيَّاتِ لِلْمَرْحَلَةِ الْمُتَوَسِّطَةِ بِمَنْهَجِ "كُرِيكُلُومْ مِرْدِيكَا"، أَوْ فِيدْيُوهَاتٌ عَلَى يُوتُيُوبْ مِنْ قَنَوَاتٍ مِثْلَ "رِيَاضِيَّاتِ الـمَرْحَلَةِ الـمُتَوَسِّطَةِ" أَوْ "أَكَادِيمِيَّةِ خَانْ".</p>
                        <p> Artinya:</p>
                        <h5> Buku dan Video: Buku Matematika SMP Kurikulum Merdeka, atau video YouTube dari channel seperti "Matematika SMP" atau Khan Academy</h5>

                        
                        <p> نَصِيحَةٌ: إِذَا وَقَفْتَ عَاجِزًا، فَاسْأَلِ الْمُعَلِّمَ أَوِ الْمُنْتَدَيَاتِ، وَدَوِّنِ الْأَخْطَاءَ فِي دَفْتَرٍ لِمُرَاجَعَتِهَا أُسْبُوعِيًّا.</h5>
                        <p> Artinya:</p>
                        <h5> Tips: Jika stuck, tanya guru atau forum dan catat kesalahan di buku catatan untuk review mingguan.</p>
                    </div>  
                        
                        <div class="math-formula">
                        <div class="content-block">
                        <li> Evaluasi dan Motivasi Diri</li>
                        
                        <p> اخْتِبَارُ الْفَهْمِ: بَعْدَ التَّعَلُّمِ، أَجِبِ الْأَسْئِلَةَ فِي اخْتِبَارٍ ذَاتِيٍّ. وَالْهَدَفُ هُوَ الحُصُولُ عَلَى دَرَجَةٍ ٨٠ فَأَكْثَرَ.</p>
                        <p> Artinya:</p>
                        <h5> Uji Pemahaman: Setelah belajar, kerjakan soal ulangan mandiri. Target 80 +</h5>

                        
                        <p> نَصِيحَةٌ: قَدِّمْ مُكَافَأَةً مِثْلَ النُّزْهَةِ بَعْدَ إِتْمَامِ الْوَحْدَةِ. تَذَكَّرْ، إِنَّ الرِّيَاضِيَّاتِ قَائِمَةٌ عَلَى النَّمَاطِ؛ كُلَّمَا أَكْثَرْتَ التَّدْرِيبَ، أَصْبَحْتَ أَكْثَرَ إِتْقَانًا.</p>
                        <p> Artinya:</p>
                        <h5>  Tips: Beri reward seperti jalan-jalan setelah selesai bab. Ingat, matematika adalah tentang pola semakin sering latihan, semakin lancar.</h5>
                        </div>   
                    </ol>
                </div>
            </div>
        `,
        quiz: [
            {
                question: '	Sebuah warung menjual roti dan jus. Harga satu roti Rp 5.000 dan satu jus Rp 7.000. Jika ada pembeli membeli 3 roti dan 2 jus. Buatlah model matematika berupa sistem persamaan linear dua variabel sesuai dengan situasi tersebut!',
                options: [
                    '2x+3y=29.000',
                    '3x+2y=29.000',
                    '2x-3y=29.000',
                    '3x+3y=29.000'
                ],
                correctAnswer: 1

            },
            {
                question: '	Diketahui dua persamaan berikut:{(x+2y=8 dan 3x-y=7)}. Selesaikan sistem persamaan diatas menggunakan metode yang mudah dilakukan!', 
                options: [
                    'x=22/7, y=3',
                    'x=3, y=22/7',
                    'x=22/7, y=17/7',
                    'x=17/7, y=22/7'
                ],
                correctAnswer: 0

            },
            {
                question: '	Diketahui dua persamaan berikut:{(2x+3y=12 dan 4x-y=8)}. Selesaikan sistem persamaan diatas menggunakan metode yang mudah digunakan oleh Anda!',
                options: [
                    'x=16/7, y=2',
                    'x=2, y=16/7',
                    'x=16/7, y=18/7',
                    'x=18/7, y=16/7'
                ],
                correctAnswer: 1
            },
            {
                question: '	Interpretasikan hasil dari sistem persamaan berikut dalam konteks jumah dua jenis barang:{(3x+2y=18 dan  x-y=1)}',
                options: [
                    'Jumlah barang pertama dan kedua masing-masing 3 dan 5',
                    'Jumlah barang pertama dan kedua masing-masing 4 dan 3',
                    'Jumlah barang pertama dan kedua masing-masing 5 dan 3',
                    'Jumlah barang pertama dan kedua masing-masing 6 dan 2'
                ],
                correctAnswer: 1
            },
            {
                question: '5.	Di sebuah toko buku, harga 1 buah buku kisah nabi adalah Rp 15.000 dan harga 1 buah buku cerita malin kundang adalah Rp 10.000. Bilal membeli sebanyak 10 buah buku dengan total pembayaran Rp 130.000. Tentukan dengan langkah logis:a. Berapa jumlah masing-masing buku yang dibeli? b.	Apakah mungkin Bilal membeli buku kisah nabi sebanyak 7 buah dan 3 buah buku cerita malin kundang?',
                options: [
                    'Iya, Bilal membeli buku kisah nabi sebanyak 7 buah dan cerita malin kundang sebanyak 3 buah. Jadi, uang yang dibayarkan sebesar Rp.130.000,00',
                    'Iya, Bilal bisa membeli 7 buah buku kisah nabi dan 3 buah buku malin kundang dengan harga Rp. 135.000 ',
                    'Bilal bisa membeli total 10 buah buku yaitu 6 buku kisah nabi dan 4 buku cerita malin kundang dengan total harga Rp 135.000',
                    'Bilal bisa membeli dengan kombinasi buku lain selain 7 dan 3 dengan harga Rp. 130.000'
                ],
                correctAnswer: 2
            },    
            

        ]
    }
};

// Elemen DOM
const elements = {
    homePage: document.getElementById('homePage'),
    materialsPage: document.getElementById('materialsPage'),
    quizPage: document.getElementById('quizPage'),
    resultsPage: document.getElementById('resultsPage'),
    progressPage: document.getElementById('progressPage'),
    navLinks: document.querySelectorAll('.nav-link'),
    userInfo: document.getElementById('userInfo'),
    userName: document.getElementById('userName'),
    userAvatar: document.getElementById('userAvatar'),
    logoutBtn: document.getElementById('logoutBtn'),
    welcomeScreen: document.getElementById('welcomeScreen'),
    nameInput: document.getElementById('nameInput'),
    startLearning: document.getElementById('startLearning'),
    materialsHome: document.getElementById('materialsHome'),
    materialButtons: document.querySelectorAll('[data-material]'),
    materialTitle: document.getElementById('materialTitle'),
    materialContent: document.getElementById('materialContent'),
    backToMaterials: document.getElementById('backToMaterials'),
    startQuiz: document.getElementById('startQuiz'),
    studyTimer: document.getElementById('studyTimer'),
    quizTimer: document.getElementById('quizTimer'),
    timerAlert: document.getElementById('timerAlert'),
    startQuizFromTimer: document.getElementById('startQuizFromTimer'),
    quizTitle: document.getElementById('quizTitle'),
    quizQuestions: document.getElementById('quizQuestions'),
    currentQuestion: document.getElementById('currentQuestion'),
    totalQuestions: document.getElementById('totalQuestions'),
    prevQuestion: document.getElementById('prevQuestion'),
    nextQuestion: document.getElementById('nextQuestion'),
    finishQuiz: document.getElementById('finishQuiz'),
    scoreCircle: document.getElementById('scoreCircle'),
    scoreText: document.getElementById('scoreText'),
    scoreMessage: document.getElementById('scoreMessage'),
    correctAnswers: document.getElementById('correctAnswers'),
    totalQuestionsResult: document.getElementById('totalQuestionsResult'),
    percentageResult: document.getElementById('percentageResult'),
    quizSubtitle: document.getElementById('quizSubtitle'),
    corrections: document.getElementById('corrections'),
    backToHome: document.getElementById('backToHome'),
    completedMaterials: document.getElementById('completedMaterials'),
    averageScore: document.getElementById('averageScore'),
    totalQuizzes: document.getElementById('totalQuizzes'),
    materialsProgress: document.getElementById('materialsProgress')
};

// Fungsi untuk format waktu
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Fungsi untuk memulai timer belajar
function startStudyTimer() {
    appData.studyTimeLeft = 10 * 60;
    elements.studyTimer.textContent = formatTime(appData.studyTimeLeft);
    
    if (appData.studyTimer) {
        clearInterval(appData.studyTimer);
    }
    
    appData.studyTimer = setInterval(() => {
        appData.studyTimeLeft--;
        elements.studyTimer.textContent = formatTime(appData.studyTimeLeft);
        
        if (appData.studyTimeLeft <= 0) {
            clearInterval(appData.studyTimer);
            showTimerAlert();
        }
    }, 1000);
}

// Fungsi untuk memulai timer kuis
function startQuizTimer() {
    appData.quizTimeLeft = 30 * 60;
    elements.quizTimer.textContent = formatTime(appData.quizTimeLeft);
    elements.quizTimer.parentElement.classList.remove('warning');
    
    if (appData.quizTimer) {
        clearInterval(appData.quizTimer);
    }
    
    appData.quizTimer = setInterval(() => {
        appData.quizTimeLeft--;
        elements.quizTimer.textContent = formatTime(appData.quizTimeLeft);
        
        if (appData.quizTimeLeft <= 5 * 60) {
            elements.quizTimer.parentElement.classList.add('warning');
        }
        
        if (appData.quizTimeLeft <= 0) {
            clearInterval(appData.quizTimer);
            autoSubmitQuiz();
        }
    }, 1000);
}

// Fungsi untuk menampilkan alert waktu habis
function showTimerAlert() {
    elements.timerAlert.classList.remove('hidden');
}

// Fungsi untuk auto submit ketika waktu kuis habis
function autoSubmitQuiz() {
    showNotification('Waktu pengerjaan kuis telah habis!', 'error');
    showResults();
}

// Fungsi untuk menampilkan halaman
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    
    document.getElementById(pageId).classList.remove('hidden');
    
    elements.navLinks.forEach(link => {
        if (link.getAttribute('data-page') === pageId.replace('Page', '').toLowerCase()) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    appData.currentPage = pageId.replace('Page', '');
    
    if (pageId === 'progressPage') {
        updateProgressPage();
    }
}

// Fungsi untuk memulai aplikasi dengan nama pengguna
function startAppWithName() {
    const name = elements.nameInput.value.trim();
    
    if (name) {
        appData.userName = name;
        elements.userName.textContent = name;
        elements.userAvatar.textContent = name.charAt(0).toUpperCase();
        elements.userInfo.classList.remove('hidden');
        elements.welcomeScreen.classList.add('hidden');
        elements.materialsHome.classList.remove('hidden');
        
        localStorage.setItem('edulearn_user', JSON.stringify({
            name: name,
            progress: appData.userProgress
        }));
    } else {
        showNotification('Silakan masukkan nama Anda terlebih dahulu.', 'error');
    }
}

// Fungsi logout
function logout() {
    if (appData.studyTimer) clearInterval(appData.studyTimer);
    if (appData.quizTimer) clearInterval(appData.quizTimer);
    
    localStorage.removeItem('edulearn_user');
    appData.userName = '';
    appData.userProgress = {
        completedMaterials: [],
        quizScores: {}
    };
    
    elements.userInfo.classList.add('hidden');
    elements.welcomeScreen.classList.remove('hidden');
    elements.materialsHome.classList.add('hidden');
    elements.nameInput.value = '';
    elements.timerAlert.classList.add('hidden');
    
    showPage('homePage');
    showNotification('Anda telah berhasil keluar', 'info');
}

// Fungsi untuk memuat materi
function loadMaterial(materialId) {
    const material = materials[materialId];
    
    if (material) {
        appData.currentMaterial = materialId;
        elements.materialTitle.textContent = material.title;
        elements.materialContent.innerHTML = material.content;
        startStudyTimer();
        elements.timerAlert.classList.add('hidden');
        showPage('materialsPage');
    }
}

// Fungsi untuk memulai kuis
function startQuiz() {
    const material = materials[appData.currentMaterial];
    
    if (material && material.quiz) {
        if (appData.studyTimer) {
            clearInterval(appData.studyTimer);
        }
        
        appData.currentQuestion = 0;
        appData.userAnswers = new Array(material.quiz.length).fill(null);
        appData.quizStarted = true;
        
        elements.quizTitle.textContent = `Kuis: ${material.title}`;
        elements.quizSubtitle.textContent = material.title;
        elements.totalQuestions.textContent = material.quiz.length;
        
        startQuizTimer(30);
        loadQuestion(0);
        showPage('quizPage');
    }
}

// Fungsi untuk memuat soal
function loadQuestion(questionIndex) {
    const material = materials[appData.currentMaterial];
    const question = material.quiz[questionIndex];
    
    elements.currentQuestion.textContent = questionIndex + 1;
    elements.prevQuestion.disabled = questionIndex === 0;
    elements.nextQuestion.disabled = questionIndex === material.quiz.length - 1;
    let questionHTML = `
        <div class="question">
            <h3>Soal ${questionIndex + 1}: ${question.question}</h3>
            <div class="options">
    `;
    
    question.options.forEach((option, index) => {
        const isSelected = appData.userAnswers[questionIndex] === index;
        questionHTML += `
            <div class="option ${isSelected ? 'selected' : ''}" data-option="${index}">
                <input type="radio" name="question-${questionIndex}" value="${index}" ${isSelected ? 'checked' : ''}>
                <span>${option}</span>
            </div>
        `;
    });
    
    questionHTML += `</div></div>`;
    elements.quizQuestions.innerHTML = questionHTML;
    
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const optionIndex = parseInt(this.getAttribute('data-option'));
            selectAnswer(questionIndex, optionIndex);
        });
    });
}

// Fungsi untuk memilih jawaban
function selectAnswer(questionIndex, answerIndex) {
    appData.userAnswers[questionIndex] = answerIndex;
    
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    document.querySelector(`.option[data-option="${answerIndex}"]`).classList.add('selected');
    document.querySelector(`input[name="question-${questionIndex}"][value="${answerIndex}"]`).checked = true;
}

// Fungsi untuk menampilkan hasil
function showResults() {
    if (appData.quizTimer) {
        clearInterval(appData.quizTimer);
    }
    
    const material = materials[appData.currentMaterial];
    let correctAnswers = 0;
    
    material.quiz.forEach((question, index) => {
        if (appData.userAnswers[index] === question.correctAnswer) {
            correctAnswers++;
        }
    });
    
    const percentage = Math.round((correctAnswers / material.quiz.length) * 100);
    
    elements.scoreCircle.style.setProperty('--p', `${percentage}%`);
    elements.scoreText.textContent = `${percentage}%`;
    elements.correctAnswers.textContent = correctAnswers;
    elements.totalQuestionsResult.textContent = material.quiz.length;
    elements.percentageResult.textContent = `${percentage}%`;
    
    let message = '';
    if (percentage >= 80) {
        message = 'Luar biasa! Anda menguasai materi SPLDV dengan baik.';
    } else if (percentage >= 60) {
        message = 'Bagus! Anda memahami sebagian besar materi SPLDV.';
    } else {
        message = 'Anda perlu mempelajari kembali materi SPLDV.';
    }
    
    elements.scoreMessage.textContent = message;
    saveProgress(material, percentage, correctAnswers);
    
    let correctionsHTML = '<h3>Koreksi Jawaban:</h3>';
    
    material.quiz.forEach((question, index) => {
        const userAnswer = appData.userAnswers[index];
        const isCorrect = userAnswer === question.correctAnswer;
        
        correctionsHTML += `
            <div class="correction-item ${isCorrect ? 'correct' : 'incorrect'}">
                <p><strong>Soal ${index + 1}:</strong> ${question.question}</p>
                <p><strong>Jawaban Anda:</strong> ${userAnswer !== null ? question.options[userAnswer] : 'Tidak dijawab'}</p>
                ${!isCorrect ? `<p><strong>Jawaban Benar:</strong> ${question.options[question.correctAnswer]}</p>` : ''}
                ${!isCorrect ? `<p><strong>Penjelasan:</strong> ${generateAIExplanation(material.title, question, userAnswer)}</p>` : ''}
            </div>
        `;
    });
    
    elements.corrections.innerHTML = correctionsHTML;
    showPage('resultsPage');
}

// Fungsi untuk menyimpan progress
function saveProgress(material, percentage, correctAnswers) {
    if (!appData.userProgress.completedMaterials.includes(appData.currentMaterial)) {
        appData.userProgress.completedMaterials.push(appData.currentMaterial);
    }
    
    appData.userProgress.quizScores[appData.currentMaterial] = {
        score: percentage,
        correct: correctAnswers,
        total: material.quiz.length,
        date: new Date().toLocaleDateString('id-ID')
    };
    
    const userData = JSON.parse(localStorage.getItem('edulearn_user') || '{}');
    userData.progress = appData.userProgress;
    localStorage.setItem('edulearn_user', JSON.stringify(userData));
}

// Fungsi untuk memperbarui halaman progress
function updateProgressPage() {
    const completedCount = appData.userProgress.completedMaterials.length;
    const quizCount = Object.keys(appData.userProgress.quizScores).length;
    
    let totalScore = 0;
    Object.values(appData.userProgress.quizScores).forEach(quiz => {
        totalScore += quiz.score;
    });
    const average = quizCount > 0 ? Math.round(totalScore / quizCount) : 0;
    
    elements.completedMaterials.textContent = completedCount;
    elements.averageScore.textContent = `${average}%`;
    elements.totalQuizzes.textContent = quizCount;
    
    let progressHTML = '';
    
    Object.keys(materials).forEach(materialId => {
        const material = materials[materialId];
        const quizData = appData.userProgress.quizScores[materialId];
        const isCompleted = appData.userProgress.completedMaterials.includes(materialId);
        
        progressHTML += `
            <div class="material-progress-item">
                <div class="material-progress-info">
                    <h4>${material.title}</h4>
                    <p>${material.duration} • ${material.questions} soal</p>
                </div>
                <div class="material-progress-score">
                    ${quizData ? `${quizData.score}%` : (isCompleted ? 'Selesai' : 'Belum mulai')}
                </div>
            </div>
        `;
    });
    
    elements.materialsProgress.innerHTML = progressHTML;
}

// Fungsi untuk menghasilkan penjelasan AI
function generateAIExplanation(materialTitle, question, userAnswer) {
    const explanations = {
        'Sistem Persamaan Linear Dua Variabel (SPLDV)': {
            'Khadijah membeli 3 kg apel dan 2 kg jeruk. Uang yang harus dibayarkan adalah Rp. 65.000,00. Jika diubah menjadi persamaan linier dua variabel, maka pernyataan tersebut menjadi?': 'Misal x = harga apel per kg, y = harga jeruk per kg. Maka persamaannya: 3x + 2y = 65.000',
            'Seorang siswa membeli beberapa pensil dan satu penghapus di toko alat tulis. Setiap pensil seharga Rp 1.000, dan penghapus seharga Rp 2.000. Jika total yang dibayarkan adalah Rp 6.000, dan banyak pensil serta penghapus yang dibeli merupakan bilangan cacah, berapa banyak kemungkinan kombinasi jumlah pensil dan penghapus yang dibeli siswa tersebut?': 'Misal p = jumlah pensil, h = jumlah penghapus. Persamaan: 1000p + 2000h = 6000. Karena h = 1 (satu penghapus), maka 1000p + 2000 = 6000 → 1000p = 4000 → p = 4. Jadi hanya ada 1 kombinasi: 4 pensil + 1 penghapus.',
            'Jumlah dua bilangan adalah 67 dan selisihnya 13. Jika dibuat suatu pecahan dengan pengambilannya bilangan yang kecil, maka penyebut pecahan tersebut adalah?': 'Misal bilangan besar = a, kecil = b. a + b = 67, a - b = 13. Eliminasi: 2a = 80 → a = 40, b = 27. Pecahan dengan bilangan kecil sebagai penyebut: 40/27, jadi penyebutnya 27.',
            'Harga 8 buah buku tulis dan 6 buah pensil Rp 14.400,00. Harga 6 buah buku tulis dan 5 buah pensil Rp 11.200,00. Apakah harga 5 buah buku tulis lebih mahal dari pada 7 buah pensil?': 'Misal b = harga buku, p = harga pensil. 8b + 6p = 14400, 6b + 5p = 11200. Selesaikan sistem persamaan: b = 1200, p = 800. 5b = 6000, 7p = 5600. Jadi 5 buku lebih mahal dari 7 pensil.',
            'Pertandingan bola voli antara desa A dan desa B yang diselenggarakan di lapangan bola voli dengan tiket khusus VIP telah terjual 450 tiket. Panitia menetapkan harga tiket untuk pelajar seharga Rp 20.000,00 dan harga tiket untuk orang dewasa Rp 45.000,00. Total pendapatan yang diterima penitia dari penjualan tiket tersebut adalah Rp 15.950.000,00. Jadi dari pernyataan diatas dapat disimpulkan masing-masing jumlah tiket yang terjual untuk pelajar dan orang dewasa sebanyak?': 'Misal x = tiket pelajar, y = tiket dewasa. x + y = 450, 20000x + 45000y = 15950000. Selesaikan: x = 220, y = 230.',
            'Di sebuah taman, terdapat dua jenis tanaman yaitu pohon mangga dan pohon jambu. Jumlah total pohon mangga dan pohon jambu di taman tersebut adalah 50. Jika jumlah pohon jambu adalah dua kali jumlah pohon mangga dikurangi 10, berapa banyak pohon mangga dan pohon jambu yang ada di taman tersebut?': 'Misal m = pohon mangga, j = pohon jambu. m + j = 50, j = 2m - 10. Substitusi: m + (2m - 10) = 50 → 3m = 60 → m = 20, j = 30.',
            'Di sebuah toko Amanah, terdapat dua jenis barang yaitu tas dan sepatu. Jumlah total tas dan sepatu yang ada di toko adalah 150. Jika jumlah sepatu adalah setengah jumlah tas ditambah 15, berapa banyak tas dan sepatu yang ada di toko Amanah?': 'Misal t = tas, s = sepatu. t + s = 150, s = 0.5t + 15. Substitusi: t + (0.5t + 15) = 150 → 1.5t = 135 → t = 90, s = 60.',
            'Sebuah restoran menjual dua jenis paket makanan, paket A dan paket B. Harga paket A adalah Rp 50.000 dan harga paket B adalah Rp 30.000. Jika total pendapatan dari penjualan paket A dan paket B adalah Rp 420.000 dan jumlah total paket yang terjual adalah 12, berapa banyak paket A dan paket B yang terjual?': 'Misal a = paket A, b = paket B. a + b = 12, 50000a + 30000b = 420000. Selesaikan: a = 3, b = 9.'
        }
    };
    
    return explanations[materialTitle]?.[question.question] || 'Pertanyaan ini membahas konsep penting dalam materi SPLDV. Disarankan untuk mempelajari kembali bagian terkait untuk pemahaman yang lebih baik.';
}

// Fungsi untuk menampilkan notifikasi
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    const savedUser = localStorage.getItem('edulearn_user');
    if (savedUser) {
        const userData = JSON.parse(savedUser);
        appData.userName = userData.name;
        appData.userProgress = userData.progress || appData.userProgress;
        elements.userName.textContent = appData.userName;
        elements.userAvatar.textContent = appData.userName.charAt(0).toUpperCase();
        elements.userInfo.classList.remove('hidden');
        elements.welcomeScreen.classList.add('hidden');
        elements.materialsHome.classList.remove('hidden');
    }
    
    elements.startLearning.addEventListener('click', startAppWithName);
    elements.nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            startAppWithName();
        }
    });
    
    elements.logoutBtn.addEventListener('click', logout);
    
    elements.navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(`${page}Page`);
            
            if (page === 'home' && appData.userName) {
                elements.welcomeScreen.classList.add('hidden');
                elements.materialsHome.classList.remove('hidden');
            }
        });
    });
    
    elements.materialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const materialId = this.getAttribute('data-material');
            loadMaterial(materialId);
        });
    });
    
    elements.backToMaterials.addEventListener('click', function() {
        if (appData.studyTimer) {
            clearInterval(appData.studyTimer);
        }
        showPage('homePage');
    });
    
    elements.startQuiz.addEventListener('click', startQuiz);
    elements.startQuizFromTimer.addEventListener('click', startQuiz);
    
    elements.prevQuestion.addEventListener('click', function() {
        if (appData.currentQuestion > 0) {
            appData.currentQuestion--;
            loadQuestion(appData.currentQuestion);
        }
    });
    
    elements.nextQuestion.addEventListener('click', function() {
        const material = materials[appData.currentMaterial];
        if (appData.currentQuestion < material.quiz.length - 1) {
            appData.currentQuestion++;
            loadQuestion(appData.currentQuestion);
        }
    });
    
    elements.finishQuiz.addEventListener('click', function() {
        const unanswered = appData.userAnswers.some(answer => answer === null);
        
        if (unanswered) {
            if (confirm('Masih ada soal yang belum dijawab. Yakin ingin menyelesaikan kuis?')) {
                showResults();
            }
        } else {
            showResults();
        }
    });
    
    elements.backToHome.addEventListener('click', function() {
        showPage('homePage');
    });
});

// CSS untuk notifikasi
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 10px;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        padding: 15px 20px;
        transform: translateX(400px);
        transition: transform 0.3s;
        z-index: 1000;
        border-left: 4px solid var(--primary);
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-error {
        border-left-color: var(--danger);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification i {
        font-size: 20px;
    }
    
    .notification-error i {
        color: var(--danger);
    }
`;
document.head.appendChild(notificationStyles);