// Static Site Version - Netlify Build
// Site Data (Default values - will be overridden by localStorage if available)
let siteData = {
    heroTitle: "Seni çok çok seviyorum hayatımın anlamı her şeyim 💙",
    heroSubtitle: "Her gün seninle daha da güzelleşiyor...",
    
    loveReasons: [
        {
            id: 1,
            title: "Tatlılığı",
            text: "Gülümsemen benim için dünyadaki en güzel manzara. Her halin o kadar tatlı ki, kalbimi eriten şeyler yapıyorsun.",
            emoji: "✨"
        },
        {
            id: 2,
            title: "Empatik Olması",
            text: "Her zaman beni anlıyorsun, hislerimi paylaşıyorsun. Yanında kendimi güvende ve anlaşıldığımı hissediyorum.",
            emoji: "💝"
        },
        {
            id: 3,
            title: "Düşünceli Olması",
            text: "En küçük detayları bile unutmuyorsun. Beni mutlu edecek şeyleri düşünüyor ve hayata katıyorsun.",
            emoji: "🤔"
        },
        {
            id: 4,
            title: "Hayatımı Hüzünden Mutluluğa Çevirmesi",
            text: "Seninle tanışmadan önce gri olan hayatım, seninle renklendi. Bana umut ve mutluluk verdin.",
            emoji: "🌈"
        }
    ],

    timeline: [
        {
            id: 1,
            date: "7 Haziran 2025",
            title: "İlk Buluşmamız ❤️",
            description: "Hayatımın en güzel günü... Seninle tanıştığımız o büyülü an. O gün kalbimin sana ait olduğunu anladım."
        },
        {
            id: 2,
            date: "15 Haziran 2025",
            title: "İlk Seni Seviyorum'umuz 💕",
            description: "Kalbimde büyüyen bu güzel duyguyu sonunda söyleme cesareti buldum. Sen de aynısını hissettiğini söyledin."
        },
        {
            id: 3,
            date: "1 Temmuz 2025",
            title: "İlk Tatilimiz 🏖️",
            description: "Birlikte geçirdiğimiz o muhteşem hafta sonu. Deniz kenarında el ele yürümek, gün batımını izlemek..."
        },
        {
            id: 4,
            date: "14 Şubat 2026",
            title: "İlk Sevgililer Günümüz 💐",
            description: "Seninle geçireceğim ilk Sevgililer Günü... Sana ne kadar özel olduğunu göstermek için sabırsızlanıyorum."
        }
    ],

    gallery: [
        { id: 1, caption: "İlk Fotoğrafımız", src: "placeholder1.jpg" },
        { id: 2, caption: "Gün Batımı Anımız", src: "placeholder2.jpg" },
        { id: 3, caption: "Mutlu Anlar", src: "placeholder3.jpg" },
        { id: 4, caption: "Birlikte Gülmek", src: "placeholder4.jpg" },
        { id: 5, caption: "Özel Günümüz", src: "placeholder5.jpg" },
        { id: 6, caption: "Aşkımızın Kanıtı", src: "placeholder6.jpg" },
        { id: 7, caption: "Romantik Akşam", src: "placeholder7.jpg" },
        { id: 8, caption: "Sonsuz Mutluluk", src: "placeholder8.jpg" }
    ],

    messages: [
        {
            id: 1,
            text: "Bu site çok güzel olmuş! ❤️",
            author: "Anonim",
            timestamp: "2025-01-15 14:30"
        }
    ],

    quiz: [
        {
            id: 1,
            question: "Tunahan ve Ebrar ne zaman tanıştı?",
            options: [
                "5 Haziran 2025",
                "7 Haziran 2025",
                "10 Haziran 2025",
                "15 Haziran 2025"
            ],
            correct: 1
        },
        {
            id: 2,
            question: "Ebrar'ın hangi özelliği Tunahan'ı en çok etkiliyor?",
            options: [
                "Güzelliği",
                "Tatlılığı ve empatik olması",
                "Zekası",
                "Mizah anlayışı"
            ],
            correct: 1
        },
        {
            id: 3,
            question: "Çiftimizin özel şarkısı hangisi?",
            options: [
                "Ed Sheeran - Perfect",
                "Adrian Kuipers - Home",
                "John Legend - All of Me",
                "Bruno Mars - Just The Way You Are"
            ],
            correct: 1
        }
    ]
};

// Global State
let isEditMode = false;
let isMusicPlaying = false;
let currentQuizQuestion = 0;
let quizScore = 0;
let selectedQuizAnswer = null;
let quizCompleted = false;
let showQuizResult = false;
let isAuthenticated = false;

// Password verification (client-side for static site)
function verifyPassword(password) {
    return password === '140210';
}

// Password Modal Functions
function showPasswordModal() {
    const modal = document.createElement('div');
    modal.id = 'password-modal';
    modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white/90 backdrop-blur-md rounded-2xl p-8 mx-4 max-w-md w-full shadow-2xl">
            <div class="text-center mb-6">
                <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <span class="text-white text-2xl">🔐</span>
                </div>
                <h3 class="text-2xl font-bold text-slate-800 mb-2">Düzenleme Modu</h3>
                <p class="text-slate-600">Düzenleme yapabilmek için şifre gereklidir</p>
            </div>
            
            <div class="space-y-4">
                <input 
                    type="password" 
                    id="password-input" 
                    placeholder="Şifrenizi girin..." 
                    class="w-full p-4 border-2 border-slate-200 rounded-xl bg-white/80 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-200 transition-all text-center font-mono text-lg"
                    maxlength="6"
                />
                
                <div id="password-error" class="text-red-500 text-sm text-center hidden">
                    ❌ Yanlış şifre! Tekrar deneyin.
                </div>
                
                <div class="flex gap-3">
                    <button 
                        id="password-cancel" 
                        class="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-xl transition-colors font-medium"
                    >
                        İptal
                    </button>
                    <button 
                        id="password-submit" 
                        class="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors font-medium disabled:opacity-50"
                        disabled
                    >
                        Giriş
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const input = document.getElementById('password-input');
    const submitBtn = document.getElementById('password-submit');
    const cancelBtn = document.getElementById('password-cancel');
    const errorDiv = document.getElementById('password-error');
    
    // Auto-enable submit button when password length is correct
    input.addEventListener('input', () => {
        submitBtn.disabled = input.value.length !== 6;
        errorDiv.classList.add('hidden');
    });
    
    // Submit on Enter key
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !submitBtn.disabled) {
            submitBtn.click();
        }
    });
    
    // Handle submit
    submitBtn.addEventListener('click', () => {
        const password = input.value;
        const isValid = verifyPassword(password);
        
        if (isValid) {
            isAuthenticated = true;
            modal.remove();
            activateEditMode();
            showToast('Düzenleme modu aktifleştirildi! ✏️', 'success');
        } else {
            errorDiv.classList.remove('hidden');
            input.value = '';
            input.focus();
            submitBtn.disabled = true;
        }
    });
    
    // Handle cancel
    cancelBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Focus input
    setTimeout(() => input.focus(), 100);
}

function activateEditMode() {
    isEditMode = true;
    document.body.classList.add('editing-mode');
    elements.editToggle.innerHTML = `
        <span>💾</span>
        <span class="hidden sm:inline">Kaydet & Çık</span>
    `;
    elements.editToggle.className = elements.editToggle.className.replace('text-slate-600 hover:text-blue-600 hover:bg-blue-50', 'text-white bg-green-500 hover:bg-green-600');
    
    // Re-render components with edit capabilities
    renderLoveReasons();
    renderTimeline();
    renderGallery();
    renderMessages();
    
    showToast('Düzenleme modu aktif! Bölümlerin üzerine gelerek düzenleyebilirsiniz.', 'info');
}

function deactivateEditMode() {
    isEditMode = false;
    isAuthenticated = false;
    document.body.classList.remove('editing-mode');
    elements.editToggle.innerHTML = `
        <span>✏️</span>
        <span class="hidden sm:inline">Düzenle</span>
    `;
    elements.editToggle.className = elements.editToggle.className.replace('text-white bg-green-500 hover:bg-green-600', 'text-slate-600 hover:text-blue-600 hover:bg-blue-50');
    
    // Save to localStorage and re-render
    saveToStorage();
    renderLoveReasons();
    renderTimeline();
    renderGallery();
    renderMessages();
    
    showToast('Değişiklikler kaydedildi ve düzenleme modu kapatıldı! 💾', 'success');
}

// İlişki başlangıç tarihi: 7 Haziran 2025
const relationshipStart = new Date('2025-06-07T00:00:00');
const anniversary = new Date('2026-06-07T00:00:00');

// DOM Elements
const elements = {
    mobileMenu: document.getElementById('mobile-menu'),
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    menuIcon: document.getElementById('menu-icon'),
    musicToggle: document.getElementById('music-toggle'),
    musicIcon: document.getElementById('music-icon'),
    mobileMusicToggle: document.getElementById('mobile-music-toggle'),
    mobileMusicIcon: document.getElementById('mobile-music-icon'),
    mainMusicToggle: document.getElementById('main-music-toggle'),
    mainMusicIcon: document.getElementById('main-music-icon'),
    editToggle: document.getElementById('edit-toggle'),
    backgroundMusic: document.getElementById('background-music'),
    progressBar: document.getElementById('progress-bar'),
    currentTime: document.getElementById('current-time'),
    messageInput: document.getElementById('message-input'),
    sendMessage: document.getElementById('send-message'),
    charCount: document.getElementById('char-count'),
    toast: document.getElementById('toast'),
    toastIcon: document.getElementById('toast-icon'),
    toastMessage: document.getElementById('toast-message')
};

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeFloatingHearts();
    initializeCountdown();
    initializeNavigation();
    initializeMusicPlayer();
    initializeEditMode();
    initializeMessages();
    renderLoveReasons();
    renderTimeline();
    renderGallery();
    renderQuiz();
    renderMessages();
    
    // Load from localStorage if available
    loadFromStorage();
});

// Floating Hearts Animation
function initializeFloatingHearts() {
    const heartsContainer = document.getElementById('floating-hearts');
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.className = 'floating-heart absolute text-blue-300/30 animate-float';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 16 + 12) + 'px';
        heart.style.animationDelay = (i * 0.7) + 's';
        heart.style.animationDuration = (4 + Math.random() * 3) + 's';
        
        heartsContainer.appendChild(heart);
    }
}

// Countdown Timer
function initializeCountdown() {
    setInterval(() => {
        const now = new Date().getTime();
        const anniversaryTime = anniversary.getTime();
        const difference = anniversaryTime - now;

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        }

        // Days together calculation
        const startTime = relationshipStart.getTime();
        const daysTogether = Math.floor((now - startTime) / (1000 * 60 * 60 * 24));
        document.getElementById('days-together').textContent = daysTogether;
    }, 1000);
}

// Navigation
function initializeNavigation() {
    // Mobile menu toggle
    elements.mobileMenuToggle.addEventListener('click', () => {
        const isOpen = elements.mobileMenu.classList.contains('hidden');
        if (isOpen) {
            elements.mobileMenu.classList.remove('hidden');
            elements.menuIcon.textContent = '✕';
        } else {
            elements.mobileMenu.classList.add('hidden');
            elements.menuIcon.textContent = '☰';
        }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!elements.mobileMenuToggle.contains(e.target) && !elements.mobileMenu.contains(e.target)) {
            elements.mobileMenu.classList.add('hidden');
            elements.menuIcon.textContent = '☰';
        }
    });

    // Update active navigation item on scroll
    const sections = ['hero', 'countdown', 'reasons', 'story', 'gallery', 'quiz', 'messages'];
    const navItems = document.querySelectorAll('.nav-item');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    currentSection = sectionId;
                }
            }
        });

        // Update desktop nav
        navItems.forEach(item => {
            const sectionId = item.getAttribute('data-section');
            if (sectionId === currentSection) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Update mobile nav
        mobileNavItems.forEach(item => {
            if (item.textContent.toLowerCase().includes(currentSection) || 
                (currentSection === 'hero' && item.textContent.includes('Ana Sayfa'))) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    });
}

// Smooth scroll function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Close mobile menu
        elements.mobileMenu.classList.add('hidden');
        elements.menuIcon.textContent = '☰';
    }
}

// Music Player
function initializeMusicPlayer() {
    const toggleMusic = () => {
        if (isMusicPlaying) {
            elements.backgroundMusic.pause();
            elements.musicIcon.textContent = '▶️';
            if (elements.mobileMusicIcon) elements.mobileMusicIcon.textContent = '▶️';
            if (elements.mainMusicIcon) elements.mainMusicIcon.textContent = '▶️';
            isMusicPlaying = false;
        } else {
            elements.backgroundMusic.play().catch(e => {
                showToast('Müzik çalınamadı. Tarayıcı izni gerekli olabilir.', 'warning');
            });
            elements.musicIcon.textContent = '⏸️';
            if (elements.mobileMusicIcon) elements.mobileMusicIcon.textContent = '⏸️';
            if (elements.mainMusicIcon) elements.mainMusicIcon.textContent = '⏸️';
            isMusicPlaying = true;
        }
    };

    // Music controls
    if (elements.musicToggle) elements.musicToggle.addEventListener('click', toggleMusic);
    if (elements.mobileMusicToggle) elements.mobileMusicToggle.addEventListener('click', toggleMusic);
    if (elements.mainMusicToggle) elements.mainMusicToggle.addEventListener('click', toggleMusic);

    // Progress bar update
    elements.backgroundMusic.addEventListener('timeupdate', () => {
        if (elements.backgroundMusic.duration) {
            const progress = (elements.backgroundMusic.currentTime / elements.backgroundMusic.duration) * 100;
            elements.progressBar.style.width = progress + '%';
            elements.currentTime.textContent = formatTime(elements.backgroundMusic.currentTime);
        }
    });
}

// Edit Mode Toggle
function initializeEditMode() {
    elements.editToggle.addEventListener('click', () => {
        if (!isEditMode) {
            // Request password to enter edit mode
            showPasswordModal();
        } else {
            // Exit edit mode and save
            deactivateEditMode();
        }
    });
}

// Messages System
function initializeMessages() {
    // Character counter
    elements.messageInput.addEventListener('input', () => {
        const length = elements.messageInput.value.length;
        elements.charCount.textContent = `${length}/200 karakter`;
        
        elements.sendMessage.disabled = length === 0;
        
        if (length === 0) {
            elements.sendMessage.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            elements.sendMessage.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    });

    // Send message
    elements.sendMessage.addEventListener('click', () => {
        const text = elements.messageInput.value.trim();
        if (text) {
            const message = {
                id: Date.now(),
                text: text,
                author: 'Ziyaretçi',
                timestamp: new Date().toLocaleString('tr-TR')
            };
            
            siteData.messages.unshift(message);
            elements.messageInput.value = '';
            elements.charCount.textContent = '0/200 karakter';
            elements.sendMessage.disabled = true;
            elements.sendMessage.classList.add('opacity-50', 'cursor-not-allowed');
            
            renderMessages();
            showToast('Mesajınız eklendi! ❤️');
            saveToStorage();
        }
    });

    // Enter key support
    elements.messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!elements.sendMessage.disabled) {
                elements.sendMessage.click();
            }
        }
    });
}

// Render Love Reasons
function renderLoveReasons() {
    const container = document.getElementById('love-reasons');
    container.innerHTML = '';

    // Add "Add New Reason" button if in edit mode
    if (isEditMode) {
        const addButton = document.createElement('div');
        addButton.className = 'bg-blue-100 border-2 border-dashed border-blue-300 hover:border-blue-400 hover:bg-blue-200 rounded-lg p-8 flex items-center justify-center cursor-pointer transition-all duration-300 group';
        addButton.innerHTML = `
            <div class="text-center">
                <div class="text-4xl text-blue-400 mb-2 group-hover:scale-110 transition-transform">➕</div>
                <p class="text-blue-600 font-medium">Yeni Neden Ekle</p>
            </div>
        `;
        addButton.onclick = addNewReason;
        container.appendChild(addButton);
    }

    siteData.loveReasons.forEach((reason, index) => {
        const div = document.createElement('div');
        div.className = 'bg-white/70 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden rounded-lg card-hover';
        div.innerHTML = `
            <div class="p-8 relative">
                <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-bl-3xl"></div>
                
                <div class="flex items-start gap-4">
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 bg-gradient-to-br from-blue-200 to-indigo-300 rounded-2xl flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform duration-300">
                            ${reason.emoji}
                        </div>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-700 transition-colors">
                            ${reason.title}
                        </h3>
                        <p class="text-slate-600 leading-relaxed">
                            ${reason.text}
                        </p>
                    </div>
                </div>

                <div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span class="text-blue-400 text-xl">✨</span>
                </div>

                ${isEditMode ? `
                    <div class="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-1">
                        <button onclick="editReason(${index})" class="bg-blue-500 hover:bg-blue-600 text-white w-8 h-8 rounded-full text-sm shadow-md transition-colors">
                            ✏️
                        </button>
                        <button onclick="deleteReason(${index})" class="bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full text-sm shadow-md transition-colors">
                            🗑️
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
        container.appendChild(div);
    });
}

// Add New Reason
function addNewReason() {
    const title = prompt('Neden başlığını girin:');
    if (!title) return;
    
    const text = prompt('Nedeni açıklayın:');
    if (!text) return;
    
    const emoji = prompt('Emoji girin (ör: ✨):') || '💙';
    
    const newReason = {
        id: Date.now(),
        title: title.trim(),
        text: text.trim(),
        emoji: emoji.trim()
    };
    
    siteData.loveReasons.push(newReason);
    renderLoveReasons();
    saveToStorage();
    showToast('Yeni neden eklendi! ➕');
}

// Edit Reason
function editReason(index) {
    const reason = siteData.loveReasons[index];
    const newTitle = prompt('Başlık:', reason.title);
    if (!newTitle) return;
    
    const newText = prompt('Açıklama:', reason.text);
    if (!newText) return;
    
    const newEmoji = prompt('Emoji:', reason.emoji);
    if (!newEmoji) return;
    
    siteData.loveReasons[index] = {
        ...reason,
        title: newTitle.trim(),
        text: newText.trim(),
        emoji: newEmoji.trim()
    };
    
    renderLoveReasons();
    saveToStorage();
    showToast('Neden güncellendi! ✏️');
}

// Delete Reason
function deleteReason(index) {
    if (confirm('Bu nedeni silmek istediğinize emin misiniz?')) {
        siteData.loveReasons.splice(index, 1);
        renderLoveReasons();
        saveToStorage();
        showToast('Neden silindi! 🗑️');
    }
}

// Render Timeline
function renderTimeline() {
    const container = document.getElementById('timeline');
    container.innerHTML = '';

    // Add "Add New Story" button if in edit mode
    if (isEditMode) {
        const addButton = document.createElement('div');
        addButton.className = 'relative flex items-start justify-center mb-12';
        addButton.innerHTML = `
            <div class="bg-blue-100 border-2 border-dashed border-blue-300 hover:border-blue-400 hover:bg-blue-200 rounded-lg p-6 cursor-pointer transition-all duration-300 group">
                <div class="text-center">
                    <div class="text-3xl text-blue-400 mb-2 group-hover:scale-110 transition-transform">➕</div>
                    <p class="text-blue-600 font-medium">Yeni Hikaye Ekle</p>
                </div>
            </div>
        `;
        addButton.onclick = addNewStory;
        container.appendChild(addButton);
    }

    siteData.timeline.forEach((event, index) => {
        const div = document.createElement('div');
        const isEven = index % 2 === 0;
        div.className = `relative flex items-start ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`;
        
        div.innerHTML = `
            <div class="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full border-4 border-white shadow-lg z-10 timeline-dot">
            </div>

            <div class="w-full md:w-5/12 ml-20 md:ml-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}">
                <div class="bg-white/70 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group rounded-lg card-hover">
                    <div class="p-6 relative overflow-hidden">
                        <div class="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-100/30 to-transparent rounded-bl-3xl"></div>
                        
                        <h3 class="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-700 transition-colors">
                            ${event.title}
                        </h3>

                        <p class="text-slate-600 leading-relaxed mb-4">
                            ${event.description}
                        </p>

                        <div class="flex items-center gap-2 text-sm text-blue-600 font-medium">
                            <span>📅</span>
                            <span>${event.date}</span>
                        </div>

                        <div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span class="text-blue-400">❤️</span>
                        </div>

                        ${isEditMode ? `
                            <div class="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-1">
                                <button onclick="editStory(${index})" class="bg-blue-500 hover:bg-blue-600 text-white w-8 h-8 rounded-full text-sm shadow-md transition-colors">
                                    ✏️
                                </button>
                                <button onclick="deleteStory(${index})" class="bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full text-sm shadow-md transition-colors">
                                    🗑️
                                </button>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(div);
    });
}

// Add New Story
function addNewStory() {
    const title = prompt('Hikaye başlığını girin:');
    if (!title) return;
    
    const description = prompt('Hikayeyi anlatın:');
    if (!description) return;
    
    const date = prompt('Tarihi girin (ör: 15 Temmuz 2025):');
    if (!date) return;
    
    const newStory = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        date: date.trim()
    };
    
    siteData.timeline.push(newStory);
    renderTimeline();
    saveToStorage();
    showToast('Yeni hikaye eklendi! 📖');
}

// Edit Story
function editStory(index) {
    const story = siteData.timeline[index];
    const newTitle = prompt('Başlık:', story.title);
    if (!newTitle) return;
    
    const newDescription = prompt('Açıklama:', story.description);
    if (!newDescription) return;
    
    const newDate = prompt('Tarih:', story.date);
    if (!newDate) return;
    
    siteData.timeline[index] = {
        ...story,
        title: newTitle.trim(),
        description: newDescription.trim(),
        date: newDate.trim()
    };
    
    renderTimeline();
    saveToStorage();
    showToast('Hikaye güncellendi! ✏️');
}

// Delete Story
function deleteStory(index) {
    if (confirm('Bu hikayeyi silmek istediğinize emin misiniz?')) {
        siteData.timeline.splice(index, 1);
        renderTimeline();
        saveToStorage();
        showToast('Hikaye silindi! 🗑️');
    }
}

// Render Gallery
function renderGallery() {
    const container = document.getElementById('gallery-grid');
    container.innerHTML = '';

    // Add "Add New Photo" button if in edit mode
    if (isEditMode) {
        const addButton = document.createElement('div');
        addButton.className = 'bg-blue-100 border-2 border-dashed border-blue-300 hover:border-blue-400 hover:bg-blue-200 rounded-lg p-6 flex items-center justify-center cursor-pointer transition-all duration-300 group aspect-square';
        addButton.innerHTML = `
            <div class="text-center">
                <div class="text-3xl text-blue-400 mb-2 group-hover:scale-110 transition-transform">📷</div>
                <p class="text-blue-600 font-medium text-sm">Fotoğraf Ekle</p>
            </div>
        `;
        addButton.onclick = addNewPhoto;
        container.appendChild(addButton);
    }

    siteData.gallery.forEach((photo, index) => {
        const div = document.createElement('div');
        div.className = 'group overflow-hidden bg-white/70 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer rounded-lg gallery-item';
        div.innerHTML = `
            <div class="aspect-square relative overflow-hidden">
                ${photo.src.startsWith('http') ? `
                    <img src="${photo.src}" alt="${photo.caption}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy">
                ` : `
                    <div class="absolute inset-0 bg-gradient-to-br from-blue-200/60 via-indigo-200/40 to-sky-200/60 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <div class="text-center p-4">
                            <div class="text-blue-400 mx-auto mb-2 group-hover:text-blue-500 transition-colors text-3xl">❤️</div>
                            <p class="text-sm text-slate-600 font-medium leading-tight">
                                ${photo.caption}
                            </p>
                        </div>
                    </div>
                `}
                
                <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                
                <div class="absolute top-2 right-2 w-6 h-6 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span class="text-blue-500 text-xs">❤️</span>
                </div>

                ${isEditMode ? `
                    <div class="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-1">
                        <button onclick="editPhoto(${index})" class="bg-blue-500 hover:bg-blue-600 text-white w-8 h-8 rounded-full text-sm shadow-md transition-colors">
                            ✏️
                        </button>
                        <button onclick="deletePhoto(${index})" class="bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full text-sm shadow-md transition-colors">
                            🗑️
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
        
        div.addEventListener('click', () => {
            if (!isEditMode) {
                showToast(`📸 ${photo.caption} - ${photo.src.startsWith('http') ? 'Fotoğraf yüklendi!' : 'Fotoğraf yakında eklenecek!'}`);
            }
        });
        
        container.appendChild(div);
    });
}

// Add New Photo
function addNewPhoto() {
    const caption = prompt('Fotoğraf açıklamasını girin:');
    if (!caption) return;
    
    const src = prompt('Fotoğraf URL\'sini girin (veya boş bırakın):') || `placeholder${siteData.gallery.length + 1}.jpg`;
    
    const newPhoto = {
        id: Date.now(),
        caption: caption.trim(),
        src: src.trim()
    };
    
    siteData.gallery.push(newPhoto);
    renderGallery();
    saveToStorage();
    showToast('Yeni fotoğraf eklendi! 📷');
}

// Edit Photo
function editPhoto(index) {
    const photo = siteData.gallery[index];
    const newCaption = prompt('Açıklama:', photo.caption);
    if (!newCaption) return;
    
    const newSrc = prompt('Fotoğraf URL\'si (boş bırakın veya değiştirin):', photo.src);
    if (newSrc === null) return;
    
    siteData.gallery[index] = {
        ...photo,
        caption: newCaption.trim(),
        src: newSrc.trim() || photo.src
    };
    
    renderGallery();
    saveToStorage();
    showToast('Fotoğraf güncellendi! ✏️');
}

// Delete Photo
function deletePhoto(index) {
    if (confirm('Bu fotoğrafı silmek istediğinize emin misiniz?')) {
        siteData.gallery.splice(index, 1);
        renderGallery();
        saveToStorage();
        showToast('Fotoğraf silindi! 🗑️');
    }
}

// Quiz System
function renderQuiz() {
    const container = document.getElementById('quiz-container');
    
    if (quizCompleted) {
        // Show results
        container.innerHTML = `
            <div class="p-8 text-center">
                <div class="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                    <span class="text-white text-4xl">🏆</span>
                </div>
                
                <h3 class="text-3xl font-bold text-slate-800 mb-4">Quiz Tamamlandı! 🎉</h3>
                <p class="text-xl text-slate-600 mb-6">
                    Skorun: <span class="font-bold text-blue-600">${quizScore}/${siteData.quiz.length}</span>
                </p>
                
                <div class="mb-6">
                    ${getScoreMessage()}
                </div>

                <button onclick="resetQuiz()" class="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl shadow-lg btn-hover">
                    Tekrar Dene
                </button>
            </div>
        `;
        return;
    }

    const question = siteData.quiz[currentQuizQuestion];
    
    container.innerHTML = `
        <div class="text-center p-6 pb-4">
            <div class="flex justify-between items-center mb-4">
                <span class="text-sm font-medium text-slate-500">
                    Soru ${currentQuizQuestion + 1}/${siteData.quiz.length}
                </span>
                <span class="text-sm font-medium text-blue-600">
                    Skor: ${quizScore}/${siteData.quiz.length}
                </span>
            </div>
            
            <div class="w-full bg-slate-200 rounded-full h-2 mb-6">
                <div class="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-300" style="width: ${((currentQuizQuestion + 1) / siteData.quiz.length) * 100}%;"></div>
            </div>
        </div>

        <div class="p-8">
            <h3 class="text-xl font-bold text-slate-800 mb-6 text-center">
                ${question.question}
            </h3>

            <div class="space-y-3 mb-6">
                ${question.options.map((option, index) => `
                    <button onclick="selectQuizAnswer(${index})" class="quiz-option w-full p-4 text-left rounded-xl border-2 border-slate-200 transition-all duration-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ${selectedQuizAnswer === index ? 'selected' : ''} ${showQuizResult ? (index === question.correct ? 'correct' : selectedQuizAnswer === index && index !== question.correct ? 'incorrect' : 'disabled') : ''}">
                        <div class="flex items-center justify-between">
                            <span>${option}</span>
                            ${showQuizResult ? (index === question.correct ? '<span class="text-green-600">✅</span>' : selectedQuizAnswer === index && index !== question.correct ? '<span class="text-red-600">❌</span>' : '') : ''}
                        </div>
                    </button>
                `).join('')}
            </div>

            <div class="text-center">
                ${!showQuizResult ? `
                    <button onclick="submitQuizAnswer()" ${selectedQuizAnswer === null ? 'disabled' : ''} class="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed btn-hover">
                        Cevabı Onayla
                    </button>
                ` : `
                    <button onclick="nextQuizQuestion()" class="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-xl shadow-lg btn-hover">
                        ${currentQuizQuestion < siteData.quiz.length - 1 ? 'Sonraki Soru' : 'Sonuçları Gör'}
                    </button>
                `}
            </div>
        </div>
    `;
}

function selectQuizAnswer(index) {
    if (showQuizResult) return;
    selectedQuizAnswer = index;
    renderQuiz();
}

function submitQuizAnswer() {
    if (selectedQuizAnswer === null) return;
    showQuizResult = true;
    
    if (selectedQuizAnswer === siteData.quiz[currentQuizQuestion].correct) {
        quizScore++;
    }
    
    renderQuiz();
}

function nextQuizQuestion() {
    if (currentQuizQuestion < siteData.quiz.length - 1) {
        currentQuizQuestion++;
        selectedQuizAnswer = null;
        showQuizResult = false;
        renderQuiz();
    } else {
        quizCompleted = true;
        renderQuiz();
        saveToStorage();
    }
}

function resetQuiz() {
    currentQuizQuestion = 0;
    selectedQuizAnswer = null;
    showQuizResult = false;
    quizScore = 0;
    quizCompleted = false;
    renderQuiz();
    showToast('Quiz sıfırlandı! 🔄');
}

function getScoreMessage() {
    const percentage = (quizScore / siteData.quiz.length) * 100;
    
    if (percentage === 100) {
        return '<p class="text-lg text-green-600 font-medium">Mükemmel! Bizi çok iyi tanıyorsun! ❤️</p>';
    } else if (percentage >= 50) {
        return '<p class="text-lg text-blue-600 font-medium">Gayet iyi! Biraz daha yakından tanıyabilirsin 😊</p>';
    } else {
        return '<p class="text-lg text-orange-600 font-medium">Daha fazla vakit geçirmeliyiz! 🥰</p>';
    }
}

// Render Messages
function renderMessages() {
    const container = document.getElementById('messages-grid');
    container.innerHTML = '';

    if (siteData.messages.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <div class="text-slate-300 mx-auto mb-4 text-6xl">💌</div>
                <p class="text-slate-500 text-lg">
                    Henüz mesaj yok. İlk mesajı sen bırak! 💕
                </p>
            </div>
        `;
        return;
    }

    siteData.messages.forEach((message, index) => {
        const div = document.createElement('div');
        div.className = 'message-card p-6 relative rounded-lg group';
        div.innerHTML = `
            <div class="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-blue-100/40 to-transparent rounded-bl-2xl"></div>
            
            <div class="space-y-3">
                <p class="text-slate-700 leading-relaxed italic">
                    "${message.text}"
                </p>
                
                <div class="flex justify-between items-center text-sm">
                    <span class="text-blue-600 font-medium">
                        - ${message.author}
                    </span>
                    <span class="text-slate-400">
                        ${message.timestamp}
                    </span>
                </div>
            </div>

            <div class="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span class="text-blue-400">❤️</span>
            </div>

            ${isEditMode ? `
                <div class="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-1">
                    <button onclick="editMessage(${index})" class="bg-blue-500 hover:bg-blue-600 text-white w-6 h-6 rounded-full text-xs shadow-md transition-colors">
                        ✏️
                    </button>
                    <button onclick="deleteMessage(${index})" class="bg-red-500 hover:bg-red-600 text-white w-6 h-6 rounded-full text-xs shadow-md transition-colors">
                        🗑️
                    </button>
                </div>
            ` : ''}
        `;
        
        container.appendChild(div);
    });
}

// Edit Message
function editMessage(index) {
    const message = siteData.messages[index];
    const newText = prompt('Mesajı düzenle:', message.text);
    
    if (newText && newText.trim() && newText !== message.text) {
        siteData.messages[index].text = newText.trim();
        renderMessages();
        saveToStorage();
        showToast('Mesaj güncellendi! ✏️');
    }
}

// Delete Message  
function deleteMessage(index) {
    if (confirm('Bu mesajı silmek istediğinize emin misiniz?')) {
        siteData.messages.splice(index, 1);
        renderMessages();
        saveToStorage();
        showToast('Mesaj silindi! 🗑️');
    }
}

// Toast Notifications
function showToast(message, type = 'success') {
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    elements.toastIcon.textContent = icons[type] || icons.success;
    elements.toastMessage.textContent = message;
    
    // Show toast
    elements.toast.classList.remove('translate-x-full');
    
    // Hide after 3 seconds
    setTimeout(() => {
        elements.toast.classList.add('translate-x-full');
    }, 3000);
}

// Local Storage Functions (Static site version)
function saveToStorage() {
    const dataToSave = {
        heroTitle: siteData.heroTitle,
        heroSubtitle: siteData.heroSubtitle,
        loveReasons: siteData.loveReasons,
        timeline: siteData.timeline,
        gallery: siteData.gallery,
        messages: siteData.messages,
        quiz: siteData.quiz,
        quizScore: quizScore,
        quizCompleted: quizCompleted
    };
    localStorage.setItem('loveStoryData', JSON.stringify(dataToSave));
    showToast('Veriler kaydedildi! 💾');
}

function loadFromStorage() {
    try {
        const saved = localStorage.getItem('loveStoryData');
        if (saved) {
            const data = JSON.parse(saved);
            if (data.heroTitle) siteData.heroTitle = data.heroTitle;
            if (data.heroSubtitle) siteData.heroSubtitle = data.heroSubtitle;
            if (data.loveReasons) siteData.loveReasons = data.loveReasons;
            if (data.timeline) siteData.timeline = data.timeline;
            if (data.gallery) siteData.gallery = data.gallery;
            if (data.messages) siteData.messages = data.messages;
            if (data.quiz) siteData.quiz = data.quiz;
            if (data.quizScore) quizScore = data.quizScore;
            if (data.quizCompleted) quizCompleted = data.quizCompleted;
            
            // Update displayed content
            updateDisplayedContent();
            renderMessages();
            renderQuiz();
        }
    } catch (error) {
        console.log('Storage load error:', error);
    }
}

function updateDisplayedContent() {
    // Update hero title and subtitle
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    
    if (heroTitle) heroTitle.innerHTML = siteData.heroTitle;
    if (heroSubtitle) heroSubtitle.textContent = siteData.heroSubtitle;
    
    // Re-render components with updated data
    renderLoveReasons();
    renderTimeline();
    renderGallery();
}

// Utility Functions
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error Handling
window.addEventListener('error', (event) => {
    console.error('JavaScript Error:', event.error);
    showToast('Bir hata oluştu, sayfa yenileniyor...', 'error');
    setTimeout(() => {
        location.reload();
    }, 2000);
});

// Keyboard Shortcuts
document.addEventListener('keydown', (event) => {
    // Ctrl/Cmd + E for edit mode
    if ((event.ctrlKey || event.metaKey) && event.key === 'e') {
        event.preventDefault();
        elements.editToggle.click();
    }
    
    // Space for music toggle
    if (event.code === 'Space' && event.target.tagName !== 'TEXTAREA' && event.target.tagName !== 'INPUT') {
        event.preventDefault();
        if (elements.musicToggle) elements.musicToggle.click();
    }
});

// Performance Monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page loaded in ${loadTime}ms`);
        }, 0);
    });
}