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

// DOM elementleri - sayfa yüklendikten sonra alınacak
let vitaminsGrid;
let searchInput;
let filterButtons;
let startAssessmentBtn;
let assessmentModal;
let resultsModal;
let closeModal;
let closeResultsModal;
let questionContainer;
let progressBar;
let prevBtn;
let nextBtn;
let submitBtn;
let resultsContainer;

// Assessment state
let currentQuestion = 0;
let answers = {};
let questions = [];

// Assessment questions data
const assessmentQuestions = [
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
        id: 'omega3',
        type: 'bloodTest',
        question: 'Omega-3 indeksiniz nedir?',
        icon: 'fas fa-fish',
        options: [
            { value: 'deficient', label: 'Eksik (< 4%)', score: 3 },
            { value: 'low', label: 'Düşük (4-6%)', score: 2 },
            { value: 'normal', label: 'Normal (6-8%)', score: 1 },
            { value: 'optimal', label: 'Optimal (> 8%)', score: 0 }
        ]
    },
    {
        id: 'symptoms',
        type: 'symptoms',
        question: 'Hangi semptomları yaşıyorsunuz? (Birden fazla seçebilirsiniz)',
        icon: 'fas fa-heartbeat',
        options: [
            { value: 'fatigue', label: 'Kronik yorgunluk', score: 1 },
            { value: 'hair_loss', label: 'Saç dökülmesi', score: 1 },
            { value: 'bone_pain', label: 'Kemik ağrıları', score: 1 },
            { value: 'muscle_cramps', label: 'Kas krampları', score: 1 },
            { value: 'mood_swings', label: 'Ruh hali değişiklikleri', score: 1 },
            { value: 'sleep_issues', label: 'Uyku problemleri', score: 1 },
            { value: 'memory_problems', label: 'Hafıza problemleri', score: 1 },
            { value: 'frequent_colds', label: 'Sık soğuk algınlığı', score: 1 },
            { value: 'dry_skin', label: 'Kuru cilt', score: 1 },
            { value: 'brittle_nails', label: 'Kırılgan tırnaklar', score: 1 }
        ],
        multiple: true
    },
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
    }
];

// Sayfa yüklendiğinde vitaminleri göster
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...'); // Debug için
    
    // DOM elementlerini al
    vitaminsGrid = document.getElementById('vitaminsGrid');
    searchInput = document.getElementById('searchInput');
    filterButtons = document.querySelectorAll('.filter-btn');
    startAssessmentBtn = document.getElementById('startAssessment');
    assessmentModal = document.getElementById('assessmentModal');
    resultsModal = document.getElementById('resultsModal');
    closeModal = document.getElementById('closeModal');
    closeResultsModal = document.getElementById('closeResultsModal');
    questionContainer = document.getElementById('questionContainer');
    progressBar = document.getElementById('progressBar');
    prevBtn = document.getElementById('prevBtn');
    nextBtn = document.getElementById('nextBtn');
    submitBtn = document.getElementById('submitBtn');
    resultsContainer = document.getElementById('resultsContainer');
    
    console.log('DOM elements found:', {
        vitaminsGrid: !!vitaminsGrid,
        searchInput: !!searchInput,
        filterButtons: filterButtons.length,
        startAssessmentBtn: !!startAssessmentBtn,
        assessmentModal: !!assessmentModal,
        resultsModal: !!resultsModal
    });
    
    renderVitamins(vitaminsData);
    setupEventListeners();
    setupAssessmentListeners();
    console.log('Initialization complete'); // Debug için
});

// Event listener'ları ayarla
function setupEventListeners() {
    console.log('Setting up event listeners...'); // Debug için
    
    // Arama fonksiyonu
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filteredVitamins = vitaminsData.filter(vitamin => 
                vitamin.name.toLowerCase().includes(searchTerm) ||
                vitamin.summary.toLowerCase().includes(searchTerm)
            );
            renderVitamins(filteredVitamins);
        });
    } else {
        console.error('searchInput not found!');
    }

    // Filtre butonları
    if (filterButtons && filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Aktif butonu güncelle
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const filter = this.dataset.filter;
                let filteredVitamins = vitaminsData;

                if (filter !== 'all') {
                    filteredVitamins = vitaminsData.filter(vitamin => vitamin.type === filter);
                }

                renderVitamins(filteredVitamins);
            });
        });
    } else {
        console.error('filterButtons not found!');
    }
    
    console.log('Event listeners set up successfully'); // Debug için
}

// Vitaminleri render et
function renderVitamins(vitamins) {
    console.log('Rendering vitamins:', vitamins ? vitamins.length : 'undefined'); // Debug için
    
    if (!vitaminsGrid) {
        console.error('vitaminsGrid not found!');
        return;
    }
    
    if (!vitamins) {
        console.error('vitamins data is undefined!');
        return;
    }
    
    vitaminsGrid.innerHTML = '';

    if (vitamins.length === 0) {
        vitaminsGrid.innerHTML = '<div class="loading"><i class="fas fa-search"></i><p>Sonuç bulunamadı</p></div>';
        return;
    }

    vitamins.forEach(vitamin => {
        const vitaminCard = createVitaminCard(vitamin);
        if (vitaminCard) {
            vitaminsGrid.appendChild(vitaminCard);
        }
    });
    
    console.log('Vitamins rendered successfully'); // Debug için
}

// Vitamin kartı oluştur
function createVitaminCard(vitamin) {
    console.log('Creating vitamin card for:', vitamin ? vitamin.name : 'undefined');
    
    if (!vitamin) {
        console.error('Vitamin data is undefined!');
        return null;
    }
    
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

    // Kart tıklama olayı
    card.addEventListener('click', function() {
        // Diğer kartları kapat
        document.querySelectorAll('.vitamin-card.expanded').forEach(c => {
            if (c !== this) c.classList.remove('expanded');
        });
        
        // Bu kartı aç/kapat
        this.classList.toggle('expanded');
    });

    console.log('Vitamin card created successfully for:', vitamin.name);
    return card;
}

// Tip adını getir
function getTypeName(type) {
    const typeNames = {
        'vitamin': 'Vitamin',
        'mineral': 'Mineral',
        'omega': 'Omega-3'
    };
    return typeNames[type] || type;
}

// Assessment event listeners
function setupAssessmentListeners() {
    console.log('Setting up assessment listeners...'); // Debug için
    
    if (startAssessmentBtn) {
        console.log('startAssessmentBtn found, adding listener');
        startAssessmentBtn.addEventListener('click', startAssessment);
    } else {
        console.error('startAssessmentBtn not found!');
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', closeAssessmentModal);
    }
    if (closeResultsModal) {
        closeResultsModal.addEventListener('click', closeResultsModal);
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', previousQuestion);
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }
    if (submitBtn) {
        submitBtn.addEventListener('click', submitAssessment);
    }
    
    // Modal dışına tıklandığında kapat
    if (assessmentModal) {
        assessmentModal.addEventListener('click', function(e) {
            if (e.target === assessmentModal) {
                closeAssessmentModal();
            }
        });
    }
    
    if (resultsModal) {
        resultsModal.addEventListener('click', function(e) {
            if (e.target === resultsModal) {
                closeResultsModal();
            }
        });
    }
    
    console.log('Assessment listeners set up successfully'); // Debug için
}

// Assessment functions
function startAssessment() {
    console.log('Assessment started'); // Debug için
    currentQuestion = 0;
    answers = {};
    questions = [...assessmentQuestions];
    if (assessmentModal) {
        assessmentModal.classList.add('show');
        assessmentModal.style.display = 'block';
    }
    showQuestion();
}

function closeAssessmentModal() {
    if (assessmentModal) {
        assessmentModal.classList.remove('show');
        assessmentModal.style.display = 'none';
    }
    currentQuestion = 0;
    answers = {};
}

function closeResultsModal() {
    if (resultsModal) {
        resultsModal.classList.remove('show');
        resultsModal.style.display = 'none';
    }
}

function showQuestion() {
    console.log('Showing question:', currentQuestion); // Debug için
    
    if (!questions || questions.length === 0) {
        console.error('No questions available!');
        return;
    }
    
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
    
    if (questionContainer) {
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
        
        // Option click handlers
        document.querySelectorAll('.option').forEach(option => {
            option.addEventListener('click', function() {
                const question = questions[currentQuestion];
                const input = this.querySelector('input');
                
                if (question.multiple) {
                    input.checked = !input.checked;
                    if (input.checked) {
                        this.classList.add('selected');
                    } else {
                        this.classList.remove('selected');
                    }
                } else {
                    // Single choice - unselect others
                    document.querySelectorAll(`input[name="question_${question.id}"]`).forEach(inp => {
                        inp.checked = false;
                        inp.closest('.option').classList.remove('selected');
                    });
                    input.checked = true;
                    this.classList.add('selected');
                }
                
                updateNavigationButtons();
            });
        });
    }
    
    updateNavigationButtons();
}

function updateNavigationButtons() {
    if (!questions || questions.length === 0) {
        console.error('No questions available for navigation!');
        return;
    }
    
    const question = questions[currentQuestion];
    const hasAnswer = checkCurrentQuestionAnswer();
    
    if (prevBtn) {
        prevBtn.style.display = currentQuestion > 0 ? 'flex' : 'none';
    }
    if (nextBtn) {
        nextBtn.style.display = currentQuestion < questions.length - 1 ? 'flex' : 'none';
    }
    if (submitBtn) {
        submitBtn.style.display = currentQuestion === questions.length - 1 ? 'flex' : 'none';
    }
    
    if (currentQuestion < questions.length - 1) {
        if (nextBtn) {
            nextBtn.disabled = !hasAnswer;
        }
    } else {
        if (submitBtn) {
            submitBtn.disabled = !hasAnswer;
        }
    }
}

function checkCurrentQuestionAnswer() {
    if (!questions || questions.length === 0) {
        console.error('No questions available for answer check!');
        return false;
    }
    
    const question = questions[currentQuestion];
    const checkedInputs = document.querySelectorAll(`input[name="question_${question.id}"]:checked`);
    return checkedInputs.length > 0;
}

function previousQuestion() {
    console.log('Previous question clicked, current:', currentQuestion);
    if (currentQuestion > 0) {
        saveCurrentAnswer();
        currentQuestion--;
        showQuestion();
    }
}

function nextQuestion() {
    console.log('Next question clicked, current:', currentQuestion);
    if (currentQuestion < questions.length - 1) {
        saveCurrentAnswer();
        currentQuestion++;
        showQuestion();
    }
}

function saveCurrentAnswer() {
    if (!questions || questions.length === 0) {
        console.error('No questions available for saving answer!');
        return;
    }
    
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
        console.log('Answer saved for question:', question.id, answers[question.id]);
    }
}

function submitAssessment() {
    console.log('Submitting assessment...');
    saveCurrentAnswer();
    const recommendations = generateRecommendations();
    console.log('Generated recommendations:', recommendations.length);
    showResults(recommendations);
    if (assessmentModal) {
        assessmentModal.classList.remove('show');
        assessmentModal.style.display = 'none';
    }
    if (resultsModal) {
        resultsModal.classList.add('show');
        resultsModal.style.display = 'block';
    }
}

// AI Recommendation Algorithm
function generateRecommendations() {
    console.log('Generating recommendations...');
    console.log('Answers:', answers);
    const recommendations = [];
    
    // Vitamin D recommendation
    if (answers.vitaminD && answers.vitaminD.score >= 2) {
        const priority = answers.vitaminD.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'vitaminD',
            priority: priority,
            reason: getVitaminDReason(answers.vitaminD.score, answers.sun_exposure?.score || 0),
            dosage: getVitaminDDosage(answers.vitaminD.score),
            duration: '3-6 ay, sonra tekrar test'
        });
        console.log('Added Vitamin D recommendation');
    }
    
    // B12 recommendation
    if (answers.b12 && answers.b12.score >= 2) {
        const priority = answers.b12.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'b12',
            priority: priority,
            reason: getB12Reason(answers.b12.score, answers.symptoms),
            dosage: getB12Dosage(answers.b12.score),
            duration: '3-6 ay, sonra tekrar test'
        });
    }
    
    // Iron recommendation
    if (answers.iron && answers.iron.score >= 2) {
        const priority = answers.iron.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'iron',
            priority: priority,
            reason: getIronReason(answers.iron.score, answers.symptoms),
            dosage: getIronDosage(answers.iron.score),
            duration: '2-3 ay, sonra tekrar test'
        });
    }
    
    // Magnesium recommendation
    if (answers.magnesium && answers.magnesium.score >= 2) {
        const priority = answers.magnesium.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'magnesium',
            priority: priority,
            reason: getMagnesiumReason(answers.magnesium.score, answers.symptoms),
            dosage: getMagnesiumDosage(answers.magnesium.score),
            duration: '2-3 ay, sonra tekrar test'
        });
    }
    
    // Folate recommendation
    if (answers.folate && answers.folate.score >= 2) {
        const priority = answers.folate.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'folate',
            priority: priority,
            reason: getFolateReason(answers.folate.score, answers.symptoms),
            dosage: getFolateDosage(answers.folate.score),
            duration: '3-6 ay, sonra tekrar test'
        });
    }
    
    // Zinc recommendation
    if (answers.zinc && answers.zinc.score >= 2) {
        const priority = answers.zinc.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'zinc',
            priority: priority,
            reason: getZincReason(answers.zinc.score, answers.symptoms),
            dosage: getZincDosage(answers.zinc.score),
            duration: '2-3 ay, sonra tekrar test'
        });
    }
    
    // Omega-3 recommendation
    if (answers.omega3 && answers.omega3.score >= 2) {
        const priority = answers.omega3.score >= 3 ? 'high' : 'medium';
        recommendations.push({
            vitamin: 'omega3',
            priority: priority,
            reason: getOmega3Reason(answers.omega3.score, answers.symptoms),
            dosage: getOmega3Dosage(answers.omega3.score),
            duration: '3-6 ay, sonra tekrar test'
        });
    }
    
    // General recommendations based on symptoms
    if (answers.symptoms) {
        const symptoms = answers.symptoms.map(s => s.value);
        
        // Vitamin C for frequent colds
        if (symptoms.includes('frequent_colds') && !recommendations.find(r => r.vitamin === 'vitaminC')) {
            recommendations.push({
                vitamin: 'vitaminC',
                priority: 'medium',
                reason: 'Sık soğuk algınlığı yaşadığınız için bağışıklık sisteminizi desteklemek için önerilir.',
                dosage: '500-1000 mg/gün',
                duration: 'Sürekli kullanım'
            });
        }
    }
    
    return recommendations.sort((a, b) => {
        const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
}

// Reason and dosage functions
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

function getB12Reason(score, symptoms) {
    if (score >= 3) return 'B12 eksikliğiniz ciddi seviyede. Sinir sistemi ve enerji üretimi için acil takviye gerekli.';
    if (score === 2) return 'B12 seviyeniz düşük. Hafıza problemleri ve yorgunluk yaşıyorsanız takviye önerilir.';
    return 'B12 seviyeniz normal aralıkta.';
}

function getB12Dosage(score) {
    if (score >= 3) return '1000-2500 mcg/gün (sublingual)';
    if (score === 2) return '500-1000 mcg/gün (sublingual)';
    return '250-500 mcg/gün (sublingual)';
}

function getIronReason(score, symptoms) {
    if (score >= 3) return 'Demir eksikliğiniz ciddi seviyede. Anemi riski ve yorgunluk için acil takviye gerekli.';
    if (score === 2) return 'Demir depolarınız düşük. Saç dökülmesi ve yorgunluk yaşıyorsanız takviye önerilir.';
    return 'Demir seviyeniz normal aralıkta.';
}

function getIronDosage(score) {
    if (score >= 3) return '18-30 mg/gün (C vitamini ile birlikte)';
    if (score === 2) return '15-18 mg/gün (C vitamini ile birlikte)';
    return '8-15 mg/gün (C vitamini ile birlikte)';
}

function getMagnesiumReason(score, symptoms) {
    if (score >= 3) return 'Magnezyum eksikliğiniz ciddi seviyede. Kas krampları ve uyku problemleri için acil takviye gerekli.';
    if (score === 2) return 'Magnezyum seviyeniz düşük. Stres ve kas problemleri yaşıyorsanız takviye önerilir.';
    return 'Magnezyum seviyeniz normal aralıkta.';
}

function getMagnesiumDosage(score) {
    if (score >= 3) return '300-400 mg/gün (elemental)';
    if (score === 2) return '200-300 mg/gün (elemental)';
    return '100-200 mg/gün (elemental)';
}

function getFolateReason(score, symptoms) {
    if (score >= 3) return 'Folat eksikliğiniz ciddi seviyede. DNA sentezi ve kalp sağlığı için acil takviye gerekli.';
    if (score === 2) return 'Folat seviyeniz düşük. Depresyon ve hafıza problemleri yaşıyorsanız takviye önerilir.';
    return 'Folat seviyeniz normal aralıkta.';
}

function getFolateDosage(score) {
    if (score >= 3) return '800-1000 mcg/gün (metilfolat)';
    if (score === 2) return '400-800 mcg/gün (metilfolat)';
    return '200-400 mcg/gün (metilfolat)';
}

function getZincReason(score, symptoms) {
    if (score >= 3) return 'Çinko eksikliğiniz ciddi seviyede. Bağışıklık sistemi ve yara iyileşmesi için acil takviye gerekli.';
    if (score === 2) return 'Çinko seviyeniz düşük. Sık enfeksiyon ve cilt problemleri yaşıyorsanız takviye önerilir.';
    return 'Çinko seviyeniz normal aralıkta.';
}

function getZincDosage(score) {
    if (score >= 3) return '15-25 mg/gün';
    if (score === 2) return '10-15 mg/gün';
    return '8-10 mg/gün';
}

function getOmega3Reason(score, symptoms) {
    if (score >= 3) return 'Omega-3 eksikliğiniz ciddi seviyede. Kalp ve beyin sağlığı için acil takviye gerekli.';
    if (score === 2) return 'Omega-3 seviyeniz düşük. İnflamasyon ve ruh hali problemleri yaşıyorsanız takviye önerilir.';
    return 'Omega-3 seviyeniz normal aralıkta.';
}

function getOmega3Dosage(score) {
    if (score >= 3) return '2000-3000 mg/gün';
    if (score === 2) return '1000-2000 mg/gün';
    return '500-1000 mg/gün';
}

function showResults(recommendations) {
    console.log('Showing results:', recommendations.length);
    
    if (!resultsContainer) {
        console.error('resultsContainer not found!');
        return;
    }
    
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
    
    resultsContainer.innerHTML = `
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
                        <span class="priority-badge">${rec.priority === 'high' ? 'Yüksek Öncelik' : rec.priority === 'medium' ? 'Orta Öncelik' : 'Düşük Öncelik'}</span>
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
                <p>Kan testi sonuçlarınız genel olarak normal aralıkta görünüyor. Mevcut semptomlarınız için genel sağlık önerileri:</p>
                <ul>
                    <li>Dengeli beslenme</li>
                    <li>Düzenli egzersiz</li>
                    <li>Yeterli uyku</li>
                    <li>Stres yönetimi</li>
                </ul>
            </div>
        `}
        
        <div class="result-section">
            <h3><i class="fas fa-exclamation-triangle"></i> Önemli Uyarılar</h3>
            <ul>
                <li>Bu öneriler genel bilgilendirme amaçlıdır</li>
                <li>Ciddi sağlık sorunlarınız varsa mutlaka doktorunuza danışın</li>
                <li>Takviye kullanmaya başlamadan önce doktor onayı alın</li>
                <li>3-6 ay sonra kan testlerinizi tekrarlayın</li>
                <li>Yan etkiler yaşarsanız kullanımı durdurun ve doktora başvurun</li>
            </ul>
        </div>
    `;
    
    console.log('Results displayed successfully');
}
