// Enhanced Vitamin Guide with User Management and Blood Test Analysis
// Global variables
let currentUser = null;
let userData = {};
let bloodTestHistory = [];
let currentQuestion = 0;
let answers = {};

// User Management
class UserManager {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('vitamin_users') || '{}');
        this.currentUser = null;
    }

    register(name, email, password) {
        if (this.users[email]) {
            throw new Error('Bu e-posta adresi zaten kayıtlı');
        }
        
        const user = {
            id: Date.now().toString(),
            name,
            email,
            password: btoa(password), // Simple encoding
            createdAt: new Date().toISOString(),
            vitaminProgram: [],
            bloodTestHistory: [],
            reminders: []
        };
        
        this.users[email] = user;
        localStorage.setItem('vitamin_users', JSON.stringify(this.users));
        return user;
    }

    login(email, password) {
        const user = this.users[email];
        if (!user || user.password !== btoa(password)) {
            throw new Error('E-posta veya şifre hatalı');
        }
        
        this.currentUser = user;
        localStorage.setItem('current_user', JSON.stringify(user));
        return user;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('current_user');
    }

    getCurrentUser() {
        if (!this.currentUser) {
            const stored = localStorage.getItem('current_user');
            if (stored) {
                this.currentUser = JSON.parse(stored);
            }
        }
        return this.currentUser;
    }

    updateUser(userData) {
        if (this.currentUser) {
            Object.assign(this.currentUser, userData);
            this.users[this.currentUser.email] = this.currentUser;
            localStorage.setItem('vitamin_users', JSON.stringify(this.users));
            localStorage.setItem('current_user', JSON.stringify(this.currentUser));
        }
    }
}

// Blood Test Analysis
class BloodTestAnalyzer {
    constructor() {
        this.normalRanges = {
            'D Vitamini': { min: 30, max: 100, unit: 'ng/mL' },
            'B12': { min: 200, max: 900, unit: 'pg/mL' },
            'Demir': { min: 60, max: 170, unit: 'μg/dL' },
            'Ferritin': { min: 15, max: 200, unit: 'ng/mL' },
            'Magnezyum': { min: 1.7, max: 2.2, unit: 'mg/dL' },
            'Folat': { min: 3, max: 20, unit: 'ng/mL' },
            'Çinko': { min: 70, max: 120, unit: 'μg/dL' },
            'Omega-3': { min: 4, max: 8, unit: '%' },
            'C Vitamini': { min: 0.6, max: 2.0, unit: 'mg/dL' }
        };
    }

    async analyzeFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = async (e) => {
                try {
                    const result = await this.processFile(e.target.result, file.type);
                    resolve(result);
                } catch (error) {
                    reject(error);
                }
            };
            
            reader.onerror = () => reject(new Error('Dosya okunamadı'));
            reader.readAsText(file);
        });
    }

    async processFile(content, fileType) {
        // Simulate AI analysis - in real implementation, this would call an AI service
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mock analysis results
        const mockResults = {
            'D Vitamini': { value: 15, unit: 'ng/mL', status: 'low' },
            'B12': { value: 180, unit: 'pg/mL', status: 'low' },
            'Demir': { value: 45, unit: 'μg/dL', status: 'low' },
            'Ferritin': { value: 8, unit: 'ng/mL', status: 'low' },
            'Magnezyum': { value: 1.5, unit: 'mg/dL', status: 'low' },
            'Folat': { value: 2.5, unit: 'ng/mL', status: 'low' },
            'Çinko': { value: 65, unit: 'μg/dL', status: 'low' },
            'Omega-3': { value: 3.2, unit: '%', status: 'low' },
            'C Vitamini': { value: 0.4, unit: 'mg/dL', status: 'low' }
        };

        return {
            results: mockResults,
            recommendations: this.generateRecommendations(mockResults),
            analysisDate: new Date().toISOString()
        };
    }

    generateRecommendations(results) {
        const recommendations = [];
        
        Object.entries(results).forEach(([test, data]) => {
            if (data.status === 'low' || data.status === 'critical') {
                const vitamin = this.getVitaminForTest(test);
                if (vitamin) {
                    recommendations.push({
                        vitamin,
                        reason: `${test} seviyeniz düşük (${data.value} ${data.unit})`,
                        dosage: this.getDosageForTest(test, data.status),
                        priority: data.status === 'critical' ? 'high' : 'medium'
                    });
                }
            }
        });
        
        return recommendations;
    }

    getVitaminForTest(test) {
        const mapping = {
            'D Vitamini': 'vitaminD',
            'B12': 'b12',
            'Demir': 'iron',
            'Ferritin': 'iron',
            'Magnezyum': 'magnesium',
            'Folat': 'folate',
            'Çinko': 'zinc',
            'Omega-3': 'omega3',
            'C Vitamini': 'vitaminC'
        };
        return mapping[test];
    }

    getDosageForTest(test, status) {
        const dosages = {
            'D Vitamini': status === 'critical' ? '2000-4000 IU/gün' : '1000-2000 IU/gün',
            'B12': status === 'critical' ? '1000-2000 mcg/gün' : '500-1000 mcg/gün',
            'Demir': status === 'critical' ? '100-200 mg/gün' : '50-100 mg/gün',
            'Ferritin': status === 'critical' ? '100-200 mg/gün' : '50-100 mg/gün',
            'Magnezyum': status === 'critical' ? '400-600 mg/gün' : '200-400 mg/gün',
            'Folat': status === 'critical' ? '1000-2000 mcg/gün' : '400-800 mcg/gün',
            'Çinko': status === 'critical' ? '30-50 mg/gün' : '15-30 mg/gün',
            'Omega-3': status === 'critical' ? '2000-3000 mg/gün' : '1000-2000 mg/gün',
            'C Vitamini': status === 'critical' ? '1000-2000 mg/gün' : '500-1000 mg/gün'
        };
        return dosages[test] || 'Doktor önerisi ile';
    }
}

// Reminder System
class ReminderManager {
    constructor(userManager) {
        this.userManager = userManager;
        this.reminders = [];
        this.loadReminders();
    }

    loadReminders() {
        const user = this.userManager.getCurrentUser();
        if (user && user.reminders) {
            this.reminders = user.reminders;
        }
    }

    addReminder(vitamin, dosage, time, frequency = 'daily') {
        const reminder = {
            id: Date.now().toString(),
            vitamin,
            dosage,
            time,
            frequency,
            active: true,
            createdAt: new Date().toISOString()
        };
        
        this.reminders.push(reminder);
        this.saveReminders();
        this.scheduleReminder(reminder);
    }

    scheduleReminder(reminder) {
        if (reminder.frequency === 'daily') {
            const [hours, minutes] = reminder.time.split(':');
            const now = new Date();
            const reminderTime = new Date();
            reminderTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
            
            if (reminderTime <= now) {
                reminderTime.setDate(reminderTime.getDate() + 1);
            }
            
            const timeUntilReminder = reminderTime.getTime() - now.getTime();
            
            setTimeout(() => {
                this.showReminder(reminder);
                this.scheduleReminder(reminder); // Schedule next day
            }, timeUntilReminder);
        }
    }

    showReminder(reminder) {
        if (Notification.permission === 'granted') {
            new Notification('Vitamin Hatırlatıcısı', {
                body: `${reminder.vitamin} - ${reminder.dosage} almayı unutmayın!`,
                icon: '/favicon.ico'
            });
        }
    }

    saveReminders() {
        const user = this.userManager.getCurrentUser();
        if (user) {
            user.reminders = this.reminders;
            this.userManager.updateUser(user);
        }
    }

    requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }
}

// Initialize managers
const userManager = new UserManager();
const bloodTestAnalyzer = new BloodTestAnalyzer();
const reminderManager = new ReminderManager(userManager);

// DOM Elements
let loginBtn, registerBtn, logoutBtn, userInfo, userName;
let loginModal, registerModal, bloodTestModal;
let loginForm, registerForm;
let bloodTestFile, uploadArea, uploadProgress;

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Enhanced Vitamin Guide loaded');
    
    // Get DOM elements
    loginBtn = document.getElementById('loginBtn');
    registerBtn = document.getElementById('registerBtn');
    logoutBtn = document.getElementById('logoutBtn');
    userInfo = document.getElementById('userInfo');
    userName = document.getElementById('userName');
    
    loginModal = document.getElementById('loginModal');
    registerModal = document.getElementById('registerModal');
    bloodTestModal = document.getElementById('bloodTestModal');
    
    loginForm = document.getElementById('loginForm');
    registerForm = document.getElementById('registerForm');
    
    bloodTestFile = document.getElementById('bloodTestFile');
    uploadArea = document.getElementById('uploadArea');
    uploadProgress = document.getElementById('uploadProgress');
    
    // Initialize existing functionality
    initializeExistingFeatures();
    
    // Setup new event listeners
    setupUserManagement();
    setupBloodTestUpload();
    setupReminders();
    
    // Check if user is logged in
    checkUserStatus();
    
    // Request notification permission
    reminderManager.requestNotificationPermission();
});

// Initialize existing features from script-fixed.js
function initializeExistingFeatures() {
    // Wait for script-fixed.js to load
    setTimeout(() => {
        if (typeof renderVitamins === 'function' && typeof vitaminsData !== 'undefined') {
            renderVitamins(vitaminsData);
        }
        
        // Setup existing event listeners
        setupExistingEventListeners();
    }, 100);
}

function setupExistingEventListeners() {
    // Setup search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const vitaminCards = document.querySelectorAll('.vitamin-card');
            
            vitaminCards.forEach(card => {
                const vitaminName = card.querySelector('.vitamin-name').textContent.toLowerCase();
                const vitaminType = card.querySelector('.vitamin-type').textContent.toLowerCase();
                
                if (vitaminName.includes(searchTerm) || vitaminType.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Setup filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter vitamins
            const vitaminCards = document.querySelectorAll('.vitamin-card');
            vitaminCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-type') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Setup vitamin card clicks
    const vitaminCards = document.querySelectorAll('.vitamin-card');
    vitaminCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });
}

// User Management Functions
function setupUserManagement() {
    // Login button
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(loginModal);
        });
    }
    
    // Register button
    if (registerBtn) {
        registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(registerModal);
        });
    }
    
    // Logout button
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            userManager.logout();
            checkUserStatus();
        });
    }
    
    // Login form
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Register form
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Modal close buttons
    setupModalCloses();
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const user = userManager.login(email, password);
        currentUser = user;
        checkUserStatus();
        closeModal(loginModal);
        showNotification('Giriş başarılı!', 'success');
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
    
    if (password !== passwordConfirm) {
        showNotification('Şifreler eşleşmiyor', 'error');
        return;
    }
    
    try {
        const user = userManager.register(name, email, password);
        currentUser = user;
        checkUserStatus();
        closeModal(registerModal);
        showNotification('Kayıt başarılı!', 'success');
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

function checkUserStatus() {
    const user = userManager.getCurrentUser();
    
    if (user) {
        currentUser = user;
        if (userInfo) userInfo.style.display = 'flex';
        if (userName) userName.textContent = user.name;
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
    } else {
        currentUser = null;
        if (userInfo) userInfo.style.display = 'none';
        if (loginBtn) loginBtn.style.display = 'block';
        if (registerBtn) registerBtn.style.display = 'block';
    }
}

// Blood Test Upload Functions
function setupBloodTestUpload() {
    console.log('Setting up blood test upload...');
    
    if (bloodTestFile) {
        console.log('Blood test file input found');
        bloodTestFile.addEventListener('change', handleFileUpload);
    } else {
        console.log('Blood test file input not found');
    }
    
    if (uploadArea) {
        console.log('Upload area found');
        uploadArea.addEventListener('click', (e) => {
            e.preventDefault();
            if (bloodTestFile) {
                console.log('Clicking file input');
                bloodTestFile.click();
            }
        });
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadArea.style.borderColor = 'rgba(255, 255, 255, 0.6)';
            uploadArea.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });
        
        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadArea.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            uploadArea.style.backgroundColor = 'transparent';
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadArea.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            uploadArea.style.backgroundColor = 'transparent';
            
            const files = e.dataTransfer.files;
            console.log('Files dropped:', files.length);
            if (files.length > 0) {
                handleFileUpload({ target: { files } });
            }
        });
    } else {
        console.log('Upload area not found');
    }
}

async function handleFileUpload(event) {
    console.log('File upload triggered');
    const files = event.target.files;
    if (!files || files.length === 0) {
        console.log('No files selected');
        return;
    }
    
    const file = files[0];
    console.log('Selected file:', file.name, file.type, file.size);
    
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    
    if (!allowedTypes.includes(file.type)) {
        console.log('File type not allowed:', file.type);
        showNotification('Sadece PDF, JPEG ve PNG dosyaları desteklenir', 'error');
        return;
    }
    
    if (file.size > 10 * 1024 * 1024) { // 10MB limit
        console.log('File too large:', file.size);
        showNotification('Dosya boyutu 10MB\'dan küçük olmalıdır', 'error');
        return;
    }
    
    try {
        console.log('Starting file analysis...');
        showUploadProgress(true);
        updateProgress(0, 'Dosya yükleniyor...');
        
        const result = await bloodTestAnalyzer.analyzeFile(file);
        console.log('Analysis result:', result);
        
        updateProgress(50, 'Dosya analiz ediliyor...');
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        updateProgress(100, 'Analiz tamamlandı!');
        
        // Save to user's blood test history
        if (currentUser) {
            currentUser.bloodTestHistory.push({
                id: Date.now().toString(),
                fileName: file.name,
                uploadDate: new Date().toISOString(),
                results: result.results,
                recommendations: result.recommendations
            });
            userManager.updateUser(currentUser);
        }
        
        // Save to global blood test history
        const globalHistory = JSON.parse(localStorage.getItem('blood_test_history') || '[]');
        globalHistory.push({
            id: Date.now().toString(),
            userEmail: currentUser ? currentUser.email : 'anonymous',
            fileName: file.name,
            uploadDate: new Date().toISOString(),
            results: result.results,
            recommendations: result.recommendations
        });
        localStorage.setItem('blood_test_history', JSON.stringify(globalHistory));
        
        await new Promise(resolve => setTimeout(resolve, 500));
        showUploadProgress(false);
        showBloodTestResults(result);
        
    } catch (error) {
        console.error('File upload error:', error);
        showNotification('Dosya analiz edilemedi: ' + error.message, 'error');
        showUploadProgress(false);
    }
}

function showUploadProgress(show) {
    if (uploadProgress) {
        uploadProgress.style.display = show ? 'block' : 'none';
    }
    if (uploadArea) {
        uploadArea.style.display = show ? 'none' : 'block';
    }
}

function updateProgress(percent, text) {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    
    if (progressBar) {
        progressBar.style.width = percent + '%';
    }
    if (progressText) {
        progressText.textContent = text;
    }
}

function showBloodTestResults(analysis) {
    console.log('Showing blood test results:', analysis);
    const modal = document.getElementById('bloodTestModal');
    const container = document.getElementById('bloodTestResults');
    
    if (!modal || !container) {
        console.log('Modal or container not found');
        return;
    }
    
    let html = '<div class="blood-test-results">';
    
    // Results table
    html += '<h3><i class="fas fa-chart-line"></i> Kan Tahlili Sonuçları</h3>';
    Object.entries(analysis.results).forEach(([test, data]) => {
        html += `
            <div class="blood-test-item">
                <div class="test-name">${test}</div>
                <div class="test-value">${data.value} ${data.unit}</div>
                <div class="test-status ${data.status}">${getStatusText(data.status)}</div>
            </div>
        `;
    });
    
    // Recommendations
    if (analysis.recommendations && analysis.recommendations.length > 0) {
        html += '<div class="blood-test-recommendations">';
        html += '<h3><i class="fas fa-lightbulb"></i> Öneriler</h3>';
        html += '<ul>';
        analysis.recommendations.forEach(rec => {
            html += `<li><i class="fas fa-check"></i> ${rec.vitamin}: ${rec.dosage} - ${rec.reason}</li>`;
        });
        html += '</ul>';
        html += '</div>';
    }
    
    html += '</div>';
    container.innerHTML = html;
    
    console.log('Opening modal');
    openModal(modal);
}

function getStatusText(status) {
    const statusMap = {
        'normal': 'Normal',
        'low': 'Düşük',
        'high': 'Yüksek',
        'critical': 'Kritik'
    };
    return statusMap[status] || status;
}

// Reminder Functions
function setupReminders() {
    // This would setup reminder UI and functionality
    // For now, we'll just initialize the reminder manager
    reminderManager.loadReminders();
}

// Utility Functions
function setupModalCloses() {
    // Close buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('close')) {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal);
            }
        }
    });
    
    // Close on outside click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
    
    // Close specific modals
    const closeLoginModal = document.getElementById('closeLoginModal');
    if (closeLoginModal) {
        closeLoginModal.addEventListener('click', () => {
            closeModal(document.getElementById('loginModal'));
        });
    }
    
    const closeRegisterModal = document.getElementById('closeRegisterModal');
    if (closeRegisterModal) {
        closeRegisterModal.addEventListener('click', () => {
            closeModal(document.getElementById('registerModal'));
        });
    }
    
    const closeBloodTestModal = document.getElementById('closeBloodTestModal');
    if (closeBloodTestModal) {
        closeBloodTestModal.addEventListener('click', () => {
            closeModal(document.getElementById('bloodTestModal'));
        });
    }
    
    // Show register from login
    const showRegister = document.getElementById('showRegister');
    if (showRegister) {
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal(document.getElementById('loginModal'));
            openModal(document.getElementById('registerModal'));
        });
    }
    
    // Show login from register
    const showLogin = document.getElementById('showLogin');
    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal(document.getElementById('registerModal'));
            openModal(document.getElementById('loginModal'));
        });
    }
}

function closeModal(modal) {
    if (modal) {
        modal.classList.remove('show');
        modal.style.display = 'none';
    }
}

function openModal(modal) {
    if (modal) {
        modal.classList.add('show');
        modal.style.display = 'block';
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#e53e3e' : '#667eea'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Export for use in other scripts
window.VitaminGuide = {
    userManager,
    bloodTestAnalyzer,
    reminderManager,
    showNotification,
    closeModal
};
