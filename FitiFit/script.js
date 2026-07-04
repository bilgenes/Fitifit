// --- YEMEK VERİTABANI ---
// BURAYA KENDİ VERİTABANINI YAPIŞTIRACAKSIN
const foodDB = [

    // --- MEYVELER & SEBZELER ---
    { name: "Elma &nbsp( 1 Orta Boy )", kcal: 50, protein: 0.5, carb: 12, fat: 0 },
    { name: "Muz &nbsp( 1 Orta Boy )", kcal: 100, protein: 1, carb: 23, fat: 0 },
    { name: "Portakal &nbsp( 1 Adet )", kcal: 60, protein: 1, carb: 15, fat: 0 },
    { name: "Mandalina &nbsp( 1 Adet )", kcal: 50, protein: 0.5, carb: 12, fat: 0 },
    { name: "Çilek &nbsp( 1 Kase )", kcal: 50, protein: 1, carb: 11, fat: 0 },
    { name: "Karpuz &nbsp( 1 Dilim - Üçgen )", kcal: 60, protein: 1, carb: 14, fat: 0 },
    { name: "Kavun &nbsp( 1 Dilim )", kcal: 50, protein: 1, carb: 12, fat: 0 },
    { name: "Üzüm &nbsp( 1 Salkım )", kcal: 100, protein: 1, carb: 25, fat: 0 },
    { name: "Şeftali &nbsp( 1 Adet )", kcal: 40, protein: 1, carb: 10, fat: 0 },
    { name: "Armut &nbsp( 1 Adet )", kcal: 60, protein: 0.5, carb: 15, fat: 0 },
    { name: "Erik &nbsp( 5 Adet )", kcal: 40, protein: 0.5, carb: 9, fat: 0 },
    { name: "Kayısı &nbsp( 3 Adet )", kcal: 50, protein: 1, carb: 11, fat: 0 },
    { name: "Kiraz &nbsp( 1 Avuç )", kcal: 60, protein: 1, carb: 14, fat: 0 },
    { name: "İncir &nbsp( Taze - 1 Adet )", kcal: 50, protein: 0.5, carb: 13, fat: 0 },
    { name: "Kivi &nbsp( 1 Adet )", kcal: 40, protein: 1, carb: 9, fat: 0 },
    { name: "Salatalık &nbsp( 1 Adet )", kcal: 15, protein: 1, carb: 3, fat: 0 },
    { name: "Domates &nbsp( 1 Adet )", kcal: 20, protein: 1, carb: 4, fat: 0 },
    { name: "Havuç &nbsp( 1 Adet )", kcal: 30, protein: 0.5, carb: 7, fat: 0 },
    { name: "Haşlanmış Mısır &nbsp( 1 Koçan )", kcal: 200, protein: 5, carb: 40, fat: 2 },

    // --- İÇECEKLER ---
    { name: "Kola &nbsp( 330ml )", kcal: 140, protein: 0, carb: 35, fat: 0 },
    { name: "Fanta &nbsp( 330ml )", kcal: 150, protein: 0, carb: 38, fat: 0 },
    { name: "Ice Tea &nbsp( 330ml )", kcal: 100, protein: 0, carb: 25, fat: 0 },
    { name: "Meyve Suyu &nbsp( Bardak )", kcal: 120, protein: 0.5, carb: 28, fat: 0 },
    { name: "Ayran", kcal: 70, protein: 4, carb: 4, fat: 4 },
    { name: "Limonata", kcal: 120, protein: 0, carb: 30, fat: 0 },
    { name: "Türk Kahvesi &nbsp( Sade )", kcal: 5, protein: 0, carb: 0, fat: 0 },
    { name: "Türk Kahvesi &nbsp( Orta )", kcal: 25, protein: 0, carb: 6, fat: 0 },
    { name: "Filtre Kahve &nbsp( Sade )", kcal: 5, protein: 0, carb: 0, fat: 0 },
    { name: "Latte &nbsp( Şekersiz )", kcal: 120, protein: 6, carb: 10, fat: 6 },
    { name: "Mocha", kcal: 300, protein: 8, carb: 35, fat: 12 },
    { name: "Çay &nbsp( Şekersiz )", kcal: 0, protein: 0, carb: 0, fat: 0 },
    { name: "Çay &nbsp( 2 Şekerli )", kcal: 40, protein: 0, carb: 10, fat: 0 },
    { name: "Su", kcal: 0, protein: 0, carb: 0, fat: 0 },

    // --- MEYVE & SEBZE (DETAY) ---
    { name: "Nar &nbsp( Yarım - Ayıklanmış )", kcal: 100, protein: 2, carb: 25, fat: 0 },
    { name: "Ananas &nbsp( 1 Dilim )", kcal: 50, protein: 0.5, carb: 13, fat: 0 },
    { name: "Greyfurt &nbsp( 1 Adet )", kcal: 60, protein: 1, carb: 15, fat: 0 },
    { name: "Taze Sıkılmış Portakal Suyu", kcal: 120, protein: 2, carb: 28, fat: 0 },
    { name: "Taze Sıkılmış Nar Suyu", kcal: 150, protein: 1, carb: 35, fat: 0 },
    { name: "Marul / Roka / Yeşillik&nbsp ( Porsiyon )", kcal: 10, protein: 1, carb: 2, fat: 0 },

    // ------ KAHVALTILIKLAR ------
    { name: "Haşlanmış Yumurta &nbsp( 1 Adet )", kcal: 75, protein: 6, carb: 0.5, fat: 5 },
    { name: "Yoğurt &nbsp( 1 Kase - Tam Yağlı )", kcal: 130, protein: 7, carb: 10, fat: 7 },
    { name: "Sahanda Yumurta &nbsp( Tereyağlı )", kcal: 130, protein: 7, carb: 1, fat: 11 },
    { name: "Sucuklu Yumurta", kcal: 240, protein: 12, carb: 2, fat: 20 },
    { name: "Menemen &nbsp( Porsiyon )", kcal: 180, protein: 8, carb: 10, fat: 12 },
    { name: "Omlet &nbsp( Peynirli )", kcal: 210, protein: 14, carb: 2, fat: 16 },
    { name: "Beyaz Peynir &nbsp( Kibrit kutusu )", kcal: 90, protein: 6, carb: 1, fat: 7 },
    { name: "Kaşar Peyniri &nbsp( 1 Dilim )", kcal: 110, protein: 7, carb: 0.5, fat: 9 },
    { name: "Tulum Peyniri &nbsp( 30g )", kcal: 100, protein: 8, carb: 1, fat: 7 },
    { name: "Lor Peyniri &nbsp( 2 Kaşık )", kcal: 45, protein: 6, carb: 1.5, fat: 1 },
    { name: "Siyah Zeytin &nbsp( 5 adet )", kcal: 40, protein: 0, carb: 1, fat: 4 },
    { name: "Yeşil Zeytin &nbsp( 5 adet )", kcal: 35, protein: 0, carb: 1, fat: 3.5 },
    { name: "Bal &nbsp( 1 Tatlı Kaşığı )", kcal: 30, protein: 0, carb: 8, fat: 0 },
    { name: "Tereyağı &nbsp( 1 Tatlı Kaşığı )", kcal: 75, protein: 0, carb: 0, fat: 8 },
    { name: "Kaymak &nbsp( 1 Tatlı Kaşığı )", kcal: 60, protein: 0, carb: 1, fat: 6 },
    { name: "Reçel &nbsp( 1 Tatlı Kaşığı )", kcal: 25, protein: 0, carb: 6, fat: 0 },
    { name: "Tahin Pekmez &nbsp( 1 Kaşık )", kcal: 90, protein: 2, carb: 10, fat: 5 },
    { name: "Fıstık Ezmesi &nbsp( 1 Kaşık )", kcal: 95, protein: 4, carb: 3, fat: 8 },
    { name: "Nutella &nbsp( 1 Kaşık )", kcal: 105, protein: 1, carb: 11, fat: 6 },
    { name: "Simit &nbsp( Tam )", kcal: 320, protein: 10, carb: 55, fat: 8 },
    { name: "Poğaça &nbsp( Peynirli )", kcal: 350, protein: 9, carb: 35, fat: 20 },
    { name: "Poğaça &nbsp( Zeytinli )", kcal: 360, protein: 8, carb: 35, fat: 21 },
    { name: "Açma &nbsp( Sade )", kcal: 300, protein: 7, carb: 35, fat: 15 },
    { name: "Açma&nbsp ( Kaşarlı )", kcal: 380, protein: 10, carb: 35, fat: 22 },
    { name: "Açma&nbsp ( Zeytinli )", kcal: 360, protein: 7, carb: 35, fat: 22 },
    { name: "Açma&nbsp ( Patatesli )", kcal: 340, protein: 6, carb: 40, fat: 18 },
    { name: "Boyoz &nbsp( 1 Adet )", kcal: 400, protein: 5, carb: 40, fat: 25 },
    { name: "Börek &nbsp( Peynirli - Pors )", kcal: 320, protein: 10, carb: 35, fat: 15 },
    { name: "Börek &nbsp( Kıymalı - Pors )", kcal: 380, protein: 14, carb: 32, fat: 20 },
    { name: "Su Böreği &nbsp( 1 Dilim )", kcal: 400, protein: 10, carb: 35, fat: 22 },
    { name: "Sigara Böreği&nbsp ( 1 Adet )", kcal: 85, protein: 3, carb: 10, fat: 5 },
    { name: "Krem Peynir &nbsp( 1 Yemek Kaşığı )", kcal: 70, protein: 2, carb: 1, fat: 7 },
    { name: "Çeri Domates&nbsp ( 1 Adet )", kcal: 5, protein: 0, carb: 1, fat: 0 },
    { name: "Pişmaniye &nbsp( 1 Top )", kcal: 150, protein: 1, carb: 30, fat: 3 },
    { name: "Tahin Helva&nbsp ( 1 Dilim )", kcal: 180, protein: 4, carb: 20, fat: 10 },

    // --- YÖRESEL EKMEKLER & FIRIN DETAYLARI ---
    { name: "Beyaz Ekmek&nbsp ( 1 Dilim )", kcal: 90, protein: 3, carb: 18, fat: 1 },
    { name: "Tam Buğday &nbsp( 1 Dilim )", kcal: 65, protein: 4, carb: 12, fat: 1 },
    { name: "Çavdar Ekmeği &nbsp( 1 Dilim )", kcal: 60, protein: 3, carb: 12, fat: 1 },
    { name: "Kepekli Ekmek &nbsp( 1 Dilim )", kcal: 55, protein: 3, carb: 11, fat: 1 },
    { name: "Mısır Ekmeği &nbsp( 1 Dilim )", kcal: 180, protein: 4, carb: 30, fat: 6 },
    { name: "Trabzon Ekmeği&nbsp ( 1 Büyük Dilim )", kcal: 250, protein: 8, carb: 50, fat: 2 },
    { name: "Vakfıkebir Ekmek &nbsp( Dilim )", kcal: 250, protein: 8, carb: 52, fat: 1.5 },
    { name: "Tandır Ekmeği &nbsp( Lavaş )", kcal: 150, protein: 4, carb: 30, fat: 1 },
    { name: "Somun Ekmek&nbsp ( Köşesi/Ucu )", kcal: 150, protein: 5, carb: 30, fat: 1 },
    { name: "Alaşehir Ekmeği &nbsp( 1 Adet )", kcal: 300, protein: 10, carb: 55, fat: 3 },
    { name: "Odun Ekmeği &nbsp( 1 Dilim )", kcal: 80, protein: 3, carb: 15, fat: 1 },
    { name: "Köy Ekmeği&nbsp ( 1 Dilim )", kcal: 90, protein: 3, carb: 18, fat: 1 },
    { name: "Çavdar Ekmeği &nbsp( 1 Dilim )", kcal: 65, protein: 3, carb: 12, fat: 1 },
    { name: "Siyez Ekmeği &nbsp( 1 Dilim )", kcal: 70, protein: 4, carb: 12, fat: 1 },
    { name: "Galeta&nbsp ( Kepekli - 1 Adet )", kcal: 45, protein: 2, carb: 9, fat: 1 },
    { name: "Gevrek&nbsp ( İzmir Usulü )", kcal: 350, protein: 8, carb: 55, fat: 12 },
    { name: "Bazlama &nbsp( Yarım )", kcal: 200, protein: 6, carb: 40, fat: 2 },
    { name: "Lavaş &nbsp( 1 Adet )", kcal: 180, protein: 5, carb: 35, fat: 2 },
    { name: "Pide &nbsp( 1 Parça )", kcal: 100, protein: 3, carb: 20, fat: 1 },

    // --- SULU YEMEKLER & BAKLİYAT ---
    { name: "Kuru Fasulye &nbsp( Etli )", kcal: 320, protein: 18, carb: 25, fat: 15 },
    { name: "Kuru Fasulye &nbsp( Etsiz )", kcal: 260, protein: 14, carb: 30, fat: 8 },
    { name: "Nohut Yemeği", kcal: 280, protein: 12, carb: 35, fat: 10 },
    { name: "Mercimek Yemeği", kcal: 220, protein: 15, carb: 30, fat: 6 },
    { name: "Taze Fasulye", kcal: 150, protein: 3, carb: 10, fat: 10 },
    { name: "Ispanak Yemeği", kcal: 160, protein: 4, carb: 6, fat: 12 },
    { name: "Pırasa Yemeği", kcal: 180, protein: 3, carb: 12, fat: 12 },
    { name: "Karnıyarık", kcal: 350, protein: 12, carb: 15, fat: 25 },
    { name: "İmam Bayıldı", kcal: 280, protein: 4, carb: 15, fat: 22 },
    { name: "Türlü", kcal: 220, protein: 6, carb: 15, fat: 15 },
    { name: "Bamya", kcal: 140, protein: 4, carb: 10, fat: 10 },
    { name: "Bezelye", kcal: 250, protein: 8, carb: 25, fat: 12 },
    { name: "Patates Yemeği", kcal: 260, protein: 4, carb: 35, fat: 12 },
    { name: "Kabak Yemeği", kcal: 150, protein: 3, carb: 8, fat: 10 },
    { name: "Biber Dolması &nbsp( 1 Adet )", kcal: 200, protein: 6, carb: 25, fat: 10 },
    { name: "Yaprak Sarma &nbsp( 5 Adet )", kcal: 160, protein: 4, carb: 25, fat: 8 },
    { name: "Lahana Sarması &nbsp(3 Adet )", kcal: 200, protein: 8, carb: 20, fat: 10 },

    // --- ET TAVUK & IZGARA ---
    { name: "Izgara Köfte&nbsp ( 4 Adet )", kcal: 320, protein: 25, carb: 5, fat: 22 },
    { name: "İzmir Köfte &nbsp( Porsiyon )", kcal: 380, protein: 20, carb: 15, fat: 25 },
    { name: "Kadınbudu Köfte &nbsp( 1 Adet )", kcal: 250, protein: 10, carb: 12, fat: 18 },
    { name: "Tavuk Sote", kcal: 280, protein: 25, carb: 8, fat: 15 },
    { name: "Et Sote", kcal: 350, protein: 25, carb: 5, fat: 25 },
    { name: "Izgara Tavuk Göğsü", kcal: 165, protein: 30, carb: 0, fat: 5 },
    { name: "Tavuk Kanat &nbsp( 5 Adet )", kcal: 400, protein: 25, carb: 0, fat: 30 },
    { name: "Tavuk Schnitzel", kcal: 450, protein: 20, carb: 25, fat: 25 },
    { name: "Ciğer Tava &nbsp( Porsiyon )", kcal: 400, protein: 30, carb: 15, fat: 20 },
    { name: "Hünkar Beğendi", kcal: 500, protein: 30, carb: 15, fat: 35 },

    // --- PİLAV & MAKARNA ---
    { name: "Pirinç Pilavı", kcal: 360, protein: 5, carb: 60, fat: 10 },
    { name: "Bulgur Pilavı", kcal: 290, protein: 7, carb: 55, fat: 6 },
    { name: "Makarna &nbsp( Sade )", kcal: 300, protein: 9, carb: 60, fat: 2 },
    { name: "Makarna &nbsp( Domatesli )", kcal: 320, protein: 9, carb: 60, fat: 5 },
    { name: "Makarna &nbsp( Kıymalı )", kcal: 450, protein: 18, carb: 55, fat: 15 },
    { name: "Erişte &nbsp( Peynirli )", kcal: 350, protein: 10, carb: 45, fat: 15 },
    { name: "Mantı &nbsp( 1 Tabak )", kcal: 450, protein: 18, carb: 50, fat: 20 },

    // --- ÇORBALAR ---
    { name: "Mercimek Çorbası", kcal: 140, protein: 7, carb: 18, fat: 4 },
    { name: "Ezogelin Çorbası", kcal: 150, protein: 6, carb: 18, fat: 5 },
    { name: "Domates Çorbası", kcal: 120, protein: 2, carb: 12, fat: 7 },
    { name: "Tarhana Çorbası", kcal: 160, protein: 5, carb: 20, fat: 6 },
    { name: "Yayla Çorbası", kcal: 130, protein: 3, carb: 12, fat: 7 },
    { name: "Kelle Paça", kcal: 350, protein: 25, carb: 5, fat: 25 },
    { name: "İşkembe Çorbası", kcal: 300, protein: 20, carb: 5, fat: 20 },
    { name: "Şehriye Çorbası", kcal: 110, protein: 3, carb: 15, fat: 4 },
    { name: "Mantar Çorbası", kcal: 180, protein: 4, carb: 10, fat: 12 },

    // --- FAST FOOD & SOKAK ---
    { name: "Et Döner &nbsp( Porsiyon )", kcal: 450, protein: 35, carb: 10, fat: 30 },
    { name: "Et Döner &nbsp( Ekmek Arası )", kcal: 600, protein: 40, carb: 55, fat: 25 },
    { name: "Tavuk Döner &nbsp( Ekmek Arası )", kcal: 500, protein: 30, carb: 55, fat: 18 },
    { name: "Tavuk Döner &nbsp( Dürüm )", kcal: 450, protein: 25, carb: 45, fat: 18 },
    { name: "İskender Kebap", kcal: 850, protein: 45, carb: 60, fat: 45 },
    { name: "Lahmacun &nbsp( 1 Adet )", kcal: 380, protein: 12, carb: 40, fat: 15 },
    { name: "Kıymalı Pide", kcal: 600, protein: 20, carb: 70, fat: 25 },
    { name: "Kaşarlı Pide", kcal: 650, protein: 25, carb: 70, fat: 30 },
    { name: "Adana Kebap &nbsp( Porsiyon )", kcal: 550, protein: 30, carb: 10, fat: 45 },
    { name: "Urfa Kebap &nbsp( Porsiyon )", kcal: 500, protein: 30, carb: 10, fat: 38 },
    { name: "Çiğ Köfte Dürüm", kcal: 400, protein: 8, carb: 60, fat: 12 },
    { name: "Çiğ Köfte &nbsp( Etsiz - 1 Sıkım )", kcal: 50, protein: 1, carb: 8, fat: 1.5 },
    { name: "Çiğ Köfte&nbsp ( Porsiyon ( 100g ) )", kcal: 181, protein: 8, carb: 30, fat: 5 },
    { name: "Hamburger &nbsp( Big )", kcal: 550, protein: 25, carb: 45, fat: 30 },
    { name: "Cheeseburger", kcal: 600, protein: 28, carb: 45, fat: 35 },
    { name: "Pizza &nbsp( 1 Dilim )", kcal: 280, protein: 10, carb: 30, fat: 12 },
    { name: "Patates Kızartması &nbsp( Küçük )", kcal: 300, protein: 3, carb: 40, fat: 15 },
    { name: "Kokoreç &nbsp( Yarım Ekmek )", kcal: 600, protein: 25, carb: 50, fat: 35 },
    { name: "Midye Dolma &nbsp( 1 Adet )", kcal: 25, protein: 1, carb: 4, fat: 0.5 },
    { name: "Kumpir &nbsp( Karışık )", kcal: 700, protein: 15, carb: 80, fat: 35 },
    { name: "Kaşarlı Tost", kcal: 350, protein: 12, carb: 30, fat: 20 },
    { name: "Sucuklu Tost", kcal: 400, protein: 14, carb: 30, fat: 25 },
    { name: "Karışık Tost", kcal: 450, protein: 18, carb: 30, fat: 28 },
    { name: "Ayvalık Tostu", kcal: 650, protein: 25, carb: 50, fat: 35 },
    { name: "Patso", kcal: 550, protein: 8, carb: 70, fat: 25 },
    { name: "Gözleme &nbsp( Peynirli )", kcal: 450, protein: 12, carb: 55, fat: 20 },
    { name: "Gözleme &nbsp( Patatesli )", kcal: 420, protein: 8, carb: 65, fat: 15 },

    // --- SALATALAR ---
    { name: "Çoban Salatası", kcal: 90, protein: 2, carb: 10, fat: 5 },
    { name: "Mevsim Salatası", kcal: 80, protein: 2, carb: 8, fat: 5 },
    { name: "Sezar Salata", kcal: 350, protein: 20, carb: 10, fat: 25 },
    { name: "Ton Balıklı Salata", kcal: 300, protein: 25, carb: 10, fat: 15 },
    { name: "Piyaz", kcal: 200, protein: 8, carb: 20, fat: 10 },
    { name: "Rus Salatası", kcal: 250, protein: 5, carb: 15, fat: 20 },
    { name: "Brokoli Salatası&nbsp ( Porsiyon )", kcal: 140, protein: 5, carb: 10, fat: 10 },
    { name: "Börülce Salatası &nbsp( Porsiyon )", kcal: 200, protein: 12, carb: 25, fat: 8 },

    // --- ABUR CUBUR & ATIŞTIRMALIK ---
    { name: "Lays Klasik &nbsp( 1 Kase )", kcal: 160, protein: 2, carb: 15, fat: 10 },
    { name: "Ruffles &nbsp( 1 Kase )", kcal: 165, protein: 2, carb: 15, fat: 11 },
    { name: "Doritos &nbsp( 1 Kase )", kcal: 170, protein: 2, carb: 18, fat: 9 },
    { name: "Pringles &nbsp( 10 Adet )", kcal: 100, protein: 1, carb: 10, fat: 6 },
    { name: "Çubuk Kraker &nbsp( 1 Paket )", kcal: 140, protein: 3, carb: 25, fat: 3 },
    { name: "Oreo &nbsp( 1 Adet )", kcal: 53, protein: 0.5, carb: 8, fat: 2.5 },
    { name: "Ülker Çikolatalı Gofret", kcal: 195, protein: 2, carb: 20, fat: 11 },
    { name: "Eti Cin &nbsp( 1 Adet )", kcal: 65, protein: 0.5, carb: 12, fat: 1.5 },
    { name: "Eti Hoşbeş &nbsp( 1 Adet )", kcal: 35, protein: 0.5, carb: 5, fat: 1.5 },
    { name: "Tutku Bisküvi &nbsp( 1 Adet )", kcal: 60, protein: 0.5, carb: 8, fat: 3 },
    { name: "Halley &nbsp( 1 Adet )", kcal: 130, protein: 1, carb: 20, fat: 5 },
    { name: "Sütlü Çikolata &nbsp( 1 Kare )", kcal: 35, protein: 0.5, carb: 4, fat: 2 },
    { name: "Bitter Çikolata&nbsp ( 1 Kare )", kcal: 30, protein: 0.5, carb: 3, fat: 2.5 },
    { name: "Snickers Bar", kcal: 250, protein: 4, carb: 33, fat: 12 },
    { name: "Tadım Karışık &nbsp( Avuç )", kcal: 180, protein: 6, carb: 5, fat: 15 },
    { name: "Ay Çekirdeği &nbsp( Avuç )", kcal: 160, protein: 6, carb: 4, fat: 14 },
    { name: "Patlamış Mısır&nbsp ( Kase )", kcal: 100, protein: 3, carb: 20, fat: 1 },
    { name: "Ceviz &nbsp( 3 Tam )", kcal: 100, protein: 2, carb: 2, fat: 10 },
    { name: "Badem &nbsp( 1 Avuç )", kcal: 160, protein: 6, carb: 6, fat: 14 },
    { name: "Fındık &nbsp( 1 Avuç )", kcal: 180, protein: 4, carb: 5, fat: 17 },
    { name: "Kuru İncir &nbsp( 1 Adet )", kcal: 50, protein: 0.5, carb: 12, fat: 0 },
    { name: "Kuru Kayısı &nbsp( 1 Adet )", kcal: 25, protein: 0.5, carb: 6, fat: 0 },

    // --- TATLILAR ---
    { name: "Baklava &nbsp( 1 Dilim )", kcal: 160, protein: 2, carb: 25, fat: 8 },
    { name: "Sütlaç &nbsp( Kase )", kcal: 250, protein: 5, carb: 45, fat: 5 },
    { name: "Kazandibi", kcal: 200, protein: 4, carb: 35, fat: 5 },
    { name: "Künefe &nbsp( Porsiyon )", kcal: 450, protein: 8, carb: 50, fat: 25 },
    { name: "Profiterol &nbsp( Porsiyon )", kcal: 350, protein: 6, carb: 30, fat: 22 },
    { name: "Trileçe", kcal: 300, protein: 6, carb: 35, fat: 15 },
    { name: "Islak Kek &nbsp( Dilim )", kcal: 350, protein: 4, carb: 45, fat: 18 },
    { name: "Revani", kcal: 350, protein: 5, carb: 60, fat: 10 },
    { name: "Şekerpare &nbsp( 1 Adet )", kcal: 150, protein: 2, carb: 25, fat: 6 },
    { name: "Tulumba &nbsp( 1 Adet )", kcal: 70, protein: 0.5, carb: 12, fat: 3 },
    { name: "Dondurma &nbsp( 1 Top )", kcal: 80, protein: 2, carb: 10, fat: 4 },
    { name: "Waffle", kcal: 600, protein: 8, carb: 75, fat: 30 },
    { name: "San Sebastian Cheesecake", kcal: 400, protein: 6, carb: 35, fat: 28 },

    // --- DENİZ ÜRÜNLERİ ---
    { name: "Hamsi Tava &nbsp( Porsiyon )", kcal: 350, protein: 25, carb: 15, fat: 20 },
    { name: "Levrek Izgara", kcal: 250, protein: 35, carb: 0, fat: 12 },
    { name: "Çupra Izgara", kcal: 260, protein: 35, carb: 0, fat: 13 },
    { name: "Somon Izgara &nbsp( Dilim )", kcal: 400, protein: 30, carb: 0, fat: 25 },
    { name: "Ton Balığı &nbsp( Yağsız - 1 Kutu )", kcal: 120, protein: 26, carb: 0, fat: 1 },
    { name: "Ton Balığı &nbsp( Yağlı - 1 Kutu )", kcal: 200, protein: 20, carb: 0, fat: 13 },
    { name: "Kalamar Tava &nbsp( Porsiyon )", kcal: 300, protein: 15, carb: 15, fat: 20 },
    { name: "Karides Güveç", kcal: 250, protein: 20, carb: 5, fat: 15 },
    { name: "Midye Tava &nbsp(Şiş)", kcal: 150, protein: 8, carb: 10, fat: 8 },

    // --- EKSTRA EV YEMEKLERİ & KEBAPLAR ---
    { name: "Ali Nazik", kcal: 400, protein: 25, carb: 15, fat: 25 },
    { name: "Beyti Kebap", kcal: 850, protein: 40, carb: 55, fat: 50 },
    { name: "Patlıcan Musakka", kcal: 250, protein: 12, carb: 10, fat: 18 },
    { name: "Sulu Köfte", kcal: 280, protein: 15, carb: 20, fat: 15 },
    { name: "Orman Kebabı", kcal: 320, protein: 20, carb: 15, fat: 20 },
    { name: "Tas Kebabı", kcal: 350, protein: 25, carb: 10, fat: 22 },
    { name: "Etli Ekmek", kcal: 550, protein: 25, carb: 65, fat: 20 },
    { name: "Çökertme Kebabı", kcal: 650, protein: 35, carb: 40, fat: 35 },
    { name: "Tantuni &nbsp( Ekmek Arası )", kcal: 500, protein: 25, carb: 50, fat: 20 },
    { name: "Tantuni &nbsp( Lavaş )", kcal: 450, protein: 22, carb: 40, fat: 20 },
    { name: "Tantuni &nbsp( Yoğurtlu )", kcal: 600, protein: 28, carb: 45, fat: 35 },
    { name: "Yuvalama Çorbası", kcal: 350, protein: 15, carb: 30, fat: 18 },
    { name: "Analı Kızlı", kcal: 400, protein: 18, carb: 35, fat: 20 },
    { name: "Güveç &nbsp( Etli )", kcal: 300, protein: 22, carb: 15, fat: 15 },

    // --- EKSTRA KAHVALTILIK & HAMUR İŞİ ---
    { name: "Pancake &nbsp( 1 Adet )", kcal: 90, protein: 2, carb: 12, fat: 3 },
    { name: "Krep &nbsp( 1 Adet )", kcal: 150, protein: 4, carb: 18, fat: 6 },
    { name: "Kruvasan &nbsp( Sade )", kcal: 300, protein: 5, carb: 30, fat: 18 },
    { name: "Kruvasan &nbsp( Çikolatalı )", kcal: 400, protein: 6, carb: 40, fat: 22 },
    { name: "Mısır Gevreği &nbsp( 1 Kase - Sütlü )", kcal: 250, protein: 8, carb: 45, fat: 4 },
    { name: "Yulaf Ezmesi &nbsp( Sütlü )", kcal: 200, protein: 10, carb: 25, fat: 5 },
    { name: "Granola &nbsp( 1 Kase )", kcal: 300, protein: 8, carb: 40, fat: 12 },
    { name: "Pişi &nbsp( 1 Adet )", kcal: 150, protein: 3, carb: 20, fat: 7 },
    { name: "Katmer &nbsp( 1 Adet )", kcal: 450, protein: 5, carb: 45, fat: 28 },
    { name: "Çiğ Börek &nbsp( 1 Adet )", kcal: 250, protein: 8, carb: 20, fat: 15 },
    { name: "Biber Kızartması &nbsp( Porsiyon )", kcal: 220, protein: 3, carb: 10, fat: 20 },
    { name: "Çıtır Tavuk &nbsp( Porsiyon )", kcal: 400, protein: 25, carb: 20, fat: 25 },
    { name: "Havuç Tarator &nbsp( Porsiyon )", kcal: 180, protein: 4, carb: 12, fat: 14 },
    { name: "Cacık &nbsp( Kase )", kcal: 120, protein: 6, carb: 8, fat: 7 },
    { name: "Salça Kavurma &nbsp( Porsiyon )", kcal: 150, protein: 2, carb: 12, fat: 10 },
    { name: "Tepsi Böreği &nbsp( 1 Dilim )", kcal: 350, protein: 8, carb: 35, fat: 20 },

    // --- FAST FOOD & STREET EKLEMELER ---
    { name: "Islak Hamburger", kcal: 300, protein: 12, carb: 30, fat: 15 },
    { name: "Kumru &nbsp( Sandviç )", kcal: 550, protein: 25, carb: 45, fat: 30 },
    { name: "Nugget &nbsp( 6 Adet )", kcal: 280, protein: 15, carb: 15, fat: 18 },
    { name: "Soğan Halkası &nbsp( 6 Adet )", kcal: 250, protein: 3, carb: 25, fat: 15 },
    { name: "Tavuk Burger", kcal: 450, protein: 20, carb: 45, fat: 20 },
    { name: "Sosisli Sandviç", kcal: 400, protein: 12, carb: 35, fat: 22 },
    { name: "Kumpir &nbsp( Sade )", kcal: 300, protein: 6, carb: 45, fat: 10 },
    { name: "Sushi &nbsp( 6 Parça - California )", kcal: 250, protein: 8, carb: 35, fat: 8 },
    { name: "Noodle &nbsp( Tavuklu )", kcal: 350, protein: 12, carb: 45, fat: 12 },
    { name: "Taco &nbsp( 1 Adet )", kcal: 180, protein: 8, carb: 15, fat: 10 },

    // --- SOSLAR & YAN ÜRÜNLER ---
    { name: "Ketçap &nbsp( 1 Yk )", kcal: 20, protein: 0, carb: 5, fat: 0 },
    { name: "Mayonez &nbsp( 1 Yk )", kcal: 90, protein: 0, carb: 0, fat: 10 },
    { name: "Hardal &nbsp( 1 Tk )", kcal: 10, protein: 0.5, carb: 1, fat: 0.5 },
    { name: "Barbekü Sos &nbsp( 1 Yk )", kcal: 25, protein: 0, carb: 6, fat: 0 },
    { name: "Ranch Sos &nbsp( 1 Yk )", kcal: 70, protein: 0.5, carb: 1, fat: 7 },
    { name: "Nar Ekşisi &nbsp( 1 Tk )", kcal: 15, protein: 0, carb: 4, fat: 0 },
    { name: "Limon Suyu", kcal: 5, protein: 0, carb: 1, fat: 0 },
    { name: "Sirke", kcal: 0, protein: 0, carb: 0, fat: 0 },
    { name: "Turşu &nbsp( Kornişon 3 Adet )", kcal: 10, protein: 0, carb: 2, fat: 0 },

// --- EKSTRA TATLILAR ---
    { name: "Aşure &nbsp( Kase )", kcal: 350, protein: 8, carb: 65, fat: 6 },
    { name: "Güllaç &nbsp( 1 Dilim )", kcal: 250, protein: 6, carb: 35, fat: 10 },
    { name: "Mozaik Pasta &nbsp( 1 Dilim )", kcal: 300, protein: 4, carb: 35, fat: 16 },
    { name: "Sufle", kcal: 400, protein: 7, carb: 40, fat: 24 },
    { name: "Magnolia", kcal: 350, protein: 5, carb: 45, fat: 17 },
    { name: "Tiramisu &nbsp( 1 Dilim )", kcal: 300, protein: 5, carb: 30, fat: 18 },
    { name: "Cheesecake &nbsp( Limonlu )", kcal: 350, protein: 6, carb: 25, fat: 25 },
    { name: "Donut &nbsp( Çikolatalı )", kcal: 300, protein: 4, carb: 35, fat: 16 },
    { name: "Makaron &nbsp( 1 Adet )", kcal: 70, protein: 1, carb: 10, fat: 3 },
    { name: "Lokum &nbsp( 1 Adet )", kcal: 30, protein: 0, carb: 8, fat: 0 },
    { name: "Kabak Tatlısı &nbsp( Porsiyon )", kcal: 300, protein: 2, carb: 55, fat: 8 },
    { name: "Ayva Tatlısı", kcal: 250, protein: 1, carb: 60, fat: 0.5 },

// --- EKSTRA İÇECEKLER ---
    { name: "Süt &nbsp( Tam Yağlı - Bardak )", kcal: 120, protein: 6, carb: 9, fat: 7 },
    { name: "Süt &nbsp( Yarım Yağlı - Bardak )", kcal: 90, protein: 6, carb: 9, fat: 3 },
    { name: "Kefir &nbsp( Bardak )", kcal: 100, protein: 6, carb: 8, fat: 5 },
    { name: "Şalgam Suyu &nbsp( Bardak )", kcal: 10, protein: 0, carb: 2, fat: 0 },
    { name: "Soda &nbsp( Sade )", kcal: 0, protein: 0, carb: 0, fat: 0 },
    { name: "Soda &nbsp( Meyveli )", kcal: 45, protein: 0, carb: 11, fat: 0 },
    { name: "Enerji İçeceği &nbsp( 330ml )", kcal: 150, protein: 0, carb: 38, fat: 0 },
    { name: "Bira &nbsp( 50cl )", kcal: 220, protein: 2, carb: 15, fat: 0 },
    { name: "Şarap &nbsp( 1 Kadeh )", kcal: 85, protein: 0, carb: 3, fat: 0 },
    { name: "Rakı &nbsp( Duble )", kcal: 170, protein: 0, carb: 0, fat: 0 },
    { name: "Salep &nbsp( Fincan )", kcal: 180, protein: 5, carb: 30, fat: 4 },
    { name: "Boza&nbsp ( Bardak )", kcal: 250, protein: 4, carb: 50, fat: 2 },
    { name: "Sıcak Çikolata", kcal: 200, protein: 6, carb: 25, fat: 9 },
    { name: "Milkshake &nbsp( Çikolatalı )", kcal: 400, protein: 8, carb: 55, fat: 16 },

// --- ÇAY SAATİ & MEZELER ---
    { name: "Kısır &nbsp( 1 Tabak )", kcal: 300, protein: 5, carb: 40, fat: 12 },
    { name: "Mercimek Köftesi &nbsp( 1 Adet )", kcal: 40, protein: 2, carb: 6, fat: 1 },
    { name: "Patates Salatası &nbsp( Porsiyon )", kcal: 250, protein: 4, carb: 30, fat: 12 },
    { name: "Makarna Salatası &nbsp( Yoğurtlu )", kcal: 350, protein: 8, carb: 45, fat: 15 },
    { name: "Rus Salatası &nbsp( 1 Kaşık )", kcal: 80, protein: 2, carb: 5, fat: 6 },
    { name: "Haydari &nbsp( 1 Kaşık )", kcal: 60, protein: 2, carb: 2, fat: 5 },
    { name: "Acılı Ezme &nbsp( 1 Kaşık )", kcal: 40, protein: 1, carb: 4, fat: 2 },
    { name: "Humus &nbsp( 1 Kaşık )", kcal: 70, protein: 2, carb: 6, fat: 4 },
    { name: "Babagannuş", kcal: 150, protein: 3, carb: 10, fat: 10 },
    { name: "Şakşuka &nbsp( Porsiyon )", kcal: 250, protein: 4, carb: 15, fat: 20 },
    { name: "Fava &nbsp( Bakla Ezmesi )", kcal: 200, protein: 12, carb: 20, fat: 8 },
    { name: "Mücver &nbsp( 1 Adet )", kcal: 150, protein: 4, carb: 10, fat: 10 },
    { name: "Paçanga Böreği &nbsp( 1 Adet )", kcal: 350, protein: 12, carb: 25, fat: 22 },

    // --- DÜNYA MUTFAĞI (İTALYAN, MEKSİKA, ASYA) ---
    { name: "Lazanya &nbsp( 1 Dilim )", kcal: 600, protein: 25, carb: 40, fat: 35 },
    { name: "Risotto &nbsp( Porsiyon )", kcal: 400, protein: 10, carb: 50, fat: 18 },
    { name: "Fettuccine Alfredo", kcal: 750, protein: 20, carb: 65, fat: 45 },
    { name: "Ramen &nbsp( Tavuklu/Etli )", kcal: 500, protein: 25, carb: 60, fat: 15 },
    { name: "Falafel &nbsp( 1 Adet )", kcal: 60, protein: 2, carb: 7, fat: 3 },
    { name: "Fajita &nbsp( Tavuk - 1 Porsiyon )", kcal: 450, protein: 35, carb: 30, fat: 20 },
    { name: "Fajita &nbsp( Et - 1 Porsiyon )", kcal: 550, protein: 40, carb: 30, fat: 28 },
    { name: "Quesadilla &nbsp( Peynirli )", kcal: 600, protein: 25, carb: 40, fat: 35 },
    { name: "Burrito &nbsp( Dürüm )", kcal: 550, protein: 20, carb: 60, fat: 25 },
    { name: "Sezar Wrap", kcal: 450, protein: 25, carb: 35, fat: 22 },
    { name: "Körili Tavuk", kcal: 400, protein: 30, carb: 10, fat: 25 },

// --- FİT & SAĞLIKLI SEÇENEKLER ---
    { name: "Avokado &nbsp( Yarım )", kcal: 160, protein: 2, carb: 9, fat: 15 },
    { name: "Avokado Toast &nbsp( Yumurta ile )", kcal: 350, protein: 12, carb: 30, fat: 20 },
    { name: "Chia Pudingi", kcal: 250, protein: 8, carb: 25, fat: 12 },
    { name: "Kinoa Salatası", kcal: 300, protein: 8, carb: 40, fat: 12 },
    { name: "Smoothie Bowl &nbsp( Meyveli )", kcal: 350, protein: 5, carb: 60, fat: 10 },
    { name: "Protein Bar &nbsp( 1 Adet )", kcal: 200, protein: 20, carb: 20, fat: 5 },
    { name: "Fıstık Ezmeli Muzlu Tost", kcal: 300, protein: 8, carb: 40, fat: 12 },
    { name: "Yulaf Lapası &nbsp( Su ile )", kcal: 150, protein: 5, carb: 27, fat: 3 },
    { name: "Haşlanmış Brokoli &nbsp( Porsiyon )", kcal: 50, protein: 4, carb: 10, fat: 0 },
    { name: "Haşlanmış Karnabahar", kcal: 40, protein: 3, carb: 8, fat: 0 },
    { name: "Izgara Kabak/Patlıcan", kcal: 80, protein: 2, carb: 10, fat: 4 },
    { name: "Lor Peynirli Salata", kcal: 200, protein: 15, carb: 5, fat: 13 },

// --- PASTANE & HAMUR İŞİ EKSTRALARI ---
    { name: "Muffin / Kek &nbsp( 1 Adet )", kcal: 350, protein: 5, carb: 45, fat: 18 },
    { name: "Brownie &nbsp( 1 Dilim )", kcal: 400, protein: 5, carb: 50, fat: 20 },
    { name: "Kurabiye &nbsp( Un - 1 Adet )", kcal: 150, protein: 2, carb: 20, fat: 7 },
    { name: "Kurabiye &nbsp( Çikolatalı - 1 Adet )", kcal: 180, protein: 2, carb: 22, fat: 9 },
    { name: "Tuzlu Kurabiye &nbsp( 1 Adet )", kcal: 80, protein: 2, carb: 8, fat: 5 },
    { name: "Kandil Simidi &nbsp( 1 Adet )", kcal: 120, protein: 2, carb: 12, fat: 7 },
    { name: "Yaş Pasta &nbsp( Çikolatalı - Dilim )", kcal: 450, protein: 5, carb: 55, fat: 22 },
    { name: "Yaş Pasta &nbsp( Meyveli - Dilim )", kcal: 400, protein: 4, carb: 55, fat: 18 },
    { name: "Ekler &nbsp( 1 Adet - Küçük )", kcal: 80, protein: 2, carb: 8, fat: 5 },
    { name: "Ekler &nbsp( 1 Adet - Büyük )", kcal: 200, protein: 4, carb: 20, fat: 12 },
    { name: "Tart / Turta &nbsp( Dilim )", kcal: 350, protein: 4, carb: 45, fat: 18 },
    { name: "Pide &nbsp( Ramazan - Avuç İçi )", kcal: 100, protein: 3, carb: 20, fat: 1 },

// --- KURUYEMİŞ & ATIŞTIRMALIK EKSTRALARI ---
    { name: "Kaju &nbsp( 1 Avuç )", kcal: 170, protein: 5, carb: 9, fat: 14 },
    { name: "Antep Fıstığı &nbsp( 1 Avuç )", kcal: 170, protein: 6, carb: 8, fat: 14 },
    { name: "Kabak Çekirdeği &nbsp( 1 Avuç )", kcal: 180, protein: 9, carb: 4, fat: 15 },
    { name: "Leblebi &nbsp( Sarı - 1 Avuç )", kcal: 100, protein: 5, carb: 18, fat: 2 },
    { name: "Leblebi &nbsp( Beyaz - 1 Avuç )", kcal: 90, protein: 5, carb: 16, fat: 1 },
    { name: "Kuru Üzüm &nbsp( 1 Avuç )", kcal: 90, protein: 1, carb: 22, fat: 0 },
    { name: "Hurma &nbsp( 1 Adet )", kcal: 40, protein: 0.5, carb: 10, fat: 0 },
    { name: "Jelibon &nbsp( 1 Paket - Küçük )", kcal: 300, protein: 2, carb: 75, fat: 0 },
    { name: "Marshmallow &nbsp( 1 Adet )", kcal: 25, protein: 0, carb: 6, fat: 0 },

// --- GELENEKSEL & YÖRESEL YEMEKLER ---
    { name: "Keşkek &nbsp( Porsiyon )", kcal: 400, protein: 20, carb: 40, fat: 18 },
    { name: "Çerkez Tavuğu", kcal: 300, protein: 18, carb: 10, fat: 22 },
    { name: "Perde Pilavı", kcal: 450, protein: 15, carb: 50, fat: 20 },
    { name: "Kaburga Dolması", kcal: 600, protein: 35, carb: 40, fat: 35 },
    { name: "Mumbar Dolması", kcal: 500, protein: 20, carb: 30, fat: 35 },
    { name: "Şırdan &nbsp( 1 Adet )", kcal: 250, protein: 15, carb: 20, fat: 12 },
    { name: "Arabaşı Çorbası", kcal: 200, protein: 10, carb: 25, fat: 6 },
    { name: "Büryan Kebabı", kcal: 600, protein: 40, carb: 0, fat: 50 },
    { name: "Cağ Kebabı &nbsp( 1 Şiş )", kcal: 150, protein: 12, carb: 1, fat: 10 },

    // --- İÇECEK VARYASYONLARI ---
    { name: "Churchill &nbsp( Tuzlu Limonlu Soda )", kcal: 10, protein: 0, carb: 2, fat: 0 },
    { name: "Soya Sütü &nbsp( Bardak )", kcal: 80, protein: 7, carb: 4, fat: 4 },
    { name: "Badem Sütü &nbsp( Bardak )", kcal: 40, protein: 1, carb: 3, fat: 3 },
    { name: "Laktozsuz Süt &nbsp( Bardak )", kcal: 110, protein: 6, carb: 9, fat: 6 },
    { name: "Detoks Suyu &nbsp( Yeşil )", kcal: 30, protein: 1, carb: 6, fat: 0 },
    { name: "Sıcak Şarap &nbsp( Kadeh )", kcal: 150, protein: 0, carb: 20, fat: 0 },
    { name: "Viski &nbsp( Tek )", kcal: 250, protein: 0, carb: 0, fat: 0 },
    { name: "Votka &nbsp( Tek )", kcal: 230, protein: 0, carb: 0, fat: 0 },
    { name: "Cin Tonik", kcal: 180, protein: 0, carb: 15, fat: 0 },

// --- KIZARTMALAR & AĞIR LEZZETLER ---
    { name: "Arnavut Ciğeri &nbsp( Porsiyon )", kcal: 380, protein: 28, carb: 18, fat: 22 },
    { name: "Karışık Kızartma &nbsp( Yoğurtlu - Tabak )", kcal: 450, protein: 8, carb: 25, fat: 35 },
    { name: "Patlıcan Kızartma &nbsp( Porsiyon )", kcal: 200, protein: 2, carb: 12, fat: 16 },
    { name: "Kabak Kızartma &nbsp( Porsiyon )", kcal: 180, protein: 2, carb: 10, fat: 15 },
    { name: "Falafel Dürüm", kcal: 450, protein: 15, carb: 55, fat: 18 },
    { name: "Soğan Halkası &nbsp( 8'li )", kcal: 320, protein: 4, carb: 35, fat: 18 },
    { name: "Mozzarella Stick &nbsp( 4'lü )", kcal: 350, protein: 15, carb: 25, fat: 22 },
    { name: "Çıtır Tavuk Topları &nbsp( Porsiyon )", kcal: 400, protein: 20, carb: 30, fat: 22 },
    { name: "Kadınbudu Köfte &nbsp( 1 Adet )", kcal: 250, protein: 12, carb: 15, fat: 16 },
    { name: "İçli Köfte &nbsp( Haşlama - 1 Adet )", kcal: 150, protein: 10, carb: 18, fat: 5 },
    { name: "İçli Köfte &nbsp( Kızartma - 1 Adet )", kcal: 200, protein: 10, carb: 18, fat: 10 },

// --- ET & TAVUK DETAYLARI ---
    { name: "Sac Kavurma &nbsp( Porsiyon )", kcal: 500, protein: 35, carb: 5, fat: 38 },
    { name: "Kuzu Tandır &nbsp( Porsiyon )", kcal: 550, protein: 40, carb: 0, fat: 42 },
    { name: "Çoban Kavurma", kcal: 400, protein: 30, carb: 8, fat: 28 },
    { name: "Antrikot &nbsp( Izgara - 200g )", kcal: 450, protein: 45, carb: 0, fat: 30 },
    { name: "Bonfile &nbsp( Izgara - 200g )", kcal: 350, protein: 50, carb: 0, fat: 15 },
    { name: "Kuzu Pirzola &nbsp( 3 Kalem )", kcal: 450, protein: 35, carb: 0, fat: 34 },
    { name: "Dana Şiş &nbsp( Porsiyon )", kcal: 400, protein: 40, carb: 2, fat: 25 },
    { name: "Çöp Şiş &nbsp( Porsiyon )", kcal: 350, protein: 35, carb: 2, fat: 22 },
    { name: "Tavuk Pirzola &nbsp( 1 Adet )", kcal: 180, protein: 22, carb: 0, fat: 10 },
    { name: "Tavuk Baget &nbsp( Haşlanmış - 1 Adet )", kcal: 120, protein: 18, carb: 0, fat: 5 },
    { name: "Tavuk Baget &nbsp( Fırın/Kızarmış - 1 Adet )", kcal: 160, protein: 18, carb: 2, fat: 9 },
    { name: "Hindi Füme &nbsp( 2 Dilim )", kcal: 50, protein: 10, carb: 1, fat: 0.5 },
    { name: "Kavurma &nbsp( Şarküteri - 50g )", kcal: 150, protein: 15, carb: 0, fat: 10 },
    { name: "Pastırma &nbsp( 3 Dilim )", kcal: 50, protein: 10, carb: 0, fat: 1 },

// --- ZEYTİNYAĞLILAR & SEBZELER ---
    { name: "Zeytinyağlı Barbunya", kcal: 250, protein: 8, carb: 30, fat: 12 },
    { name: "Zeytinyağlı Enginar &nbsp( 1 Adet )", kcal: 120, protein: 3, carb: 12, fat: 7 },
    { name: "Zeytinyağlı Kereviz", kcal: 150, protein: 2, carb: 15, fat: 9 },
    { name: "Zeytinyağlı Pırasa", kcal: 180, protein: 2, carb: 18, fat: 11 },
    { name: "Kapuska &nbsp( Lahana Yemeği )", kcal: 150, protein: 5, carb: 15, fat: 8 },
    { name: "Karnabahar Yemeği &nbsp( Kıymalı )", kcal: 200, protein: 12, carb: 10, fat: 12 },
    { name: "Semizotu Yemeği", kcal: 140, protein: 4, carb: 10, fat: 9 },
    { name: "Semizotu Salatası &nbsp( Yoğurtlu )", kcal: 100, protein: 5, carb: 8, fat: 5 },
    { name: "Közlenmiş Patlıcan Salatası", kcal: 80, protein: 2, carb: 8, fat: 4 },
    { name: "Deniz Börülcesi", kcal: 120, protein: 2, carb: 5, fat: 10 },

// --- PASTANE: POĞAÇA & ÇÖREK DETAYLARI ---
    { name: "Dereotlu Poğaça&nbsp ( 1 Adet )", kcal: 250, protein: 6, carb: 25, fat: 14 },
    { name: "Kaşarlı Poğaça", kcal: 350, protein: 10, carb: 35, fat: 18 },
    { name: "Patatesli Poğaça", kcal: 300, protein: 6, carb: 40, fat: 13 },
    { name: "Sade Poğaça &nbsp( Karaköy )", kcal: 350, protein: 7, carb: 38, fat: 19 },
    { name: "Ay Çöreği", kcal: 400, protein: 8, carb: 50, fat: 18 },
    { name: "Paskalya Çöreği &nbsp( Dilim )", kcal: 250, protein: 6, carb: 35, fat: 10 },
    { name: "Tahinli Çörek", kcal: 500, protein: 10, carb: 55, fat: 28 },
    { name: "Haşhaşlı Çörek", kcal: 450, protein: 9, carb: 50, fat: 24 },
    { name: "Gül Böreği &nbsp( Patatesli )", kcal: 300, protein: 6, carb: 40, fat: 12 },
    { name: "Gül Böreği &nbsp( Ispanaklı )", kcal: 280, protein: 7, carb: 35, fat: 12 },
    { name: "Talaş Böreği", kcal: 450, protein: 12, carb: 40, fat: 26 },
    { name: "Kol Böreği &nbsp( Porsiyon )", kcal: 400, protein: 10, carb: 45, fat: 20 },
    { name: "Sarıyer Böreği &nbsp( Porsiyon )", kcal: 500, protein: 14, carb: 45, fat: 30 },

// --- KAHVE ZİNCİRİ & SOĞUK KAHVELER ---
    { name: "Americano &nbsp( Sade )", kcal: 15, protein: 0, carb: 3, fat: 0 },
    { name: "Cappuccino &nbsp( Orta Boy )", kcal: 120, protein: 6, carb: 10, fat: 6 },
    { name: "Flat White", kcal: 150, protein: 8, carb: 12, fat: 8 },
    { name: "Cortado", kcal: 80, protein: 4, carb: 6, fat: 4 },
    { name: "Macchiato &nbsp( Espresso )", kcal: 10, protein: 0, carb: 2, fat: 0 },
    { name: "Caramel Macchiato &nbsp( Orta )", kcal: 250, protein: 8, carb: 35, fat: 9 },
    { name: "White Chocolate Mocha", kcal: 400, protein: 10, carb: 50, fat: 18 },
    { name: "Filtre Kahve &nbsp( Sütlü )", kcal: 40, protein: 2, carb: 3, fat: 2 },
    { name: "Iced Americano", kcal: 15, protein: 0, carb: 3, fat: 0 },
    { name: "Iced Latte &nbsp( Şekersiz )", kcal: 100, protein: 6, carb: 9, fat: 5 },
    { name: "Frappuccino &nbsp( Karamel/Çikolata )", kcal: 450, protein: 6, carb: 65, fat: 18 },
    { name: "Cold Brew &nbsp( Sade )", kcal: 5, protein: 0, carb: 1, fat: 0 },
    { name: "Cold Brew &nbsp( Sütlü )", kcal: 35, protein: 2, carb: 3, fat: 1 },
    { name: "Chai Tea Latte", kcal: 250, protein: 6, carb: 40, fat: 7 },
    { name: "Sıcak Çikolata &nbsp( Kremalı )", kcal: 350, protein: 8, carb: 45, fat: 16 },

    // --- BURGER & GURME FAST FOOD ---
    { name: "Ev Yapımı Burger&nbsp ( 150g Et )", kcal: 500, protein: 35, carb: 30, fat: 25 },
    { name: "Steakhouse Burger", kcal: 750, protein: 45, carb: 50, fat: 40 },
    { name: "Mushroom Swiss Burger", kcal: 700, protein: 40, carb: 45, fat: 38 },
    { name: "Double Cheeseburger", kcal: 800, protein: 50, carb: 40, fat: 45 },
    { name: "Goralı Sandviç", kcal: 350, protein: 12, carb: 30, fat: 20 },
    { name: "Yengen Tost", kcal: 550, protein: 25, carb: 40, fat: 32 },
    { name: "Dilli Kaşarlı Tost", kcal: 400, protein: 20, carb: 35, fat: 20 },
    { name: "Sosisli&nbsp ( Jumbo )", kcal: 450, protein: 15, carb: 35, fat: 28 },

// --- ABUR CUBUR (SPESİFİK MARKALAR) ---
    { name: "Biskrem &nbsp( 1 Paket )", kcal: 500, protein: 5, carb: 70, fat: 22 },
    { name: "Biskrem &nbsp( 1 Adet )", kcal: 50, protein: 0.5, carb: 7, fat: 2 },
    { name: "Negro/Nero &nbsp( 1 Paket )", kcal: 450, protein: 4, carb: 65, fat: 20 },
    { name: "Negro &nbsp( 1 Adet )", kcal: 50, protein: 0.5, carb: 7, fat: 2.5 },
    { name: "Çizi &nbsp( 1 Paket )", kcal: 300, protein: 6, carb: 35, fat: 15 },
    { name: "Çubuk Kraker &nbsp( Susamlı Paket )", kcal: 250, protein: 5, carb: 40, fat: 8 },
    { name: "Hanımeller &nbsp( Fındıklı - 1 Adet )", kcal: 60, protein: 1, carb: 8, fat: 3 },
    { name: "Eti Burçak &nbsp( 1 Adet )", kcal: 45, protein: 1, carb: 7, fat: 1.5 },
    { name: "Popkek &nbsp( Limon/Çikolata )", kcal: 200, protein: 2, carb: 28, fat: 9 },
    { name: "Dankek &nbsp( Dilim )", kcal: 150, protein: 2, carb: 20, fat: 7 },
    { name: "Topkek", kcal: 180, protein: 2, carb: 25, fat: 8 },
    { name: "Laviva", kcal: 180, protein: 2, carb: 22, fat: 9 },
    { name: "Dido", kcal: 200, protein: 2, carb: 20, fat: 12 },
    { name: "Albeni", kcal: 210, protein: 2, carb: 25, fat: 11 },
    { name: "Metro", kcal: 200, protein: 2, carb: 30, fat: 8 },
    { name: "Canga", kcal: 250, protein: 5, carb: 28, fat: 14 },
    { name: "Haribo &nbsp( Küçük Paket )", kcal: 300, protein: 5, carb: 70, fat: 0 },
    { name: "Cheetos &nbsp( 1 Paket )", kcal: 400, protein: 4, carb: 50, fat: 22 },
    { name: "Ruffles &nbsp( Ketçaplı - Kase )", kcal: 165, protein: 2, carb: 16, fat: 10 },

// --- GELENEKSEL TATLILAR & DİĞERLERİ ---
    { name: "Kemalpaşa Tatlısı &nbsp( 1 Porsiyon )", kcal: 450, protein: 6, carb: 65, fat: 15 },
    { name: "Şekerpare &nbsp( Fındıklı - 1 Adet )", kcal: 160, protein: 2, carb: 25, fat: 6 },
    { name: "Kalburabastı &nbsp( 1 Adet )", kcal: 180, protein: 2, carb: 22, fat: 9 },
    { name: "Şöbiyet &nbsp( 1 Adet )", kcal: 250, protein: 3, carb: 30, fat: 12 },
    { name: "Fıstıklı Sarma &nbsp( 1 Adet )", kcal: 200, protein: 4, carb: 20, fat: 10 },
    { name: "Halka Tatlısı &nbsp( 1 Adet )", kcal: 300, protein: 2, carb: 45, fat: 12 },
    { name: "Tavuk Göğsü", kcal: 250, protein: 5, carb: 40, fat: 6 },
    { name: "Keşkül", kcal: 280, protein: 6, carb: 35, fat: 12 },
    { name: "Supangle", kcal: 300, protein: 5, carb: 40, fat: 10 },
    { name: "Un Helvası &nbsp( 2 Kaşık )", kcal: 150, protein: 1, carb: 20, fat: 7 },
    { name: "İrmik Helvası &nbsp( 2 Kaşık )", kcal: 180, protein: 2, carb: 25, fat: 7 },
    { name: "Dondurmalı İrmik Helvası", kcal: 350, protein: 5, carb: 50, fat: 12 },
    { name: "Kabak Tatlısı &nbsp( Tahinli/Cevizli )", kcal: 400, protein: 6, carb: 55, fat: 18 },
    { name: "Süt Mısır &nbsp( Bardak )", kcal: 200, protein: 6, carb: 40, fat: 2 },

// --- MAKARNA & PRATİK EV YEMEKLERİ ---
    { name: "Salçalı Makarna", kcal: 350, protein: 10, carb: 65, fat: 5 },
    { name: "Yoğurtlu Makarna", kcal: 380, protein: 12, carb: 60, fat: 8 },
    { name: "Peynirli Makarna &nbsp( Beyaz Peynir )", kcal: 350, protein: 14, carb: 55, fat: 10 },
    { name: "Fırın Makarna &nbsp( Dilim )", kcal: 450, protein: 18, carb: 50, fat: 18 },
    { name: "Kuskus Pilavı", kcal: 300, protein: 6, carb: 55, fat: 5 },
    { name: "Arpa Şehriye Pilavı", kcal: 320, protein: 6, carb: 58, fat: 6 },
    { name: "Yumurtalı Ekmek &nbsp( 1 Dilim )", kcal: 250, protein: 8, carb: 25, fat: 12 },
    { name: "Soğuk Sandviç &nbsp( Kaşar-Salam )", kcal: 300, protein: 12, carb: 30, fat: 14 },
    { name: "Ton Balıklı Sandviç", kcal: 350, protein: 20, carb: 35, fat: 12 },

// --- HAŞLAMALAR (ET & TAVUK & SEBZE) ---
    { name: "Tavuk Haşlama &nbsp( Sebzeli - Suyuna )", kcal: 250, protein: 25, carb: 10, fat: 10 },
    { name: "Et Haşlama &nbsp( Sebzeli )", kcal: 320, protein: 30, carb: 12, fat: 15 },
    { name: "Haşlanmış Tavuk Göğsü &nbsp( Sade )", kcal: 120, protein: 26, carb: 0, fat: 1 },
    { name: "Haşlanmış Patates &nbsp( 1 Adet )", kcal: 100, protein: 2, carb: 23, fat: 0 },
    { name: "Haşlanmış Brokoli/Karnabahar &nbsp( Tabağı )", kcal: 60, protein: 4, carb: 10, fat: 0 },
    { name: "Buharda Sebze Tabağı", kcal: 80, protein: 3, carb: 15, fat: 0 },

    // --- YÖRESEL KAHVALTI & SICAKLAR ---
    { name: "Kuymak / Muhlama", kcal: 450, protein: 15, carb: 15, fat: 35 },
    { name: "Mıhlama", kcal: 450, protein: 15, carb: 15, fat: 35 },
    { name: "Çakallı Menemeni", kcal: 300, protein: 12, carb: 10, fat: 22 },
    { name: "Sucuklu Yumurta &nbsp( Ekmek Banmalık )", kcal: 350, protein: 15, carb: 5, fat: 30 },
    { name: "Pastırmalı Yumurta", kcal: 320, protein: 18, carb: 2, fat: 25 },
    { name: "Kavurmalı Yumurta", kcal: 400, protein: 25, carb: 2, fat: 30 },
    { name: "Patatesli Yumurta", kcal: 280, protein: 10, carb: 20, fat: 16 },
    { name: "Ispanaklı Yumurta", kcal: 200, protein: 12, carb: 5, fat: 14 },

// --- MARKET ABUR CUBUR (EKSİK KLASİKLER) ---
    { name: "Eti Puf &nbsp( 1 Adet )", kcal: 80, protein: 0.5, carb: 15, fat: 2 },
    { name: "Çokoprens &nbsp( 1 Adet )", kcal: 120, protein: 1, carb: 18, fat: 5 },
    { name: "Eti Karam Gurme", kcal: 250, protein: 3, carb: 30, fat: 13 },
    { name: "Browni Intense", kcal: 220, protein: 2, carb: 25, fat: 12 },
    { name: "Tadelle", kcal: 180, protein: 3, carb: 20, fat: 10 },
    { name: "Ülker Çikolatalı Gofret &nbsp( XL )", kcal: 280, protein: 3, carb: 35, fat: 15 },
    { name: "Alpella Harby", kcal: 150, protein: 2, carb: 20, fat: 7 },
    { name: "Gong &nbsp( Mısırlı/Peynirli - Paket )", kcal: 300, protein: 4, carb: 45, fat: 10 },
    { name: "Altınbaşak / Form Bisküvi &nbsp( Paket )", kcal: 180, protein: 4, carb: 30, fat: 5 },
    { name: "Kraker &nbsp( Balık / Susamlı )", kcal: 200, protein: 4, carb: 30, fat: 8 },
    { name: "Pötibör Bisküvi &nbsp( 5 Adet )", kcal: 150, protein: 2, carb: 25, fat: 4 },
    { name: "Bebe Bisküvisi &nbsp( 1 Kase - Sütlü )", kcal: 350, protein: 8, carb: 50, fat: 10 },

// --- EKMEK ARASI & BÜFE LEZZETLERİ ---
    { name: "Patso &nbsp( Sosisli & Patatesli )", kcal: 600, protein: 15, carb: 75, fat: 25 },
    { name: "Kumru &nbsp( İzmir - Bol Malzeme )", kcal: 650, protein: 25, carb: 50, fat: 35 },
    { name: "Ayvalık Tostu &nbsp( Full Karışık )", kcal: 700, protein: 25, carb: 55, fat: 40 },
    { name: "Bazlama Tost", kcal: 500, protein: 18, carb: 60, fat: 20 },
    { name: "Köfte Ekmek &nbsp( Sokak Usulü )", kcal: 550, protein: 25, carb: 60, fat: 20 },
    { name: "Sucuk Ekmek &nbsp( Yarım )", kcal: 500, protein: 20, carb: 50, fat: 25 },
    { name: "Kokoreç &nbsp( Çeyrek )", kcal: 350, protein: 15, carb: 30, fat: 20 },
    { name: "Midye &nbsp( 10'lu Paket )", kcal: 250, protein: 8, carb: 35, fat: 5 },

// --- KAHVE & İÇECEK (MARKET & HAZIR) ---
    { name: "Nescafe 3ü1 Arada", kcal: 75, protein: 0.5, carb: 12, fat: 2 },
    { name: "Nescafe 2si1 Arada", kcal: 50, protein: 0.5, carb: 8, fat: 1.5 },
    { name: "Sıcak Çikolata &nbsp( Hazır Paket )", kcal: 100, protein: 1, carb: 18, fat: 2 },
    { name: "Sahlep &nbsp( Hazır Paket )", kcal: 150, protein: 2, carb: 25, fat: 3 },
    { name: "Gazoz &nbsp( Uludağ/Niğde/Çamlıca )", kcal: 120, protein: 0, carb: 30, fat: 0 },
    { name: "Maden Suyu &nbsp( Limonlu/Elmalı )", kcal: 40, protein: 0, carb: 10, fat: 0 },
    { name: "Ice Tea &nbsp( Kutu 330ml )", kcal: 110, protein: 0, carb: 27, fat: 0 },
    { name: "Meyveli Soda", kcal: 50, protein: 0, carb: 12, fat: 0 },
    { name: "Boza &nbsp( Leblebili )", kcal: 300, protein: 5, carb: 55, fat: 3 },

// --- EV YAPIMI TATLILAR & HAMUR İŞİ ---
    { name: "Puding &nbsp( Kakaolu - Kase )", kcal: 200, protein: 4, carb: 35, fat: 5 },
    { name: "Muhallebi", kcal: 250, protein: 5, carb: 40, fat: 6 },
    { name: "Supangle &nbsp( Pastane Usulü )", kcal: 300, protein: 5, carb: 45, fat: 10 },
    { name: "Un Kurabiyesi &nbsp( 1 Adet )", kcal: 180, protein: 2, carb: 20, fat: 10 },
    { name: "Elmalı Kurabiye", kcal: 150, protein: 2, carb: 22, fat: 6 },
    { name: "Tuzlu Çubuk &nbsp( Pastane )", kcal: 100, protein: 2, carb: 10, fat: 6 },
    { name: "Galeta &nbsp( 1 Adet )", kcal: 50, protein: 1.5, carb: 10, fat: 0.5 },

// --- SOSLAR & DİĞER ---
    { name: "Sarımsaklı Mayonez", kcal: 100, protein: 0, carb: 1, fat: 11 },
    { name: "Buffalo Sos", kcal: 50, protein: 0, carb: 2, fat: 4 },
    { name: "Acı Sos &nbsp( Sriracha vb. )", kcal: 15, protein: 0, carb: 3, fat: 0 },
    { name: "Pesto Sos &nbsp( 1 Tatlı Kaşığı )", kcal: 40, protein: 1, carb: 1, fat: 4 },

// --- SOKAK PİLAVCISI & ESNAF KLASİKLERİ ---
    { name: "Nohutlu Pilav &nbsp( Sade )", kcal: 350, protein: 8, carb: 65, fat: 5 },
    { name: "Tavuklu Pilav &nbsp( Sokak Usulü )", kcal: 450, protein: 20, carb: 65, fat: 10 },
    { name: "Ciğerli Pilav", kcal: 500, protein: 25, carb: 60, fat: 15 },
    { name: "Kuru Fasulye - Pilav &nbsp( Karışık )", kcal: 550, protein: 15, carb: 80, fat: 15 },
    { name: "Az Çorba - Az Pilav", kcal: 300, protein: 8, carb: 50, fat: 5 },
    { name: "Yarım Ekmek Tavuk Döner", kcal: 550, protein: 25, carb: 65, fat: 18 },
    { name: "Yarım Ekmek Köfte", kcal: 600, protein: 30, carb: 65, fat: 22 },

    // --- HAZIR YEMEKLER & NOODLE (ÖĞRENCİ DOSTU) ---
    { name: "Hazır Noodle &nbsp( Paket - Tavuk/Körili )", kcal: 380, protein: 8, carb: 55, fat: 15 },
    { name: "Hazır Noodle &nbsp( Bardak )", kcal: 300, protein: 6, carb: 40, fat: 12 },
    { name: "Hazır Çorba &nbsp( Kremalı Tavuk/Mantar )", kcal: 80, protein: 2, carb: 12, fat: 3 },
    { name: "Dondurulmuş Pizza&nbsp ( Karışık - 1 Adet )", kcal: 800, protein: 30, carb: 85, fat: 35 },
    { name: "Ton Balığı&nbsp ( Salata İçin Light )", kcal: 100, protein: 24, carb: 0, fat: 1 },
    { name: "Konserve Mısır&nbsp ( Küçük Kutu )", kcal: 140, protein: 4, carb: 28, fat: 1 },

// --- MARKA DONDURMALAR & YAZLIK ---
    { name: "Magnum &nbsp( Badem/Classic )", kcal: 280, protein: 4, carb: 25, fat: 19 },
    { name: "Magnum &nbsp( Double )", kcal: 350, protein: 4, carb: 32, fat: 22 },
    { name: "Cornetto &nbsp( Disc/Classic )", kcal: 250, protein: 3, carb: 30, fat: 13 },
    { name: "Nogger &nbsp( Sandviç )", kcal: 180, protein: 3, carb: 25, fat: 8 },
    { name: "Meybuz / Buz Parmak", kcal: 40, protein: 0, carb: 10, fat: 0 },
    { name: "Kağıt Helva Arası Dondurma", kcal: 350, protein: 5, carb: 55, fat: 12 },
    { name: "Maraş Dondurması&nbsp ( Dilim )", kcal: 150, protein: 4, carb: 20, fat: 6 },

// --- CİPS & KURUYEMİŞ DETAYLARI ---
    { name: "Lays Fırından &nbsp( Daha az yağlı )", kcal: 130, protein: 2, carb: 22, fat: 4 },
    { name: "Pringles &nbsp( Yarım Kutu )", kcal: 500, protein: 4, carb: 50, fat: 32 },
    { name: "Soslu Fıstık &nbsp( Cips Fıstık - Avuç )", kcal: 180, protein: 6, carb: 10, fat: 12 },
    { name: "Soslu Mısır &nbsp( Avuç )", kcal: 150, protein: 3, carb: 20, fat: 6 },
    { name: "Beyaz Leblebi &nbsp( Diyet Dostu - Avuç )", kcal: 70, protein: 4, carb: 12, fat: 1 },
    { name: "Kuru Dut &nbsp( Avuç )", kcal: 80, protein: 1, carb: 20, fat: 0 },

// --- KAHVALTI EKSTRALARI ---
    { name: "Bal - Kaymak&nbsp ( Karışık - 1 Kaşık )", kcal: 100, protein: 0, carb: 12, fat: 6 },
    { name: "Çikolatalı Ekmek &nbsp( 1 Dilim Sürülmüş )", kcal: 200, protein: 4, carb: 30, fat: 8 },
    { name: "Hellim Peyniri &nbsp( Kızarmış - 3 Dilim )", kcal: 250, protein: 18, carb: 2, fat: 20 },
    { name: "Sigara Böreği &nbsp( Fırında/Az Yağlı )", kcal: 120, protein: 4, carb: 15, fat: 5 },
    { name: "Patates Kızartması &nbsp( Ev Yapımı - Tabak )", kcal: 400, protein: 5, carb: 55, fat: 18 },

// --- EKSTRA SOSLAR & YAĞLAR ---
    { name: "Zeytinyağı &nbsp( 1 Yemek Kaşığı - Salata için )", kcal: 120, protein: 0, carb: 0, fat: 14 },
    { name: "Tereyağı &nbsp( Eritilmiş - İskender vb. üstüne )", kcal: 100, protein: 0, carb: 0, fat: 11 },
    { name: "Sarımsaklı Yoğurt&nbsp ( Kase )", kcal: 100, protein: 5, carb: 8, fat: 6 },
    { name: "Acı Sos / Şehriye Sosu", kcal: 20, protein: 0, carb: 4, fat: 0 },

// --- ESNAF LOKANTASI & FIRIN YEMEKLERİ ---
    { name: "Rosto Köfte &nbsp( Püre ile )", kcal: 450, protein: 25, carb: 30, fat: 25 },
    { name: "Hasanpaşa Köftesi", kcal: 400, protein: 22, carb: 25, fat: 22 },
    { name: "Dalyan Köfte", kcal: 350, protein: 22, carb: 15, fat: 20 },
    { name: "Piliç Topkapı &nbsp( İç Pilavlı )", kcal: 500, protein: 35, carb: 30, fat: 25 },
    { name: "İslim Kebabı &nbsp( Kürdan Kebabı )", kcal: 300, protein: 18, carb: 8, fat: 22 },
    { name: "Elbasan Tava", kcal: 450, protein: 30, carb: 15, fat: 30 },
    { name: "Macar Kebabı", kcal: 380, protein: 25, carb: 20, fat: 20 },
    { name: "Tepsi Kebabı", kcal: 500, protein: 30, carb: 10, fat: 35 },
    { name: "Kağıt Kebabı", kcal: 450, protein: 28, carb: 10, fat: 32 },
    { name: "Patlıcan Kebabı &nbsp( Şiş )", kcal: 600, protein: 25, carb: 15, fat: 45 },

// --- DÜRÜM & SOKAK LEZZETLERİ (DETAY) ---
    { name: "Adana Dürüm &nbsp( Tek Lavaş )", kcal: 600, protein: 25, carb: 50, fat: 30 },
    { name: "Adana Dürüm&nbsp ( Çift Lavaş )", kcal: 750, protein: 30, carb: 80, fat: 35 },
    { name: "Urfa Dürüm", kcal: 580, protein: 25, carb: 50, fat: 28 },
    { name: "Ciğer Şiş Dürüm", kcal: 550, protein: 30, carb: 50, fat: 25 },
    { name: "Çöp Şiş Dürüm", kcal: 500, protein: 28, carb: 45, fat: 22 },
    { name: "Tost &nbsp( Kavurmalı - Kaşarlı )", kcal: 600, protein: 25, carb: 45, fat: 35 },
    { name: "Yengen &nbsp( Sucuk, Salam, Kaşar, Sos )", kcal: 650, protein: 25, carb: 45, fat: 40 },
    { name: "Bazlama Tost &nbsp( Beyaz Peynir - Domates )", kcal: 450, protein: 15, carb: 50, fat: 20 },

    // --- BALIK SOFRASI & MEZELER (RAKI MASASI) ---
    { name: "Tereyağlı Karides &nbsp( Güveç )", kcal: 350, protein: 20, carb: 2, fat: 28 },
    { name: "Kalamar &nbsp( Izgara )", kcal: 200, protein: 15, carb: 5, fat: 12 },
    { name: "Ahtapot Salatası", kcal: 180, protein: 25, carb: 5, fat: 5 },
    { name: "Girit Ezmesi", kcal: 250, protein: 8, carb: 5, fat: 22 },
    { name: "Atom &nbsp( Acılı Yoğurtlu Meze )", kcal: 200, protein: 5, carb: 8, fat: 16 },
    { name: "Köpoğlu &nbsp( Patlıcanlı Yoğurt )", kcal: 220, protein: 4, carb: 12, fat: 18 },
    { name: "Topik", kcal: 300, protein: 8, carb: 25, fat: 18 },
    { name: "Lakerda &nbsp( 1 Dilim )", kcal: 150, protein: 15, carb: 0, fat: 10 },
    { name: "Kavun & Beyaz Peynir Tabağı", kcal: 250, protein: 8, carb: 25, fat: 12 },

// --- BÖREKÇİ & HAMUR İŞİ (DEVAM) ---
    { name: "Küt Böreği &nbsp( Pudra Şekerli - Porsiyon )", kcal: 500, protein: 6, carb: 65, fat: 24 },
    { name: "Talaş Böreği", kcal: 450, protein: 12, carb: 40, fat: 26 },
    { name: "Avcı Böreği", kcal: 300, protein: 10, carb: 25, fat: 18 },
    { name: "Çatal &nbsp( Pastane )", kcal: 350, protein: 6, carb: 40, fat: 18 },
    { name: "Tuzlu Kuru Pasta &nbsp( 1 Adet )", kcal: 60, protein: 1, carb: 6, fat: 4 },
    { name: "Tatlı Kuru Pasta &nbsp( 1 Adet )", kcal: 70, protein: 1, carb: 9, fat: 4 },
    { name: "Mekik&nbsp ( 1 Adet )", kcal: 250, protein: 4, carb: 25, fat: 15 },
    { name: "Acıbadem Kurabiyesi&nbsp ( 1 Adet )", kcal: 150, protein: 3, carb: 20, fat: 7 },
    { name: "Un Kurabiyesi &nbsp( 1 Adet )", kcal: 180, protein: 2, carb: 22, fat: 10 },

// --- DÜNYA MUTFAĞI (FANCY & CAFE) ---
    { name: "Cordon Bleu &nbsp( Tavuk )", kcal: 550, protein: 35, carb: 20, fat: 30 },
    { name: "Schnitzel &nbsp( Viyana Usulü - Büyük )", kcal: 700, protein: 35, carb: 45, fat: 35 },
    { name: "Steak Tartar", kcal: 400, protein: 35, carb: 2, fat: 25 },
    { name: "Kiş ( Ispanaklı/Peynirli - Dilim )", kcal: 350, protein: 10, carb: 25, fat: 25 },
    { name: "Hellim Salatası", kcal: 350, protein: 18, carb: 10, fat: 28 },
    { name: "Çıtır Tavuk Salatası", kcal: 450, protein: 25, carb: 20, fat: 25 },
    { name: "Mac & Cheese &nbsp( Peynirli Makarna )", kcal: 600, protein: 20, carb: 60, fat: 30 },
    { name: "Nachos &nbsp( Peynir Soslu )", kcal: 550, protein: 10, carb: 60, fat: 30 },

// --- SPORCU & FİTNESS ---
    { name: "Protein Shake &nbsp( Su ile - 1 Ölçek )", kcal: 120, protein: 24, carb: 2, fat: 1 },
    { name: "Protein Shake &nbsp( Süt ile - 1 Ölçek )", kcal: 250, protein: 32, carb: 14, fat: 6 },
    { name: "Pirinç Unu Maması&nbsp ( Cream of Rice )", kcal: 200, protein: 4, carb: 42, fat: 1 },
    { name: "Yer Fıstığı Ezmesi&nbsp ( Şekersiz - 1 Kaşık )", kcal: 90, protein: 4, carb: 3, fat: 8 },
    { name: "Yumurta Beyazı &nbsp( 1 Adet )", kcal: 15, protein: 3.5, carb: 0, fat: 0 },
    { name: "BCAA / Kreatin &nbsp( Aromalı )", kcal: 10, protein: 2, carb: 0, fat: 0 },

// --- BİTKİ ÇAYLARI & SAĞLIKLI İÇECEKLER ---
    { name: "Yeşil Çay &nbsp( Sade )", kcal: 0, protein: 0, carb: 0, fat: 0 },
    { name: "Adaçayı", kcal: 0, protein: 0, carb: 0, fat: 0 },
    { name: "Ihlamur", kcal: 0, protein: 0, carb: 0, fat: 0 },
    { name: "Rezene Çayı", kcal: 0, protein: 0, carb: 0, fat: 0 },
    { name: "Turşu Suyu &nbsp( Bardak )", kcal: 30, protein: 0, carb: 5, fat: 0 },
    { name: "Atom &nbsp( Ballı Muzlu Süt )", kcal: 400, protein: 10, carb: 65, fat: 12 },

// --- YÖRESEL TATLILAR (AZ BİLİNENLER) ---
    { name: "Laz Böreği &nbsp( Tatlı )", kcal: 400, protein: 6, carb: 50, fat: 20 },
    { name: "Höşmerim", kcal: 350, protein: 8, carb: 45, fat: 15 },
    { name: "Zerde", kcal: 200, protein: 2, carb: 45, fat: 0.5 },
    { name: "Pepeçura", kcal: 250, protein: 1, carb: 60, fat: 0 },
    { name: "Nevzine", kcal: 450, protein: 6, carb: 45, fat: 28 },
    { name: "Sütlü Nuriye &nbsp( Dilim )", kcal: 350, protein: 5, carb: 50, fat: 15 },
    { name: "Vezir Parmağı", kcal: 150, protein: 2, carb: 25, fat: 6 },
    { name: "Hanım Göbeği", kcal: 200, protein: 3, carb: 35, fat: 8 },

// --- SİNEMA & EĞLENCE ---
    { name: "Sinema Mısırı &nbsp( Küçük Boy )", kcal: 400, protein: 4, carb: 45, fat: 22 },
    { name: "Sinema Mısırı &nbsp( Orta Boy )", kcal: 650, protein: 7, carb: 75, fat: 35 },
    { name: "Sinema Mısırı &nbsp( Büyük Boy/Kova )", kcal: 1200, protein: 14, carb: 140, fat: 70 },
    { name: "Nachos  &nbsp( Sinema Usulü - Peynir Soslu )", kcal: 800, protein: 12, carb: 80, fat: 45 },
    { name: "Pamuk Şeker", kcal: 200, protein: 0, carb: 50, fat: 0 },
    { name: "Elma Şekeri", kcal: 300, protein: 0.5, carb: 75, fat: 0.5 },
    { name: "Kağıt Helva", kcal: 150, protein: 2, carb: 30, fat: 3 },
    { name: "Macun Şekeri &nbsp( Osmanlı Macunu )", kcal: 150, protein: 0, carb: 38, fat: 0 },

];

// --- APP SETUP ---
let profile = JSON.parse(localStorage.getItem('profile')) || {
    weight: 75, target: 2000, gender: 'male', age: 25, height: 175, activity: 1.2,
    targetPro: 100, targetCarb: 250, targetFat: 65
};
let logs = JSON.parse(localStorage.getItem('logs')) || {};
// --- TARİH AYARI (YEREL SAAT DÜZELTMESİ) ---
// UTC yerine telefonun kendi yerel saatini kullanıyoruz.
// Böylece gece 12:00 olduğunda gün anında değişir.
const now = new Date();
const year = now.getFullYear();
const month = String(now.getMonth() + 1).padStart(2, '0'); // Aylar 0'dan başlar, 1 ekledik
const day = String(now.getDate()).padStart(2, '0');
let currentDate = `${year}-${month}-${day}`;
let tempFood = null;
let portionMult = 1.0;
let currentStatsMode = 'daily';

// Onay işlemleri için geçici değişken
let pendingAction = null;

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('statsDateInput').value = currentDate;
    loadProfileUI();
    initSearch();
    renderDashboard(currentDate);
    renderRandomSuggestion(); // Sayfa açılınca bir tane öneri göster

    // Özel Alert "Tamam" butonu dinleyicisi
    document.getElementById('btnAlertOk').addEventListener('click', function() {
        if (pendingAction) {
            pendingAction(); // Onay fonksiyonunu çalıştır
            pendingAction = null;
        }
        closeModal('customAlert');
    });
});

function loadProfileUI() {
    document.getElementById('inpWeight').value = profile.weight;
    document.getElementById('inpTarget').value = profile.target;
    if(document.getElementById('calcGender')) {
        document.getElementById('calcGender').value = profile.gender;
        document.getElementById('calcAge').value = profile.age;
        document.getElementById('calcHeight').value = profile.height;
        document.getElementById('calcActivity').value = profile.activity;
    }
}

// --- NAV ---
function navTo(pageId, btn) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active-page'));
    document.getElementById('page-' + pageId).classList.add('active-page');
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (pageId === 'stats') setStatsPeriod('daily', document.querySelector('.tab-btn'));
}

// --- DASHBOARD ---
function renderDashboard(date) {
    const dayLogs = logs[date] || [];
    let totalKcal = 0;

    let totalPro = 0; let totalCarb = 0; let totalFat = 0;

    const cats = { 'Kahvaltı': [], 'Öğle': [], 'Akşam': [], 'Ara': [] };
    const catTotals = { 'Kahvaltı': 0, 'Öğle': 0, 'Akşam': 0, 'Ara': 0 };

    dayLogs.forEach((item, idx) => {
        const c = item.meal || 'Ara';
        const targetCat = cats[c] ? c : 'Ara';
        item.idx = idx;
        cats[targetCat].push(item);
        catTotals[targetCat] += parseInt(item.kcal);
        totalKcal += parseInt(item.kcal);

        if(item.protein) totalPro += parseFloat(item.protein);
        if(item.carb) totalCarb += parseFloat(item.carb);
        if(item.fat) totalFat += parseFloat(item.fat);
    });

    const remaining = profile.target - totalKcal;
    document.getElementById('txtTaken').innerText = totalKcal;
    document.getElementById('txtTarget').innerText = profile.target;
    document.getElementById('txtRemaining').innerText = Math.abs(remaining);

    const circle = document.getElementById('progressRing');
    const circum = circle.r.baseVal.value * 2 * Math.PI;
    circle.style.strokeDasharray = `${circum} ${circum}`;
    const percent = Math.min((totalKcal / profile.target), 1);
    const offset = profile.target > 0 ? circum - (percent * circum) : circum;
    circle.style.strokeDashoffset = offset;

    const statusBox = document.getElementById('statusMessage');
    statusBox.className = 'status-badge';
    if (remaining > 300) {
        statusBox.innerText = "Yiyebilirsin ✅"; statusBox.style.color = '#00b894'; statusBox.style.background = 'rgba(0,184,148,0.2)';
    } else if (remaining > 0) {
        statusBox.innerText = "Dikkat et ⚠️"; statusBox.style.color = '#fdcb6e'; statusBox.style.background = 'rgba(253,203,110,0.2)';
    } else {
        statusBox.innerText = "Aştın ⛔"; statusBox.style.color = '#ff7675'; statusBox.style.background = 'rgba(255,118,117,0.2)';
    }

    updateMacroBar('Pro', totalPro, profile.targetPro || 100);
    updateMacroBar('Carb', totalCarb, profile.targetCarb || 250);
    updateMacroBar('Fat', totalFat, profile.targetFat || 65);

    const streak = calculateStreak();
    document.getElementById('txtStreak').innerText = streak;

    const idMap = { 'Kahvaltı': 'kahvalti', 'Öğle': 'ogle', 'Akşam': 'aksam', 'Ara': 'ara' };
    Object.keys(cats).forEach(cat => {
        const listDiv = document.getElementById(`list-${idMap[cat]}`);
        listDiv.innerHTML = '';
        document.getElementById(`total-${idMap[cat]}`).innerHTML = `<span class="header-badge">${catTotals[cat]} kcal</span>`;

        if (cats[cat].length === 0) {
            listDiv.innerHTML = '<div class="empty-meal-state">Boş</div>';
        } else {
            cats[cat].forEach(item => {
                let macroInfo = '';
                if(item.protein || item.carb) {
                    macroInfo = `<span style="font-size:0.7rem; color:#aaa; display:block;">P:${item.protein||0} K:${item.carb||0} Y:${item.fat||0}</span>`;
                }
                listDiv.innerHTML += `
                    <div class="meal-row fade-in">
                        <div class="meal-icon-wrapper"><i class="fas fa-utensils"></i></div>
                        <div class="meal-info">
                            <div class="meal-name">${item.name}</div>
                            ${macroInfo}
                            <div class="meal-cal">${item.kcal} kcal</div>
                        </div>
                        <button class="del-btn-fancy" onclick="deleteMeal('${date}', ${item.idx})"><i class="fas fa-times"></i></button>
                    </div>`;
            });
        }
    });
}

function calculateStreak() {
    let streak = 0;
    for (let i = 1; i < 365; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = logs[dateStr];

        if (!dayLogs || dayLogs.length === 0) break;

        const total = dayLogs.reduce((a, b) => a + b.kcal, 0);
        if (total > 0 && total <= profile.target) {
            streak++;
        } else {
            break;
        }
    }
    return streak;
}

function updateMacroBar(type, current, max) {
    const pct = Math.min((current / max) * 100, 100);
    document.getElementById(`bar${type}`).style.width = `${pct}%`;
    document.getElementById(`lbl${type}`).innerText = `${Math.round(current)}/${max}g`;
}

// --- EKLEME ---
function initSearch() {
    document.getElementById('searchInput').addEventListener('input', (e) => {
        // BURASI DEĞİŞTİ: toLowerCase() yerine toLocaleLowerCase('tr')
        const val = e.target.value.toLocaleLowerCase('tr');

        const area = document.getElementById('resultsArea');
        area.innerHTML = '';
        if (val.length < 2) return;

        // BURASI DA DEĞİŞTİ: Veritabanındaki ismi de Türkçe karakterle küçültüyoruz
        const matches = foodDB.filter(f => f.name.toLocaleLowerCase('tr').includes(val));

        matches.forEach(f => {
            const div = document.createElement('div');
            div.className = 'res-card';
            div.innerHTML = `<strong>${f.name}</strong> <span>${f.kcal} kcal</span>`;
            div.onclick = () => openFoodModal(f);
            area.appendChild(div);
        });
    });
}

function openFoodModal(food) {
    tempFood = food;
    portionMult = 1.0;
    document.getElementById('foodModal').classList.remove('hidden');
    document.getElementById('modalTitle').innerHTML = food.name;
    document.getElementById('modalBaseKcal').innerText = food.kcal;

    document.querySelectorAll('.p-btn').forEach(b => b.classList.remove('active'));
    const buttons = document.querySelectorAll('.p-btn');
    if(buttons[3]) buttons[3].classList.add('active');

    updatePreview();
}

function setPortion(m) {
    portionMult = m;
    document.querySelectorAll('.p-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    updatePreview();
}

function updatePreview() {
    document.getElementById('resKcal').innerText = Math.round(tempFood.kcal * portionMult);
    const p = Math.round((tempFood.protein || 0) * portionMult);
    const c = Math.round((tempFood.carb || 0) * portionMult);
    const f = Math.round((tempFood.fat || 0) * portionMult);
    document.getElementById('viewPro').innerText = p;
    document.getElementById('viewCarb').innerText = c;
    document.getElementById('viewFat').innerText = f;
}

function confirmAddFood() {
    const meal = document.getElementById('modalMealType').value;
    addLog({
        name: tempFood.name,
        kcal: Math.round(tempFood.kcal * portionMult),
        protein: Math.round((tempFood.protein || 0) * portionMult),
        carb: Math.round((tempFood.carb || 0) * portionMult),
        fat: Math.round((tempFood.fat || 0) * portionMult),
        meal: meal
    });
    closeModal('foodModal');
}

function openManualModal() {
    document.getElementById('manualModal').classList.remove('hidden');
    document.getElementById('manName').value = '';
    document.getElementById('manKcal').value = '';
    document.getElementById('manPro').value = '';
    document.getElementById('manCarb').value = '';
    document.getElementById('manFat').value = '';
}

// 4. UYARI YERİ: KENDİN EKLE (EKSİK BİLGİ)
function confirmManualAdd() {
    const name = document.getElementById('manName').value;
    const kcal = parseInt(document.getElementById('manKcal').value);
    const p = parseFloat(document.getElementById('manPro').value) || 0;
    const c = parseFloat(document.getElementById('manCarb').value) || 0;
    const f = parseFloat(document.getElementById('manFat').value) || 0;
    const meal = document.getElementById('manMealType').value;

    if (!name || isNaN(kcal)) {
        showAlert("Eksik Bilgi", "Lütfen yemek adı ve kalori miktarını giriniz.");
        return;
    }

    addLog({ name: name, kcal: kcal, protein: p, carb: c, fat: f, meal: meal });
    closeModal('manualModal');
}

function addLog(item) {
    if (!logs[currentDate]) logs[currentDate] = [];
    logs[currentDate].push(item);
    localStorage.setItem('logs', JSON.stringify(logs));
    renderDashboard(currentDate);
    navTo('home', document.querySelector('.nav-item'));
}

// 5. UYARI YERİ: YEMEK SİLME (ONAY)
function deleteMeal(date, idx) {
    showConfirm("Silinsin mi?", "Bu kaydı silmek istediğine emin misin?", () => {
        logs[date].splice(idx, 1);
        if (logs[date].length === 0) delete logs[date];
        localStorage.setItem('logs', JSON.stringify(logs));
        renderDashboard(date);
    });
}

function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

// --- İSTATİSTİK ---
let myChart;
function setStatsPeriod(mode, btn) {
    currentStatsMode = mode;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const dateCtrl = document.getElementById('dateControl');
    const chartBox = document.getElementById('chartContainer');
    const listBox = document.getElementById('dailyListContainer');

    if (mode === 'daily') {
        dateCtrl.classList.remove('hidden'); chartBox.classList.add('hidden'); listBox.classList.remove('hidden');
        loadDailyStats();
    } else {
        dateCtrl.classList.add('hidden'); chartBox.classList.remove('hidden'); listBox.classList.add('hidden');
        calculatePeriodStats(mode);
    }
}

function loadDailyStats() {
    const date = document.getElementById('statsDateInput').value;
    const dayLogs = logs[date] || [];
    let total = 0;
    dayLogs.forEach(i => { total += i.kcal; });
    document.getElementById('statTotalTaken').innerText = total;
    document.getElementById('statTarget').innerText = profile.target;
    document.getElementById('statDiff').innerText = (total - profile.target);
    const list = document.getElementById('statsMealList');
    list.innerHTML = '';
    dayLogs.forEach(i => {
        list.innerHTML += `<div style="padding:10px; border-bottom:1px solid #333; display:flex; justify-content:space-between;">
            <span>${i.name}</span><span><strong>${i.kcal} kcal</strong></span></div>`;
    });
}

function calculatePeriodStats(mode) {
    const count = mode === 'weekly' ? 7 : 30;
    const labels = [];
    const data = [];
    let periodTotal = 0;

    for (let i = count - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];

        const dayLogs = logs[dateStr] || [];
        let daySum = 0;
        dayLogs.forEach(item => daySum += item.kcal);

        labels.push(dateStr);
        data.push(daySum);
        periodTotal += daySum;
    }

    const periodTarget = profile.target * count;
    document.getElementById('statTotalTaken').innerText = periodTotal;
    document.getElementById('statTarget').innerText = periodTarget;
    document.getElementById('statDiff').innerText = (periodTotal - periodTarget);
    renderChart(labels, data);
}

function renderChart(labels, data) {
    const ctx = document.getElementById('mainChart').getContext('2d');
    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels.map(d => d.slice(5)),
            datasets: [{ label: 'Kalori', data: data, backgroundColor: '#54a0ff', borderRadius: 5 }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { x: { grid: { display: false }, ticks:{color:'#aaa', font:{size:10}} }, y: { grid: { color:'#333' }, ticks:{color:'#aaa'} } }
        }
    });
}

// --- PROFİL ---
// 2. UYARI YERİ: SINIRİMİ HESAPLA (EKSİK BİLGİ & SONUÇ)
function calculateMacros() {
    const gender = document.getElementById('calcGender').value;
    const age = parseInt(document.getElementById('calcAge').value);
    const height = parseInt(document.getElementById('calcHeight').value);
    const weight = parseInt(document.getElementById('inpWeight').value);
    const activity = parseFloat(document.getElementById('calcActivity').value);

    if (!age || !height || !weight) {
        showAlert("Eksik Bilgi", "Lütfen Kilo, Yaş ve Boy bilgilerini eksiksiz giriniz.");
        return;
    }

    let bmr = (gender === 'male') ?
        (88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)) :
        (447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age));

    const tdee = Math.round(bmr * activity);
    const idealWeight = Math.round(22 * Math.pow(height/100, 2));

    document.getElementById('calcResult').classList.remove('hidden');
    document.getElementById('resIdealWeight').innerText = idealWeight + " kg";
    document.getElementById('resDailyNeed').innerText = tdee + " kcal";
    document.getElementById('inpTarget').value = tdee;

    const targetPro = Math.round((tdee * 0.20) / 4);
    const targetCarb = Math.round((tdee * 0.50) / 4);
    const targetFat = Math.round((tdee * 0.30) / 9);
    profile.targetPro = targetPro;
    profile.targetCarb = targetCarb;
    profile.targetFat = targetFat;

    saveSettings(true); // Parametre: sessiz kaydetme
    showAlert("Hesaplandı!", `Yeni Günlük Sınırın : ${tdee} kcal\n\nBu sınır otomatik olarak kaydedildi.`);
}

// 3. UYARI YERİ: KAYDET (BAŞARILI)
function saveSettings(silent = false) {
    profile.weight = document.getElementById('inpWeight').value;
    profile.target = document.getElementById('inpTarget').value;
    profile.gender = document.getElementById('calcGender').value;
    profile.age = document.getElementById('calcAge').value;
    profile.height = document.getElementById('calcHeight').value;
    profile.activity = document.getElementById('calcActivity').value;

    localStorage.setItem('profile', JSON.stringify(profile));

    if(!silent) {
        showAlert("Başarılı", "Tüm ayarların ve sınırların kaydedildi.");
    }
    renderDashboard(currentDate);
}

// 1. UYARI YERİ: VERİLERİ SİL (ONAY)
function nukeData() {
    showConfirm("Dikkat!", "Tüm kayıtların ve ayarların silinecek. Bu işlem geri alınamaz. Emin misin?", () => {
        localStorage.clear();
        location.reload();
    });
}

function exportData() {
    const data = { profile: profile, logs: logs };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "fitifit_pro_yedek_" + currentDate + ".json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

function importData(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data.profile && data.logs) {
                localStorage.setItem('profile', JSON.stringify(data.profile));
                localStorage.setItem('logs', JSON.stringify(data.logs));
                showAlert("Başarılı", "Yedek dosyası başarıyla yüklendi!");
                setTimeout(() => location.reload(), 1500); // Kullanıcı mesajı görsün diye az beklet
            } else { showAlert("Hata", "Geçersiz yedek dosyası!"); }
        } catch (err) { showAlert("Hata", "Dosya okunamadı!"); }
    };
    reader.readAsText(file);
}

// --- YENİ UYARI SİSTEMİ FONKSİYONLARI ---

// Sadece bilgi veren uyarı (Tek buton: Tamam)
function showAlert(title, message) {
    document.getElementById('alertTitle').innerText = title;
    document.getElementById('alertMessage').innerText = message;

    // Sadece Tamam butonu görünsün
    document.getElementById('btnAlertCancel').style.display = 'none';
    document.getElementById('btnAlertOk').innerText = "Tamam";
    document.getElementById('btnAlertOk').className = "btn-save"; // Yeşil/Mavi stil

    pendingAction = null; // İşlem yok, sadece kapatır
    document.getElementById('customAlert').classList.remove('hidden');
}

// Onay isteyen uyarı (Çift buton: Vazgeç / Evet)
function showConfirm(title, message, callback) {
    document.getElementById('alertTitle').innerText = title;
    document.getElementById('alertMessage').innerText = message;

    // Vazgeç butonu görünsün
    document.getElementById('btnAlertCancel').style.display = 'block';
    document.getElementById('btnAlertOk').innerText = "Evet";
    document.getElementById('btnAlertOk').className = "btn-reset"; // Kırmızı stil (Tehlikeli işlem)

    pendingAction = callback; // Tamam'a basılınca bu çalışacak
    document.getElementById('customAlert').classList.remove('hidden');
}

// --- YEREL ZEKA (DATABASE SEARCH ENGINE) ---
// İnternet gerektirmez, hata vermez. Veritabanından en mantıklı sonucu bulur.

async function askGemini() {
    const input = document.getElementById('aiInput');
    const query = input.value.trim().toLocaleLowerCase('tr'); // Türkçe uyumlu küçültme
    const btn = document.querySelector('.btn-ai-send');

    if (!query) return showAlert("Hata", "Lütfen bir yemek yazın.");

    // Yükleniyor efekti (Gerçekçi görünmesi için)
    btn.classList.add('loading-pulse');
    input.disabled = true;

    // 1 saniye bekle (AI düşünüyormuş gibi hissettirir)
    await new Promise(r => setTimeout(r, 800));

    try {
        // 1. ADIM: Miktar Analizi (Regex ile sayı yakalama)
        let multiplier = 1;

        // "Yarım", "Çeyrek" gibi kelimeleri kontrol et
        if (query.includes('yarım')) multiplier = 0.5;
        else if (query.includes('çeyrek')) multiplier = 0.25;
        else {
            // Sayısal değerleri bul (Örn: "2 elma", "1.5 porsiyon")
            const numberMatch = query.match(/(\d+[.,]?\d*)/);
            if (numberMatch) {
                let num = parseFloat(numberMatch[0].replace(',', '.'));
                // Mantıksız sayıları filtrele (Örn: 100 yazarsa dikkate alma)
                if (num > 0 && num < 20) multiplier = num;
            }
        }

        // 2. ADIM: Veritabanında (foodDB) En İyi Eşleşmeyi Bul
        // Not: foodDB değişkeninin script.js dosyasının başında tanımlı olduğundan emin ol.

        let bestMatch = null;
        let maxScore = 0;

        // Aramadan sayıları ve gereksiz kelimeleri çıkar
        const cleanQuery = query
            .replace(/[0-9]/g, '')
            .replace(/(adet|tane|porsiyon|tabak|kase|bardak)/g, '')
            .trim();

        const searchTerms = cleanQuery.split(' ').filter(w => w.length > 2); // 2 harften uzun kelimeleri al

        if (typeof foodDB !== 'undefined' && Array.isArray(foodDB)) {
            foodDB.forEach(food => {
                const foodName = food.name.toLocaleLowerCase('tr');
                let score = 0;

                // Tam eşleşme (Mükemmel sonuç)
                if (foodName === cleanQuery) score += 100;
                // Başlangıç eşleşmesi
                if (foodName.startsWith(cleanQuery)) score += 50;
                // İçinde geçiyorsa
                if (foodName.includes(cleanQuery)) score += 30;

                // Kelime bazlı puanlama (Örn: "Tavuklu Pilav" -> Tavuk + Pilav)
                searchTerms.forEach(term => {
                    if (foodName.includes(term)) {
                        score += 15;
                    }
                });

                // En yüksek puanlı yemeği hafızaya al
                if (score > maxScore) {
                    maxScore = score;
                    bestMatch = food;
                }
            });
        }

        // 3. ADIM: Sonucu Hazırla
        let result = null;

        if (bestMatch && maxScore > 10) { // Yeterince iyi bir eşleşme varsa
            result = {
                name: bestMatch.name + (multiplier !== 1 ? ` (x${multiplier})` : ""),
                kcal: Math.round(bestMatch.kcal * multiplier),
                protein: Math.round(bestMatch.protein * multiplier),
                carb: Math.round(bestMatch.carb * multiplier),
                fat: Math.round(bestMatch.fat * multiplier)
            };
        } else {
            // Veritabanında bulunamadıysa YEDEK SİSTEM devreye girer (Hata vermez)
            // Kelimeye göre tahmin yürütür
            const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
            let baseValues = { k: 250, p: 10, c: 30, f: 10 }; // Varsayılan

            if (query.includes('tavuk') || query.includes('et') || query.includes('balık')) baseValues = { k: 300, p: 25, c: 5, f: 15 };
            else if (query.includes('salata') || query.includes('sebze')) baseValues = { k: 100, p: 3, c: 15, f: 5 };
            else if (query.includes('tatlı') || query.includes('şeker')) baseValues = { k: 400, p: 5, c: 60, f: 20 };

            result = {
                name: query + " (Tahmini)",
                kcal: Math.round(baseValues.k * multiplier + rand(-20, 20)),
                protein: Math.round(baseValues.p * multiplier + rand(-2, 2)),
                carb: Math.round(baseValues.c * multiplier + rand(-5, 5)),
                fat: Math.round(baseValues.f * multiplier + rand(-2, 2))
            };
        }

        // Sonucu Ekrana Bas
        openFoodModal(result);
        input.value = '';

    } catch (error) {
        console.error(error);
        showAlert("Hata", "Bir sorun oluştu.");
    } finally {
        btn.classList.remove('loading-pulse');
        input.disabled = false;
    }
}

// --- RASTGELE YEMEK ÖNERİSİ ---
function renderRandomSuggestion() {
    const container = document.getElementById('randomFoodContainer');

    // Veritabanından rastgele bir indeks seç
    const randomIndex = Math.floor(Math.random() * foodDB.length);
    const food = foodDB[randomIndex];

    // Animasyon için class'ı sıfırla
    container.classList.remove('fade-in-anim');
    void container.offsetWidth; // DOM reflow tetikle (Animasyonu resetlemek için hile)
    container.classList.add('fade-in-anim');

    // HTML içeriğini oluştur
    container.innerHTML = `
        <span class="sugg-name">${food.name}</span>
        <span class="sugg-cal">${food.kcal} kcal</span>
        
        <div class="sugg-macros">
            <div class="s-macro sm-pro">P: ${food.protein}g</div>
            <div class="s-macro sm-carb">K: ${food.carb}g</div>
            <div class="s-macro sm-fat">Y: ${food.fat}g</div>
        </div>
    `;
}