// Vitamin ve mineral verileri
const vitaminsData = [
    {
        id: 'omega3',
        name: 'Omega-3',
        type: 'omega',
        icon: 'fas fa-fish',
        iconColor: '#3b82f6',
        summary: 'Kalp sağlığı, beyin fonksiyonu ve inflamasyon kontrolü için gerekli yağ asitleri.',
        details: {
            dailyDose: '1000-3000 mg',
            duration: 'Ömür boyu kullanılabilir',
            benefits: [
                'Kalp sağlığını destekler',
                'Beyin fonksiyonunu geliştirir',
                'Göz sağlığını korur',
                'İnflamasyonu azaltır',
                'Depresyon semptomlarını hafifletir'
            ],
            warnings: [
                'Kan inceltici ilaç kullananlar dikkatli olmalı',
                'Kanama bozukluğu olanlar doktor kontrolünde kullanmalı',
                'Yüksek dozda mide rahatsızlığı yapabilir'
            ],
            brands: ['Nordic Naturals', 'Carlson', 'NOW Foods', 'Solgar', 'Nature Made'],
            bloodTest: 'Omega-3 indeksi testi (hedef: %8-12)',
            interactions: 'Aspirin, warfarin gibi kan inceltici ilaçlarla etkileşim',
            bestTime: 'Yemekle birlikte',
            storage: 'Serin ve kuru yerde, buzdolabında saklanabilir'
        }
    },
    {
        id: 'magnesium',
        name: 'Magnezyum',
        type: 'mineral',
        icon: 'fas fa-atom',
        iconColor: '#10b981',
        summary: 'Kas ve sinir fonksiyonu, kemik sağlığı ve enerji üretimi için kritik mineral.',
        details: {
            dailyDose: '200-400 mg (elemental magnezyum)',
            duration: 'Ömür boyu kullanılabilir',
            benefits: [
                'Kas kramplarını önler',
                'Uyku kalitesini artırır',
                'Stres ve anksiyeteyi azaltır',
                'Kemik sağlığını destekler',
                'Kalp ritmini düzenler',
                'Kabızlığı giderir'
            ],
            warnings: [
                'Böbrek yetmezliği olanlar dikkatli kullanmalı',
                'Yüksek dozda ishal yapabilir',
                'Kalsiyum ile birlikte alınmalı'
            ],
            brands: ['Thorne', 'NOW Foods', 'Garden of Life', 'Nature\'s Bounty', 'Solgar'],
            bloodTest: 'Serum magnezyum (hedef: 1.8-2.6 mg/dL)',
            interactions: 'Antibiyotikler, diüretikler ile etkileşim',
            bestTime: 'Yatmadan 2 saat önce',
            storage: 'Oda sıcaklığında, nemden uzak'
        }
    },
    {
        id: 'b12',
        name: 'B12 Vitamini',
        type: 'vitamin',
        icon: 'fas fa-dna',
        iconColor: '#8b5cf6',
        summary: 'Sinir sistemi, DNA sentezi ve kırmızı kan hücresi üretimi için gerekli.',
        details: {
            dailyDose: '1000-2500 mcg (sublingual)',
            duration: 'Ömür boyu kullanılabilir',
            benefits: [
                'Enerji seviyesini artırır',
                'Hafızayı güçlendirir',
                'Sinir hasarını önler',
                'Kalp sağlığını destekler',
                'Depresyonu hafifletir',
                'Saç ve tırnak sağlığını iyileştirir'
            ],
            warnings: [
                'Kobalt alerjisi olanlar kullanmamalı',
                'Yüksek dozda akne yapabilir',
                'Böbrek taşı riski artabilir'
            ],
            brands: ['Jarrow Formulas', 'Thorne', 'NOW Foods', 'Garden of Life', 'Nature Made'],
            bloodTest: 'B12 seviyesi (hedef: >500 pg/mL)',
            interactions: 'Metformin, proton pompa inhibitörleri ile etkileşim',
            bestTime: 'Sabah aç karnına',
            storage: 'Serin ve kuru yerde'
        }
    },
    {
        id: 'folate',
        name: 'Folik Asit (B9)',
        type: 'vitamin',
        icon: 'fas fa-leaf',
        iconColor: '#f59e0b',
        summary: 'DNA sentezi, hücre bölünmesi ve nöral tüp gelişimi için kritik vitamin.',
        details: {
            dailyDose: '400-800 mcg (metilfolat formu tercih edilir)',
            duration: 'Ömür boyu kullanılabilir',
            benefits: [
                'Kalp sağlığını destekler',
                'Beyin fonksiyonunu geliştirir',
                'Depresyonu hafifletir',
                'Hamilelikte nöral tüp defektlerini önler',
                'Homosistein seviyesini düşürür',
                'Saç sağlığını iyileştirir'
            ],
            warnings: [
                'B12 eksikliği varsa dikkatli kullanmalı',
                'Yüksek dozda B12 eksikliğini maskeleyebilir',
                'Epilepsi ilaçları ile etkileşim'
            ],
            brands: ['Thorne', 'Jarrow Formulas', 'NOW Foods', 'Garden of Life', 'Solgar'],
            bloodTest: 'Folat seviyesi (hedef: >4 ng/mL)',
            interactions: 'Fenitoin, fenobarbital ile etkileşim',
            bestTime: 'Yemekle birlikte',
            storage: 'Serin ve kuru yerde'
        }
    },
    {
        id: 'iron',
        name: 'Demir',
        type: 'mineral',
        icon: 'fas fa-tint',
        iconColor: '#ef4444',
        summary: 'Oksijen taşınması, enerji üretimi ve bağışıklık sistemi için gerekli mineral.',
        details: {
            dailyDose: '18 mg (kadınlar), 8 mg (erkekler)',
            duration: 'Eksiklik giderilene kadar',
            benefits: [
                'Yorgunluğu azaltır',
                'Konsantrasyonu artırır',
                'Bağışıklık sistemini güçlendirir',
                'Saç dökülmesini önler',
                'Kas performansını artırır',
                'Hamilelikte fetal gelişimi destekler'
            ],
            warnings: [
                'Aşırı dozda toksik olabilir',
                'Çocuklardan uzak tutulmalı',
                'Kabızlık yapabilir',
                'C vitamini ile birlikte alınmalı'
            ],
            brands: ['Thorne', 'NOW Foods', 'Garden of Life', 'Nature Made', 'Solgar'],
            bloodTest: 'Ferritin seviyesi (hedef: 50-200 ng/mL)',
            interactions: 'Antasitler, kalsiyum ile emilimi azalır',
            bestTime: 'Aç karnına, C vitamini ile',
            storage: 'Serin ve kuru yerde'
        }
    },
    {
        id: 'vitaminD',
        name: 'D Vitamini',
        type: 'vitamin',
        icon: 'fas fa-sun',
        iconColor: '#f97316',
        summary: 'Kemik sağlığı, bağışıklık sistemi ve ruh hali için gerekli vitamin.',
        details: {
            dailyDose: '1000-4000 IU (D3 formu)',
            duration: 'Ömür boyu kullanılabilir',
            benefits: [
                'Kemik sağlığını destekler',
                'Bağışıklık sistemini güçlendirir',
                'Depresyonu hafifletir',
                'Kas gücünü artırır',
                'Kalp sağlığını destekler',
                'Kanser riskini azaltabilir'
            ],
            warnings: [
                'Yüksek dozda toksik olabilir',
                'Kalsiyum ile birlikte alınmalı',
                'Böbrek taşı riski artabilir',
                'Kan seviyesi düzenli kontrol edilmeli'
            ],
            brands: ['Thorne', 'NOW Foods', 'Garden of Life', 'Nature Made', 'Solgar'],
            bloodTest: '25(OH)D seviyesi (hedef: 30-50 ng/mL)',
            interactions: 'Kortikosteroidler, antikonvülsanlar ile etkileşim',
            bestTime: 'Yemekle birlikte, yağlı gıdalarla',
            storage: 'Serin ve kuru yerde'
        }
    },
    {
        id: 'zinc',
        name: 'Çinko',
        type: 'mineral',
        icon: 'fas fa-shield-alt',
        iconColor: '#06b6d4',
        summary: 'Bağışıklık sistemi, yara iyileşmesi ve protein sentezi için gerekli mineral.',
        details: {
            dailyDose: '8-11 mg (kadınlar), 11 mg (erkekler)',
            duration: 'Ömür boyu kullanılabilir',
            benefits: [
                'Bağışıklık sistemini güçlendirir',
                'Yara iyileşmesini hızlandırır',
                'Saç ve cilt sağlığını iyileştirir',
                'Tat ve koku duyusunu korur',
                'Prostat sağlığını destekler',
                'Soğuk algınlığını önler'
            ],
            warnings: [
                'Yüksek dozda bakır eksikliği yapabilir',
                'Mide rahatsızlığı yapabilir',
                'Antibiyotiklerle birlikte alınmamalı',
                'Aç karnına alınmamalı'
            ],
            brands: ['Thorne', 'NOW Foods', 'Garden of Life', 'Nature Made', 'Solgar'],
            bloodTest: 'Serum çinko (hedef: 70-120 mcg/dL)',
            interactions: 'Tetracyclin, quinolone antibiyotikleri ile etkileşim',
            bestTime: 'Yemekle birlikte',
            storage: 'Serin ve kuru yerde'
        }
    },
    {
        id: 'vitaminC',
        name: 'C Vitamini',
        type: 'vitamin',
        icon: 'fas fa-lemon',
        iconColor: '#22c55e',
        summary: 'Antioksidan, bağışıklık sistemi ve kolajen sentezi için gerekli vitamin.',
        details: {
            dailyDose: '500-2000 mg',
            duration: 'Ömür boyu kullanılabilir',
            benefits: [
                'Bağışıklık sistemini güçlendirir',
                'Antioksidan etki gösterir',
                'Kolajen sentezini destekler',
                'Demir emilimini artırır',
                'Kardiyovasküler sağlığı destekler',
                'Cilt sağlığını iyileştirir'
            ],
            warnings: [
                'Yüksek dozda ishal yapabilir',
                'Böbrek taşı riski artabilir',
                'Kan şekeri testlerini etkileyebilir',
                'G6PD eksikliği olanlar dikkatli kullanmalı'
            ],
            brands: ['Thorne', 'NOW Foods', 'Garden of Life', 'Nature Made', 'Solgar'],
            bloodTest: 'C vitamini seviyesi (hedef: >0.6 mg/dL)',
            interactions: 'Kemoterapi ilaçları ile etkileşim',
            bestTime: 'Günde 2-3 doza bölünerek',
            storage: 'Serin ve kuru yerde, ışıktan uzak'
        }
    }
];

// Assessment questions data
const assessmentQuestions = [
    // Kan Testi Soruları
    {
        id: 'vitaminD',
        type: 'bloodTest',
        question: 'D Vitamini seviyeniz nedir? (25(OH)D)',
        icon: 'fas fa-sun',
        options: [
            { value: 'deficient', label: 'Eksik (< 20 ng/mL)', score: 3 },
            { value: 'insufficient', label: 'Yetersiz (20-30 ng/mL)', score: 2 },
            { value: 'sufficient', label: 'Yeterli (30-50 ng/mL)', score: 1 },
            { value: 'optimal', label: 'Optimal (> 50 ng/mL)', score: 0 }
        ]
    },
    {
        id: 'b12',
        type: 'bloodTest',
        question: 'B12 Vitamini seviyeniz nedir?',
        icon: 'fas fa-dna',
        options: [
            { value: 'deficient', label: 'Eksik (< 200 pg/mL)', score: 3 },
            { value: 'low', label: 'Düşük (200-300 pg/mL)', score: 2 },
            { value: 'normal', label: 'Normal (300-900 pg/mL)', score: 1 },
            { value: 'optimal', label: 'Optimal (> 900 pg/mL)', score: 0 }
        ]
    },
    {
        id: 'iron',
        type: 'bloodTest',
        question: 'Ferritin (demir deposu) seviyeniz nedir?',
        icon: 'fas fa-tint',
        options: [
            { value: 'deficient', label: 'Eksik (< 15 ng/mL)', score: 3 },
            { value: 'low', label: 'Düşük (15-30 ng/mL)', score: 2 },
            { value: 'normal', label: 'Normal (30-200 ng/mL)', score: 1 },
            { value: 'high', label: 'Yüksek (> 200 ng/mL)', score: 0 }
        ]
    },
    {
        id: 'magnesium',
        type: 'bloodTest',
        question: 'Magnezyum seviyeniz nedir?',
        icon: 'fas fa-atom',
        options: [
            { value: 'deficient', label: 'Eksik (< 1.8 mg/dL)', score: 3 },
            { value: 'low', label: 'Düşük (1.8-2.0 mg/dL)', score: 2 },
            { value: 'normal', label: 'Normal (2.0-2.6 mg/dL)', score: 1 },
            { value: 'optimal', label: 'Optimal (> 2.6 mg/dL)', score: 0 }
        ]
    },
    {
        id: 'folate',
        type: 'bloodTest',
        question: 'Folat (B9) seviyeniz nedir?',
        icon: 'fas fa-leaf',
        options: [
            { value: 'deficient', label: 'Eksik (< 4 ng/mL)', score: 3 },
            { value: 'low', label: 'Düşük (4-7 ng/mL)', score: 2 },
            { value: 'normal', label: 'Normal (7-20 ng/mL)', score: 1 },
            { value: 'optimal', label: 'Optimal (> 20 ng/mL)', score: 0 }
        ]
    },
    {
        id: 'zinc',
        type: 'bloodTest',
        question: 'Çinko seviyeniz nedir?',
        icon: 'fas fa-shield-alt',
        options: [
            { value: 'deficient', label: 'Eksik (< 70 mcg/dL)', score: 3 },
            { value: 'low', label: 'Düşük (70-90 mcg/dL)', score: 2 },
            { value: 'normal', label: 'Normal (90-120 mcg/dL)', score: 1 },
            { value: 'optimal', label: 'Optimal (> 120 mcg/dL)', score: 0 }
        ]
    },
    {
        id: 'omega3_lifestyle',
        type: 'lifestyle',
        question: 'Omega-3 ihtiyacınızı değerlendirin:',
        icon: 'fas fa-fish',
        options: [
            { value: 'high_need', label: 'Kalp/damar problemi, spor yapıyorum, genç kalmak istiyorum', score: 3 },
            { value: 'medium_need', label: 'Ara sıra balık yiyorum, orta yaş grubundayım', score: 2 },
            { value: 'low_need', label: 'Düzenli balık yiyorum, genç yaştayım', score: 1 },
            { value: 'no_need', label: 'Zaten Omega-3 takviyesi kullanıyorum', score: 0 }
        ]
    },
    {
        id: 'vitaminC_lifestyle',
        type: 'lifestyle',
        question: 'C Vitamini ihtiyacınızı değerlendirin:',
        icon: 'fas fa-lemon',
        options: [
            { value: 'high_need', label: 'Sigara içiyorum, sık hasta oluyorum, yara iyileşmem yavaş', score: 3 },
            { value: 'medium_need', label: 'Ara sıra meyve sebze yiyorum, orta yaş grubundayım', score: 2 },
            { value: 'low_need', label: 'Düzenli meyve sebze yiyorum, genç yaştayım', score: 1 },
            { value: 'no_need', label: 'Zaten C vitamini takviyesi kullanıyorum', score: 0 }
        ]
    },
    
    // Semptom Soruları
    {
        id: 'physical_symptoms',
        type: 'symptoms',
        question: 'Hangi fiziksel semptomları yaşıyorsunuz? (Birden fazla seçebilirsiniz)',
        icon: 'fas fa-heartbeat',
        options: [
            { value: 'fatigue', label: 'Kronik yorgunluk', score: 1 },
            { value: 'hair_loss', label: 'Saç dökülmesi', score: 1 },
            { value: 'bone_pain', label: 'Kemik ağrıları', score: 1 },
            { value: 'muscle_cramps', label: 'Kas krampları', score: 1 },
            { value: 'muscle_weakness', label: 'Kas güçsüzlüğü', score: 1 },
            { value: 'joint_pain', label: 'Eklem ağrıları', score: 1 },
            { value: 'dry_skin', label: 'Kuru cilt', score: 1 },
            { value: 'brittle_nails', label: 'Kırılgan tırnaklar', score: 1 },
            { value: 'slow_healing', label: 'Yavaş yara iyileşmesi', score: 1 },
            { value: 'frequent_colds', label: 'Sık soğuk algınlığı', score: 1 },
            { value: 'night_blindness', label: 'Gece körlüğü', score: 1 },
            { value: 'bleeding_gums', label: 'Diş eti kanaması', score: 1 }
        ],
        multiple: true
    },
    {
        id: 'mental_symptoms',
        type: 'symptoms',
        question: 'Hangi zihinsel/ruhsal semptomları yaşıyorsunuz? (Birden fazla seçebilirsiniz)',
        icon: 'fas fa-brain',
        options: [
            { value: 'mood_swings', label: 'Ruh hali değişiklikleri', score: 1 },
            { value: 'depression', label: 'Depresyon', score: 1 },
            { value: 'anxiety', label: 'Anksiyete', score: 1 },
            { value: 'memory_problems', label: 'Hafıza problemleri', score: 1 },
            { value: 'concentration_issues', label: 'Konsantrasyon güçlüğü', score: 1 },
            { value: 'brain_fog', label: 'Beyin sisi', score: 1 },
            { value: 'irritability', label: 'Sinirlilik', score: 1 },
            { value: 'confusion', label: 'Kafa karışıklığı', score: 1 }
        ],
        multiple: true
    },
    {
        id: 'sleep_symptoms',
        type: 'symptoms',
        question: 'Hangi uyku ile ilgili semptomları yaşıyorsunuz? (Birden fazla seçebilirsiniz)',
        icon: 'fas fa-moon',
        options: [
            { value: 'sleep_issues', label: 'Uyku problemleri', score: 1 },
            { value: 'insomnia', label: 'Uykusuzluk', score: 1 },
            { value: 'restless_sleep', label: 'Huzursuz uyku', score: 1 },
            { value: 'early_waking', label: 'Erken uyanma', score: 1 },
            { value: 'night_sweats', label: 'Gece terlemeleri', score: 1 },
            { value: 'leg_restlessness', label: 'Bacak huzursuzluğu', score: 1 }
        ],
        multiple: true
    },
    {
        id: 'digestive_symptoms',
        type: 'symptoms',
        question: 'Hangi sindirim sistemi semptomları yaşıyorsunuz? (Birden fazla seçebilirsiniz)',
        icon: 'fas fa-stomach',
        options: [
            { value: 'constipation', label: 'Kabızlık', score: 1 },
            { value: 'diarrhea', label: 'İshal', score: 1 },
            { value: 'nausea', label: 'Mide bulantısı', score: 1 },
            { value: 'loss_of_appetite', label: 'İştahsızlık', score: 1 },
            { value: 'weight_loss', label: 'Açıklanamayan kilo kaybı', score: 1 },
            { value: 'stomach_pain', label: 'Mide ağrısı', score: 1 },
            { value: 'bloating', label: 'Şişkinlik', score: 1 }
        ],
        multiple: true
    },
    
    // Yaşam Tarzı Soruları
    {
        id: 'lifestyle',
        type: 'lifestyle',
        question: 'Yaşam tarzınız nasıl?',
        icon: 'fas fa-running',
        options: [
            { value: 'sedentary', label: 'Hareketsiz (günde < 30 dk egzersiz)', score: 1 },
            { value: 'moderate', label: 'Orta aktif (günde 30-60 dk egzersiz)', score: 0 },
            { value: 'active', label: 'Aktif (günde > 60 dk egzersiz)', score: 0 }
        ]
    },
    {
        id: 'diet',
        type: 'diet',
        question: 'Beslenme alışkanlıklarınız nasıl?',
        icon: 'fas fa-utensils',
        options: [
            { value: 'processed', label: 'Çoğunlukla işlenmiş gıdalar', score: 2 },
            { value: 'mixed', label: 'Karışık (işlenmiş + doğal)', score: 1 },
            { value: 'whole_foods', label: 'Çoğunlukla doğal gıdalar', score: 0 }
        ]
    },
    {
        id: 'sun_exposure',
        type: 'lifestyle',
        question: 'Güneş ışığına maruz kalma durumunuz?',
        icon: 'fas fa-sun',
        options: [
            { value: 'minimal', label: 'Minimal (günde < 15 dk)', score: 2 },
            { value: 'moderate', label: 'Orta (günde 15-30 dk)', score: 1 },
            { value: 'adequate', label: 'Yeterli (günde > 30 dk)', score: 0 }
        ]
    },
    {
        id: 'stress',
        type: 'lifestyle',
        question: 'Stres seviyeniz nasıl?',
        icon: 'fas fa-brain',
        options: [
            { value: 'high', label: 'Yüksek stres', score: 2 },
            { value: 'moderate', label: 'Orta stres', score: 1 },
            { value: 'low', label: 'Düşük stres', score: 0 }
        ]
    },
    {
        id: 'alcohol',
        type: 'lifestyle',
        question: 'Alkol tüketiminiz nasıl?',
        icon: 'fas fa-wine-glass',
        options: [
            { value: 'heavy', label: 'Ağır (günde > 2 kadeh)', score: 2 },
            { value: 'moderate', label: 'Orta (günde 1-2 kadeh)', score: 1 },
            { value: 'light', label: 'Az (haftada 1-2 kadeh)', score: 0 },
            { value: 'none', label: 'Hiç içmem', score: 0 }
        ]
    },
    {
        id: 'smoking',
        type: 'lifestyle',
        question: 'Sigara kullanımınız?',
        icon: 'fas fa-smoking',
        options: [
            { value: 'heavy', label: 'Ağır içici (günde > 20 adet)', score: 2 },
            { value: 'moderate', label: 'Orta içici (günde 10-20 adet)', score: 1 },
            { value: 'light', label: 'Az içici (günde < 10 adet)', score: 1 },
            { value: 'none', label: 'Hiç içmem', score: 0 }
        ]
    },
    {
        id: 'heart_health',
        type: 'lifestyle',
        question: 'Kalp sağlığınız hakkında:',
        icon: 'fas fa-heart',
        options: [
            { value: 'heart_problems', label: 'Kalp/damar problemi var, ailemde kalp hastalığı var', score: 3 },
            { value: 'risk_factors', label: 'Yüksek kolesterol, yüksek tansiyon, diyabet var', score: 2 },
            { value: 'moderate_risk', label: 'Orta yaş grubundayım, ailemde kalp hastalığı var', score: 1 },
            { value: 'low_risk', label: 'Genç yaştayım, kalp sağlığım iyi', score: 0 }
        ]
    },
    {
        id: 'exercise_level',
        type: 'lifestyle',
        question: 'Egzersiz seviyeniz:',
        icon: 'fas fa-dumbbell',
        options: [
            { value: 'athlete', label: 'Profesyonel sporcu, günde > 2 saat egzersiz', score: 3 },
            { value: 'regular', label: 'Düzenli spor yapıyorum, günde 1-2 saat', score: 2 },
            { value: 'moderate', label: 'Haftada 2-3 kez egzersiz yapıyorum', score: 1 },
            { value: 'sedentary', label: 'Hareketsiz yaşam tarzım var', score: 0 }
        ]
    },
    {
        id: 'age_group',
        type: 'lifestyle',
        question: 'Yaş grubunuz:',
        icon: 'fas fa-birthday-cake',
        options: [
            { value: 'elderly', label: '65+ yaş (yaşlanma sürecini yavaşlatmak istiyorum)', score: 3 },
            { value: 'middle_aged', label: '40-65 yaş (sağlıklı yaşlanmak istiyorum)', score: 2 },
            { value: 'young_adult', label: '25-40 yaş (genç kalmak istiyorum)', score: 1 },
            { value: 'young', label: '18-25 yaş (preventif sağlık)', score: 0 }
        ]
    }
];

// Global variables
let currentQuestion = 0;
let answers = {};
let questions = [];

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, starting initialization...');
    
    // Get DOM elements
    const vitaminsGrid = document.getElementById('vitaminsGrid');
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const startAssessmentBtn = document.getElementById('startAssessment');
    const assessmentModal = document.getElementById('assessmentModal');
    const resultsModal = document.getElementById('resultsModal');
    const closeModal = document.getElementById('closeModal');
    const closeResultsModal = document.getElementById('closeResultsModal');
    const questionContainer = document.getElementById('questionContainer');
    const progressBar = document.getElementById('progressBar');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const resultsContainer = document.getElementById('resultsContainer');
    
    console.log('Elements found:', {
        vitaminsGrid: !!vitaminsGrid,
        startAssessmentBtn: !!startAssessmentBtn,
        assessmentModal: !!assessmentModal
    });
    
    // Render vitamins
    if (vitaminsGrid) {
        renderVitamins(vitaminsGrid, vitaminsData);
    } else {
        console.error('vitaminsGrid not found!');
    }
    
    // Setup search
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filteredVitamins = vitaminsData.filter(vitamin => 
                vitamin.name.toLowerCase().includes(searchTerm) ||
                vitamin.summary.toLowerCase().includes(searchTerm)
            );
            renderVitamins(vitaminsGrid, filteredVitamins);
        });
    }
    
    // Setup filter buttons
    if (filterButtons) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                const filter = this.dataset.filter;
                let filteredVitamins = vitaminsData;
                
                if (filter !== 'all') {
                    filteredVitamins = vitaminsData.filter(vitamin => vitamin.type === filter);
                }
                
                renderVitamins(vitaminsGrid, filteredVitamins);
            });
        });
    }
    
    // Setup assessment
    if (startAssessmentBtn && assessmentModal) {
        startAssessmentBtn.addEventListener('click', function() {
            console.log('Start assessment clicked');
            currentQuestion = 0;
            answers = {};
            questions = [...assessmentQuestions];
            assessmentModal.style.display = 'block';
            showQuestion(questionContainer, progressBar, prevBtn, nextBtn, submitBtn);
        });
    }
    
    // Setup modal close
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            assessmentModal.style.display = 'none';
        });
    }
    
    if (closeResultsModal) {
        closeResultsModal.addEventListener('click', function() {
            resultsModal.style.display = 'none';
        });
    }
    
    // Setup navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentQuestion > 0) {
                saveCurrentAnswer();
                currentQuestion--;
                showQuestion(questionContainer, progressBar, prevBtn, nextBtn, submitBtn);
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentQuestion < questions.length - 1) {
                saveCurrentAnswer();
                currentQuestion++;
                showQuestion(questionContainer, progressBar, prevBtn, nextBtn, submitBtn);
            }
        });
    }
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            saveCurrentAnswer();
            const recommendations = generateRecommendations();
            showResults(resultsContainer, recommendations);
            assessmentModal.style.display = 'none';
            resultsModal.style.display = 'block';
        });
    }
    
    console.log('Initialization complete');
});

// Render vitamins function
function renderVitamins(container, vitamins) {
    if (!container) return;
    
    container.innerHTML = '';
    
    if (!vitamins || vitamins.length === 0) {
        container.innerHTML = '<div class="loading"><i class="fas fa-search"></i><p>Sonuç bulunamadı</p></div>';
        return;
    }
    
    vitamins.forEach(vitamin => {
        const card = createVitaminCard(vitamin);
        container.appendChild(card);
    });
}

// Create vitamin card
function createVitaminCard(vitamin) {
    const card = document.createElement('div');
    card.className = 'vitamin-card';
    card.dataset.vitaminId = vitamin.id;
    
    card.innerHTML = `
        <div class="vitamin-card-header">
            <div class="vitamin-icon" style="background: ${vitamin.iconColor}">
                <i class="${vitamin.icon}"></i>
            </div>
            <div>
                <div class="vitamin-name">${vitamin.name}</div>
                <div class="vitamin-type">${getTypeName(vitamin.type)}</div>
            </div>
        </div>
        <div class="vitamin-summary">${vitamin.summary}</div>
        <div class="vitamin-details">
            <div class="detail-section">
                <h4><i class="fas fa-pills"></i> Günlük Doz</h4>
                <div class="dosage-info">
                    <strong>${vitamin.details.dailyDose}</strong>
                    <p>${vitamin.details.duration}</p>
                </div>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-heart"></i> Faydaları</h4>
                <ul>
                    ${vitamin.details.benefits.map(benefit => 
                        `<li><span class="benefit-text">${benefit}</span></li>`
                    ).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-exclamation-triangle"></i> Dikkat Edilmesi Gerekenler</h4>
                <ul>
                    ${vitamin.details.warnings.map(warning => 
                        `<li><span class="warning-text">${warning}</span></li>`
                    ).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-vial"></i> Kan Testi</h4>
                <p><strong>${vitamin.details.bloodTest}</strong></p>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-pills"></i> Önerilen Markalar</h4>
                <div class="brand-list">
                    ${vitamin.details.brands.map(brand => 
                        `<span class="brand-tag">${brand}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-clock"></i> Kullanım Bilgileri</h4>
                <ul>
                    <li><span class="detail-label">En İyi Zaman:</span> <span class="detail-value">${vitamin.details.bestTime}</span></li>
                    <li><span class="detail-label">Saklama:</span> <span class="detail-value">${vitamin.details.storage}</span></li>
                    <li><span class="detail-label">Etkileşimler:</span> <span class="detail-value">${vitamin.details.interactions}</span></li>
                </ul>
            </div>
        </div>
    `;
    
    // Add click handler
    card.addEventListener('click', function() {
        document.querySelectorAll('.vitamin-card.expanded').forEach(c => {
            if (c !== this) c.classList.remove('expanded');
        });
        this.classList.toggle('expanded');
    });
    
    return card;
}

// Get type name
function getTypeName(type) {
    const typeNames = {
        'vitamin': 'Vitamin',
        'mineral': 'Mineral',
        'omega': 'Omega-3'
    };
    return typeNames[type] || type;
}

// Show question
function showQuestion(questionContainer, progressBar, prevBtn, nextBtn, submitBtn) {
    if (!questions || questions.length === 0 || !questionContainer) return;
    
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
    
    questionContainer.innerHTML = `
        <div class="question active">
            <h3><i class="${question.icon}"></i> ${question.question}</h3>
            <div class="question-options">
                ${question.options.map(option => `
                    <div class="option" data-value="${option.value}" data-score="${option.score}">
                        <input type="${question.multiple ? 'checkbox' : 'radio'}" 
                               name="question_${question.id}" 
                               value="${option.value}" 
                               id="${question.id}_${option.value}">
                        <label for="${question.id}_${option.value}">${option.label}</label>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Add option click handlers
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const input = this.querySelector('input');
            
            if (question.multiple) {
                input.checked = !input.checked;
                this.classList.toggle('selected', input.checked);
            } else {
                document.querySelectorAll(`input[name="question_${question.id}"]`).forEach(inp => {
                    inp.checked = false;
                    inp.closest('.option').classList.remove('selected');
                });
                input.checked = true;
                this.classList.add('selected');
            }
            
            updateNavigationButtons(prevBtn, nextBtn, submitBtn);
        });
    });
    
    updateNavigationButtons(prevBtn, nextBtn, submitBtn);
}

// Update navigation buttons
function updateNavigationButtons(prevBtn, nextBtn, submitBtn) {
    const hasAnswer = checkCurrentQuestionAnswer();
    
    if (prevBtn) {
        prevBtn.style.display = currentQuestion > 0 ? 'flex' : 'none';
    }
    if (nextBtn) {
        nextBtn.style.display = currentQuestion < questions.length - 1 ? 'flex' : 'none';
        nextBtn.disabled = !hasAnswer;
    }
    if (submitBtn) {
        submitBtn.style.display = currentQuestion === questions.length - 1 ? 'flex' : 'none';
        submitBtn.disabled = !hasAnswer;
    }
}

// Check current question answer
function checkCurrentQuestionAnswer() {
    if (!questions || questions.length === 0) return false;
    
    const question = questions[currentQuestion];
    const checkedInputs = document.querySelectorAll(`input[name="question_${question.id}"]:checked`);
    return checkedInputs.length > 0;
}

// Save current answer
function saveCurrentAnswer() {
    if (!questions || questions.length === 0) return;
    
    const question = questions[currentQuestion];
    const checkedInputs = document.querySelectorAll(`input[name="question_${question.id}"]:checked`);
    
    if (checkedInputs.length > 0) {
        if (question.multiple) {
            answers[question.id] = Array.from(checkedInputs).map(input => ({
                value: input.value,
                score: parseInt(input.closest('.option').dataset.score)
            }));
        } else {
            const selectedInput = checkedInputs[0];
            answers[question.id] = {
                value: selectedInput.value,
                score: parseInt(selectedInput.closest('.option').dataset.score)
            };
        }
    }
}

// Semptom-Vitamin eşleştirme haritası
const symptomVitaminMap = {
    // Fiziksel semptomlar
    'fatigue': ['b12', 'iron', 'vitaminD', 'folate', 'magnesium'],
    'hair_loss': ['iron', 'zinc', 'b12', 'folate', 'vitaminD'],
    'bone_pain': ['vitaminD', 'magnesium', 'calcium'],
    'muscle_cramps': ['magnesium', 'potassium', 'calcium', 'vitaminD'],
    'muscle_weakness': ['vitaminD', 'b12', 'magnesium', 'potassium'],
    'joint_pain': ['omega3', 'vitaminD', 'glucosamine'],
    'dry_skin': ['vitaminA', 'vitaminE', 'omega3', 'zinc'],
    'brittle_nails': ['biotin', 'iron', 'zinc', 'b12'],
    'slow_healing': ['zinc', 'vitaminC', 'vitaminA'],
    'frequent_colds': ['vitaminC', 'zinc', 'vitaminD', 'b12'],
    'night_blindness': ['vitaminA', 'zinc'],
    'bleeding_gums': ['vitaminC', 'vitaminK'],
    
    // Zihinsel semptomlar
    'mood_swings': ['omega3', 'b12', 'folate', 'magnesium', 'vitaminD'],
    'depression': ['omega3', 'b12', 'folate', 'vitaminD', 'magnesium'],
    'anxiety': ['magnesium', 'omega3', 'b12', 'vitaminD'],
    'memory_problems': ['b12', 'omega3', 'folate', 'vitaminD'],
    'concentration_issues': ['b12', 'omega3', 'iron', 'vitaminD'],
    'brain_fog': ['b12', 'omega3', 'iron', 'vitaminD'],
    'irritability': ['magnesium', 'b12', 'omega3'],
    'confusion': ['b12', 'thiamine', 'niacin'],
    
    // Uyku semptomları
    'sleep_issues': ['magnesium', 'melatonin', 'vitaminD', 'b12'],
    'insomnia': ['magnesium', 'melatonin', 'vitaminD'],
    'restless_sleep': ['magnesium', 'iron', 'b12'],
    'early_waking': ['magnesium', 'vitaminD'],
    'night_sweats': ['vitaminD', 'b12', 'iron'],
    'leg_restlessness': ['iron', 'magnesium', 'folate'],
    
    // Sindirim semptomları
    'constipation': ['magnesium', 'fiber', 'probiotics'],
    'diarrhea': ['probiotics', 'zinc', 'electrolytes'],
    'nausea': ['b6', 'ginger', 'b12'],
    'loss_of_appetite': ['zinc', 'b12', 'thiamine'],
    'weight_loss': ['b12', 'thiamine', 'zinc'],
    'stomach_pain': ['probiotics', 'b12', 'magnesium'],
    'bloating': ['probiotics', 'digestive_enzymes']
};

// Generate recommendations
function generateRecommendations() {
    const recommendations = [];
    const addedVitamins = new Set();
    
    // Kan testi sonuçlarına göre öneriler
    const bloodTestRecommendations = generateBloodTestRecommendations();
    bloodTestRecommendations.forEach(rec => {
        recommendations.push(rec);
        addedVitamins.add(rec.vitamin);
    });
    
    // Semptomlara göre öneriler
    const symptomRecommendations = generateSymptomRecommendations(addedVitamins);
    recommendations.push(...symptomRecommendations);
    
    // Yaşam tarzına göre genel öneriler
    const lifestyleRecommendations = generateLifestyleRecommendations(addedVitamins);
    recommendations.push(...lifestyleRecommendations);
    
    return recommendations.sort((a, b) => {
        const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
}

// Kan testi sonuçlarına göre öneriler
function generateBloodTestRecommendations() {
    const recommendations = [];
    
    // Vitamin D
    if (answers.vitaminD && answers.vitaminD.score >= 2) {
        const priority = answers.vitaminD.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'vitaminD',
            priority: priority,
            reason: getVitaminDReason(answers.vitaminD.score, answers.sun_exposure?.score || 0),
            dosage: getVitaminDDosage(answers.vitaminD.score),
            duration: '3-6 ay, sonra tekrar test'
        });
    }
    
    // B12
    if (answers.b12 && answers.b12.score >= 2) {
        const priority = answers.b12.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'b12',
            priority: priority,
            reason: getB12Reason(answers.b12.score),
            dosage: getB12Dosage(answers.b12.score),
            duration: '3-6 ay, sonra tekrar test'
        });
    }
    
    // Demir
    if (answers.iron && answers.iron.score >= 2) {
        const priority = answers.iron.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'iron',
            priority: priority,
            reason: getIronReason(answers.iron.score),
            dosage: getIronDosage(answers.iron.score),
            duration: '2-3 ay, sonra tekrar test'
        });
    }
    
    // Magnezyum
    if (answers.magnesium && answers.magnesium.score >= 2) {
        const priority = answers.magnesium.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'magnesium',
            priority: priority,
            reason: getMagnesiumReason(answers.magnesium.score),
            dosage: getMagnesiumDosage(answers.magnesium.score),
            duration: '2-3 ay, sonra tekrar test'
        });
    }
    
    // Folat
    if (answers.folate && answers.folate.score >= 2) {
        const priority = answers.folate.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'folate',
            priority: priority,
            reason: getFolateReason(answers.folate.score),
            dosage: getFolateDosage(answers.folate.score),
            duration: '3-6 ay, sonra tekrar test'
        });
    }
    
    // Çinko
    if (answers.zinc && answers.zinc.score >= 2) {
        const priority = answers.zinc.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'zinc',
            priority: priority,
            reason: getZincReason(answers.zinc.score),
            dosage: getZincDosage(answers.zinc.score),
            duration: '2-3 ay, sonra tekrar test'
        });
    }
    
    // Omega-3 (kan testi yok, sadece yaşam tarzı)
    // C Vitamini (kan testi yok, sadece yaşam tarzı)
    
    return recommendations;
}

// Semptomlara göre öneriler
function generateSymptomRecommendations(addedVitamins) {
    const recommendations = [];
    const symptomScores = {};
    
    // Tüm semptomları topla
    ['physical_symptoms', 'mental_symptoms', 'sleep_symptoms', 'digestive_symptoms'].forEach(symptomGroup => {
        if (answers[symptomGroup]) {
            answers[symptomGroup].forEach(symptom => {
                const vitaminList = symptomVitaminMap[symptom.value] || [];
                vitaminList.forEach(vitamin => {
                    if (!symptomScores[vitamin]) {
                        symptomScores[vitamin] = 0;
                    }
                    symptomScores[vitamin] += symptom.score;
                });
            });
        }
    });
    
    // Semptom skorlarına göre öneriler oluştur
    Object.entries(symptomScores).forEach(([vitamin, score]) => {
        if (score >= 2 && !addedVitamins.has(vitamin)) {
            const priority = score >= 4 ? 'high' : score >= 3 ? 'medium' : 'low';
            const vitaminData = vitaminsData.find(v => v.id === vitamin);
            
            if (vitaminData) {
                recommendations.push({
                    vitamin: vitamin,
                    priority: priority,
                    reason: getSymptomBasedReason(vitamin, score),
                    dosage: getSymptomBasedDosage(vitamin, score),
                    duration: getSymptomBasedDuration(vitamin)
                });
            }
        }
    });
    
    return recommendations;
}

// Yaşam tarzına göre öneriler
function generateLifestyleRecommendations(addedVitamins) {
    const recommendations = [];
    
    // Omega-3 yaşam tarzı önerisi
    if (answers.omega3_lifestyle && answers.omega3_lifestyle.score >= 2 && !addedVitamins.has('omega3')) {
        const priority = answers.omega3_lifestyle.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'omega3',
            priority: priority,
            reason: getOmega3LifestyleReason(answers.omega3_lifestyle.score, answers.heart_health?.score || 0, answers.exercise_level?.score || 0),
            dosage: getOmega3LifestyleDosage(answers.omega3_lifestyle.score),
            duration: 'Sürekli kullanım'
        });
    }
    
    // C Vitamini yaşam tarzı önerisi
    if (answers.vitaminC_lifestyle && answers.vitaminC_lifestyle.score >= 2 && !addedVitamins.has('vitaminC')) {
        const priority = answers.vitaminC_lifestyle.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'vitaminC',
            priority: priority,
            reason: getVitaminCLifestyleReason(answers.vitaminC_lifestyle.score, answers.smoking?.score || 0),
            dosage: getVitaminCLifestyleDosage(answers.vitaminC_lifestyle.score),
            duration: 'Sürekli kullanım'
        });
    }
    
    // Güneş ışığı eksikliği - D vitamini
    if (answers.sun_exposure && answers.sun_exposure.score >= 2 && !addedVitamins.has('vitaminD')) {
        recommendations.push({
            vitamin: 'vitaminD',
            priority: 'medium',
            reason: 'Güneş ışığına yetersiz maruz kalma nedeniyle D vitamini takviyesi önerilir.',
            dosage: '1000-2000 IU/gün',
            duration: 'Sürekli kullanım'
        });
    }
    
    // Stres - Magnezyum
    if (answers.stress && answers.stress.score >= 2 && !addedVitamins.has('magnesium')) {
        recommendations.push({
            vitamin: 'magnesium',
            priority: 'medium',
            reason: 'Yüksek stres seviyesi nedeniyle magnezyum takviyesi önerilir.',
            dosage: '200-400 mg/gün',
            duration: '3-6 ay'
        });
    }
    
    // Alkol tüketimi - B vitaminleri
    if (answers.alcohol && answers.alcohol.score >= 1 && !addedVitamins.has('b12')) {
        recommendations.push({
            vitamin: 'b12',
            priority: 'medium',
            reason: 'Alkol tüketimi B12 emilimini azaltır, takviye önerilir.',
            dosage: '500-1000 mcg/gün',
            duration: 'Sürekli kullanım'
        });
    }
    
    // Sigara - C vitamini (ekstra)
    if (answers.smoking && answers.smoking.score >= 1 && !addedVitamins.has('vitaminC')) {
        recommendations.push({
            vitamin: 'vitaminC',
            priority: 'high',
            reason: 'Sigara kullanımı C vitamini ihtiyacını artırır, yüksek doz takviye önerilir.',
            dosage: '1000-2000 mg/gün',
            duration: 'Sürekli kullanım'
        });
    }
    
    // Kalp sağlığı - Omega-3 (ekstra)
    if (answers.heart_health && answers.heart_health.score >= 2 && !addedVitamins.has('omega3')) {
        recommendations.push({
            vitamin: 'omega3',
            priority: 'high',
            reason: 'Kalp sağlığı risk faktörleriniz nedeniyle Omega-3 takviyesi önerilir.',
            dosage: '2000-3000 mg/gün',
            duration: 'Sürekli kullanım'
        });
    }
    
    // Spor yapma - Magnezyum ve Omega-3
    if (answers.exercise_level && answers.exercise_level.score >= 2) {
        if (!addedVitamins.has('magnesium')) {
            recommendations.push({
                vitamin: 'magnesium',
                priority: 'medium',
                reason: 'Düzenli egzersiz yapmanız nedeniyle magnezyum takviyesi önerilir.',
                dosage: '300-400 mg/gün',
                duration: 'Sürekli kullanım'
            });
        }
        if (!addedVitamins.has('omega3')) {
            recommendations.push({
                vitamin: 'omega3',
                priority: 'medium',
                reason: 'Düzenli egzersiz yapmanız nedeniyle Omega-3 takviyesi önerilir.',
                dosage: '1500-2000 mg/gün',
                duration: 'Sürekli kullanım'
            });
        }
    }
    
    // Yaşlanma - Antioksidanlar
    if (answers.age_group && answers.age_group.score >= 2) {
        if (!addedVitamins.has('vitaminC')) {
            recommendations.push({
                vitamin: 'vitaminC',
                priority: 'medium',
                reason: 'Sağlıklı yaşlanma için C vitamini takviyesi önerilir.',
                dosage: '500-1000 mg/gün',
                duration: 'Sürekli kullanım'
            });
        }
    }
    
    return recommendations;
}

// Semptom bazlı neden açıklamaları
function getSymptomBasedReason(vitamin, score) {
    const reasons = {
        'magnesium': 'Kas krampları, uyku problemleri ve stres semptomlarınız nedeniyle magnezyum takviyesi önerilir.',
        'iron': 'Yorgunluk, saç dökülmesi ve konsantrasyon problemleriniz nedeniyle demir takviyesi önerilir.',
        'b12': 'Enerji eksikliği, hafıza problemleri ve ruh hali değişiklikleriniz nedeniyle B12 takviyesi önerilir.',
        'vitaminD': 'Kemik ağrıları, kas güçsüzlüğü ve ruh hali problemleriniz nedeniyle D vitamini takviyesi önerilir.',
        'omega3': 'Eklem ağrıları, depresyon ve inflamasyon semptomlarınız nedeniyle Omega-3 takviyesi önerilir.',
        'zinc': 'Yavaş yara iyileşmesi, sık enfeksiyon ve cilt problemleriniz nedeniyle çinko takviyesi önerilir.',
        'folate': 'Depresyon, hafıza problemleri ve saç dökülmesi semptomlarınız nedeniyle folat takviyesi önerilir.',
        'vitaminC': 'Sık soğuk algınlığı, yavaş yara iyileşmesi ve diş eti kanaması semptomlarınız nedeniyle C vitamini takviyesi önerilir.'
    };
    return reasons[vitamin] || `${vitamin} semptomlarınız nedeniyle takviye önerilir.`;
}

// Semptom bazlı dozajlar
function getSymptomBasedDosage(vitamin, score) {
    const dosages = {
        'magnesium': score >= 4 ? '300-400 mg/gün' : '200-300 mg/gün',
        'iron': score >= 4 ? '18-30 mg/gün' : '15-18 mg/gün',
        'b12': score >= 4 ? '1000-2500 mcg/gün' : '500-1000 mcg/gün',
        'vitaminD': score >= 4 ? '3000-4000 IU/gün' : '2000-3000 IU/gün',
        'omega3': score >= 4 ? '2000-3000 mg/gün' : '1000-2000 mg/gün',
        'zinc': score >= 4 ? '15-25 mg/gün' : '10-15 mg/gün',
        'folate': score >= 4 ? '800-1000 mcg/gün' : '400-800 mcg/gün',
        'vitaminC': score >= 4 ? '1000-2000 mg/gün' : '500-1000 mg/gün'
    };
    return dosages[vitamin] || 'Doktor önerisi ile kullanın';
}

// Semptom bazlı kullanım süreleri
function getSymptomBasedDuration(vitamin) {
    const durations = {
        'magnesium': '2-3 ay, sonra tekrar test',
        'iron': '2-3 ay, sonra tekrar test',
        'b12': '3-6 ay, sonra tekrar test',
        'vitaminD': '3-6 ay, sonra tekrar test',
        'omega3': '3-6 ay, sonra tekrar test',
        'zinc': '2-3 ay, sonra tekrar test',
        'folate': '3-6 ay, sonra tekrar test',
        'vitaminC': 'Sürekli kullanım'
    };
    return durations[vitamin] || '3-6 ay';
}

// Kan testi neden açıklamaları
function getVitaminDReason(score, sunExposure) {
    if (score >= 3) return 'D vitamini eksikliğiniz ciddi seviyede. Kemik sağlığı ve bağışıklık sistemi için acil takviye gerekli.';
    if (score === 2) return 'D vitamini seviyeniz yetersiz. Güneş ışığına yetersiz maruz kalma ve düşük seviye nedeniyle takviye önerilir.';
    return 'D vitamini seviyeniz normal aralıkta.';
}

function getVitaminDDosage(score) {
    if (score >= 3) return '4000-5000 IU/gün (D3 formu)';
    if (score === 2) return '2000-3000 IU/gün (D3 formu)';
    return '1000-2000 IU/gün (D3 formu)';
}

function getB12Reason(score) {
    if (score >= 3) return 'B12 eksikliğiniz ciddi seviyede. Sinir sistemi ve enerji üretimi için acil takviye gerekli.';
    if (score === 2) return 'B12 seviyeniz düşük. Hafıza problemleri ve yorgunluk yaşıyorsanız takviye önerilir.';
    return 'B12 seviyeniz normal aralıkta.';
}

function getB12Dosage(score) {
    if (score >= 3) return '1000-2500 mcg/gün (sublingual)';
    if (score === 2) return '500-1000 mcg/gün (sublingual)';
    return '250-500 mcg/gün (sublingual)';
}

function getIronReason(score) {
    if (score >= 3) return 'Demir eksikliğiniz ciddi seviyede. Anemi riski ve yorgunluk için acil takviye gerekli.';
    if (score === 2) return 'Demir depolarınız düşük. Saç dökülmesi ve yorgunluk yaşıyorsanız takviye önerilir.';
    return 'Demir seviyeniz normal aralıkta.';
}

function getIronDosage(score) {
    if (score >= 3) return '18-30 mg/gün (C vitamini ile birlikte)';
    if (score === 2) return '15-18 mg/gün (C vitamini ile birlikte)';
    return '8-15 mg/gün (C vitamini ile birlikte)';
}

function getMagnesiumReason(score) {
    if (score >= 3) return 'Magnezyum eksikliğiniz ciddi seviyede. Kas krampları ve uyku problemleri için acil takviye gerekli.';
    if (score === 2) return 'Magnezyum seviyeniz düşük. Stres ve kas problemleri yaşıyorsanız takviye önerilir.';
    return 'Magnezyum seviyeniz normal aralıkta.';
}

function getMagnesiumDosage(score) {
    if (score >= 3) return '300-400 mg/gün (elemental)';
    if (score === 2) return '200-300 mg/gün (elemental)';
    return '100-200 mg/gün (elemental)';
}

function getFolateReason(score) {
    if (score >= 3) return 'Folat eksikliğiniz ciddi seviyede. DNA sentezi ve kalp sağlığı için acil takviye gerekli.';
    if (score === 2) return 'Folat seviyeniz düşük. Depresyon ve hafıza problemleri yaşıyorsanız takviye önerilir.';
    return 'Folat seviyeniz normal aralıkta.';
}

function getFolateDosage(score) {
    if (score >= 3) return '800-1000 mcg/gün (metilfolat)';
    if (score === 2) return '400-800 mcg/gün (metilfolat)';
    return '200-400 mcg/gün (metilfolat)';
}

function getZincReason(score) {
    if (score >= 3) return 'Çinko eksikliğiniz ciddi seviyede. Bağışıklık sistemi ve yara iyileşmesi için acil takviye gerekli.';
    if (score === 2) return 'Çinko seviyeniz düşük. Sık enfeksiyon ve cilt problemleri yaşıyorsanız takviye önerilir.';
    return 'Çinko seviyeniz normal aralıkta.';
}

function getZincDosage(score) {
    if (score >= 3) return '15-25 mg/gün';
    if (score === 2) return '10-15 mg/gün';
    return '8-10 mg/gün';
}

function getOmega3Reason(score) {
    if (score >= 3) return 'Omega-3 eksikliğiniz ciddi seviyede. Kalp ve beyin sağlığı için acil takviye gerekli.';
    if (score === 2) return 'Omega-3 seviyeniz düşük. İnflamasyon ve ruh hali problemleri yaşıyorsanız takviye önerilir.';
    return 'Omega-3 seviyeniz normal aralıkta.';
}

function getOmega3Dosage(score) {
    if (score >= 3) return '2000-3000 mg/gün';
    if (score === 2) return '1000-2000 mg/gün';
    return '500-1000 mg/gün';
}

function getVitaminCReason(score) {
    if (score >= 3) return 'C vitamini eksikliğiniz ciddi seviyede. Bağışıklık sistemi ve kolajen sentezi için acil takviye gerekli.';
    if (score === 2) return 'C vitamini seviyeniz düşük. Sık enfeksiyon ve yavaş yara iyileşmesi yaşıyorsanız takviye önerilir.';
    return 'C vitamini seviyeniz normal aralıkta.';
}

function getVitaminCDosage(score) {
    if (score >= 3) return '1000-2000 mg/gün';
    if (score === 2) return '500-1000 mg/gün';
    return '250-500 mg/gün';
}

// Yaşam tarzı bazlı neden açıklamaları
function getOmega3LifestyleReason(omega3Score, heartScore, exerciseScore) {
    if (omega3Score >= 3) {
        if (heartScore >= 2) {
            return 'Kalp/damar sağlığınız ve yaşam tarzınız nedeniyle Omega-3 takviyesi önerilir. Kalp sağlığını destekler ve inflamasyonu azaltır.';
        } else if (exerciseScore >= 2) {
            return 'Düzenli egzersiz yapmanız nedeniyle Omega-3 takviyesi önerilir. Kas iyileşmesini hızlandırır ve performansı artırır.';
        } else {
            return 'Genç kalmak ve sağlıklı yaşlanmak için Omega-3 takviyesi önerilir. Beyin sağlığını destekler.';
        }
    } else if (omega3Score === 2) {
        return 'Orta yaş grubunda olduğunuz için Omega-3 takviyesi önerilir. Genel sağlık ve beyin fonksiyonları için faydalıdır.';
    }
    return 'Omega-3 seviyeniz yeterli görünüyor.';
}

function getOmega3LifestyleDosage(score) {
    if (score >= 3) return '2000-3000 mg/gün';
    if (score === 2) return '1000-2000 mg/gün';
    return '500-1000 mg/gün';
}

function getVitaminCLifestyleReason(vitaminCScore, smokingScore) {
    if (vitaminCScore >= 3) {
        if (smokingScore >= 1) {
            return 'Sigara kullanımınız ve sık hasta olmanız nedeniyle yüksek doz C vitamini takviyesi önerilir. Bağışıklık sisteminizi güçlendirir.';
        } else {
            return 'Sık hasta olmanız ve yavaş yara iyileşmesi nedeniyle C vitamini takviyesi önerilir. Bağışıklık sisteminizi güçlendirir.';
        }
    } else if (vitaminCScore === 2) {
        return 'Orta yaş grubunda olduğunuz için C vitamini takviyesi önerilir. Genel sağlık ve bağışıklık sistemi için faydalıdır.';
    }
    return 'C vitamini seviyeniz yeterli görünüyor.';
}

function getVitaminCLifestyleDosage(score) {
    if (score >= 3) return '1000-2000 mg/gün';
    if (score === 2) return '500-1000 mg/gün';
    return '250-500 mg/gün';
}

// Show results
function showResults(container, recommendations) {
    if (!container) return;
    
    const vitaminMap = {
        'vitaminD': vitaminsData.find(v => v.id === 'vitaminD'),
        'b12': vitaminsData.find(v => v.id === 'b12'),
        'iron': vitaminsData.find(v => v.id === 'iron'),
        'magnesium': vitaminsData.find(v => v.id === 'magnesium'),
        'folate': vitaminsData.find(v => v.id === 'folate'),
        'zinc': vitaminsData.find(v => v.id === 'zinc'),
        'omega3': vitaminsData.find(v => v.id === 'omega3'),
        'vitaminC': vitaminsData.find(v => v.id === 'vitaminC')
    };
    
    container.innerHTML = `
        <div class="result-section">
            <h3><i class="fas fa-chart-line"></i> Değerlendirme Sonuçları</h3>
            <p>Kan testi sonuçlarınız ve semptomlarınıza göre aşağıdaki vitamin/mineral takviyeleri önerilmektedir:</p>
        </div>
        
        ${recommendations.length > 0 ? recommendations.map(rec => {
            const vitamin = vitaminMap[rec.vitamin];
            return `
                <div class="recommendation-card priority-${rec.priority}">
                    <h4>
                        <i class="${vitamin?.icon || 'fas fa-pills'}"></i>
                        ${vitamin?.name || rec.vitamin}
                        <span class="priority-badge">${rec.priority === 'high' ? 'Yüksek Öncelik' : 'Orta Öncelik'}</span>
                    </h4>
                    <p><strong>Önerilen Doz:</strong> ${rec.dosage}</p>
                    <p><strong>Kullanım Süresi:</strong> ${rec.duration}</p>
                    <p><strong>Neden:</strong> ${rec.reason}</p>
                    ${vitamin ? `
                        <div style="margin-top: 1rem;">
                            <strong>Önerilen Markalar:</strong>
                            <div class="brand-list">
                                ${vitamin.details.brands.map(brand => 
                                    `<span class="brand-tag">${brand}</span>`
                                ).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('') : `
            <div class="result-section">
                <h3><i class="fas fa-check-circle"></i> Tebrikler!</h3>
                <p>Kan testi sonuçlarınız normal aralıkta görünüyor.</p>
            </div>
        `}
        
        <div class="result-section">
            <h3><i class="fas fa-exclamation-triangle"></i> Önemli Uyarılar</h3>
            <ul>
                <li>Bu öneriler genel bilgilendirme amaçlıdır</li>
                <li>Ciddi sağlık sorunlarınız varsa mutlaka doktorunuza danışın</li>
                <li>Takviye kullanmaya başlamadan önce doktor onayı alın</li>
            </ul>
        </div>
    `;
}
