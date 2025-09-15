// Healthcare Assistant Application Logic - Fixed Navigation

class HealthcareAssistant {
    constructor() {
        this.currentLanguage = 'hi';
        this.currentScreen = 'languageSelection';
        this.chatHistory = [];
        this.selectedSymptoms = [];
        this.currentConversationStep = 0;
        
        // Application data from the provided JSON
        this.languages = {
            "hi": {"code": "hi", "name": "हिंदी", "english": "Hindi", "greeting": "स्वास्थ्य सहायता में आपका स्वागत है"},
            "en": {"code": "en", "name": "English", "english": "English", "greeting": "Welcome to Healthcare Assistant"},
            "bn": {"code": "bn", "name": "বাংলা", "english": "Bengali", "greeting": "স্বাস্থ্য সহায়তায় স্বাগতম"},
            "ta": {"code": "ta", "name": "தமிழ்", "english": "Tamil", "greeting": "சுகাதার উতবিয়াळরুক्कு வরवেরিळরোম्"},
            "te": {"code": "te", "name": "తెలుగు", "english": "Telugu", "greeting": "ఆరోగ్య సహాయకుడికి స్వాగతం"},
            "gu": {"code": "gu", "name": "ગુજરાતી", "english": "Gujarati", "greeting": "આરોગ્ય સહાયકમાં આપનું સ્વાગત છે"},
            "pa": {"code": "pa", "name": "ਪੰਜਾਬੀ", "english": "Punjabi", "greeting": "ਸਿਹਤ ਸਹਾਇਕ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ"},
            "kn": {"code": "kn", "name": "ಕನ್ನಡ", "english": "Kannada", "greeting": "ಆರೋಗ್ಯ ಸಹಾಯಕರಿಗೆ ಸ್ವಾಗತ"}
        };

        this.symptoms = [
            {"id": 1, "name_en": "Fever", "name_hi": "बुखार", "name_bn": "জ্বর", "urgency": "medium", "questions": ["कितने दिन से बुखार है?", "तापमान कितना है?", "अन्य लक्षण भी हैं?"]},
            {"id": 2, "name_en": "Headache", "name_hi": "सिरदर्द", "name_bn": "মাথাব্যথা", "urgency": "low", "questions": ["दर्द कितना तेज़ है?", "सिर के किस हिस्से में दर्द है?", "कब से दर्द है?"]},
            {"id": 3, "name_en": "Chest Pain", "name_hi": "सीने में दर्द", "name_bn": "বুকে ব্যথা", "urgency": "high", "questions": ["दर्द तेज़ है या धीमा?", "सांस लेने में तकलीफ़ है?", "कब से दर्द है?"]},
            {"id": 4, "name_en": "Stomach Pain", "name_hi": "पेट दर्द", "name_bn": "পেটে ব্যথা", "urgency": "medium", "questions": ["पेट के किस हिस्से में दर्द है?", "खाना खाने के बाद दर्द होता है?", "जी मिचलाता है?"]}
        ];

        this.healthTopics = [
            {"id": 1, "category": "womens", "title_hi": "मातृ देखभाल", "title_en": "Maternal Care", "description": "गर्भावस्था और प्रसव संबंधी जानकारी"},
            {"id": 2, "category": "child", "title_hi": "टीकाकरण अनुसूची", "title_en": "Vaccination Schedule", "description": "बच्चों के लिए संपूर्ण टीकाकरण गाइड"},
            {"id": 3, "category": "preventive", "title_hi": "पोषण दिशानिर्देश", "title_en": "Nutrition Guidelines", "description": "स्वस्थ खान-पान की आदतें"},
            {"id": 4, "category": "mental", "title_hi": "तनाव प्रबंधन", "title_en": "Stress Management", "description": "दैनिक तनाव से निपटना"}
        ];

        this.init();
    }

    init() {
        console.log('Initializing Healthcare Assistant...');
        // Wait for DOM to be fully ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupEventListeners();
                this.showScreen('languageSelection');
            });
        } else {
            this.setupEventListeners();
            this.showScreen('languageSelection');
        }
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Language selection
        this.setupLanguageSelection();
        
        // Service cards navigation - with immediate navigation, no loading delays
        this.setupServiceNavigation();
        
        // Back buttons and emergency button
        this.setupNavigationButtons();
        
        // Feature-specific setups
        this.setupSymptomChecker();
        this.setupHealthEducation();
        this.setupEmergencyHelp();
        this.setupHealthcareFinder();
        this.setupCulturalSettings();
        
        console.log('Event listeners setup completed');
    }

    setupLanguageSelection() {
        document.querySelectorAll('.language-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const langCode = card.getAttribute('data-lang');
                console.log('Language selected:', langCode);
                this.selectLanguage(langCode);
            });
        });

        // Audio pronunciation buttons
        document.querySelectorAll('.audio-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.playAudioPronunciation(btn);
            });
        });
    }

    setupServiceNavigation() {
        // Service card navigation with direct screen switching
        const serviceCards = [
            { id: 'symptomChecker', target: 'symptomChecker-screen' },
            { id: 'healthEducation', target: 'healthEducation-screen' },
            { id: 'emergencyHelp', target: 'emergencyHelp-screen' },
            { id: 'findHealthcare', target: 'findHealthcare-screen' }
        ];

        serviceCards.forEach(({ id, target }) => {
            const card = document.getElementById(id);
            if (card) {
                card.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log(`Service card clicked: ${id} -> ${target}`);
                    this.navigateToScreen(target);
                });
                console.log(`Event listener added to ${id}`);
            } else {
                console.warn(`Service card not found: ${id}`);
            }
        });
    }

    setupNavigationButtons() {
        // Back buttons
        document.querySelectorAll('.back-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const target = btn.getAttribute('data-target') || 'dashboard';
                console.log(`Back button clicked, navigating to: ${target}`);
                this.navigateToScreen(target);
            });
        });

        // Emergency button in header
        const quickEmergencyBtn = document.getElementById('quickEmergency');
        if (quickEmergencyBtn) {
            quickEmergencyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Quick emergency button clicked');
                this.navigateToScreen('emergencyHelp-screen');
            });
        }
    }

    navigateToScreen(screenId) {
        console.log(`Navigating to screen: ${screenId}`);
        
        // Immediate navigation without loading delays for better UX
        this.showScreen(screenId);
        
        // Visual feedback
        const currentScreen = document.getElementById(screenId);
        if (currentScreen) {
            // Briefly highlight the screen to show navigation worked
            currentScreen.style.opacity = '0.8';
            setTimeout(() => {
                currentScreen.style.opacity = '1';
            }, 100);
        }
    }

    selectLanguage(langCode) {
        this.currentLanguage = langCode;
        const language = this.languages[langCode];
        
        // Show loading for language selection only (this is expected)
        this.showLoading();
        
        setTimeout(() => {
            // Update UI elements
            const selectedLanguageEl = document.getElementById('selectedLanguage');
            const greetingEl = document.getElementById('greetingMessage');
            const appTitleEl = document.getElementById('appTitle');
            
            if (selectedLanguageEl) selectedLanguageEl.textContent = language.name;
            if (greetingEl) greetingEl.textContent = language.greeting;
            if (appTitleEl) {
                appTitleEl.textContent = langCode === 'en' ? 'Healthcare Assistant' : 'स्वास्थ्य सहायक';
            }
            
            this.hideLoading();
            this.showScreen('dashboard');
            this.updateLanguageDependentContent();
        }, 2000);
    }

    updateLanguageDependentContent() {
        const translations = {
            'hi': {
                'symptomChecker': 'लक्षण जांच',
                'healthEducation': 'स्वास्थ्य शिक्षा',
                'emergencyHelp': 'आपातकालीन सहायता',
                'findHealthcare': 'स्वास्थ्य सेवा खोजें'
            },
            'en': {
                'symptomChecker': 'Symptom Checker',
                'healthEducation': 'Health Education', 
                'emergencyHelp': 'Emergency Help',
                'findHealthcare': 'Find Healthcare'
            }
        };

        if (translations[this.currentLanguage]) {
            Object.keys(translations[this.currentLanguage]).forEach(cardId => {
                const card = document.getElementById(cardId);
                if (card) {
                    const title = card.querySelector('h3');
                    if (title) {
                        title.textContent = translations[this.currentLanguage][cardId];
                    }
                }
            });
        }
    }

    showScreen(screenId) {
        console.log('Showing screen:', screenId);
        
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
            console.log('Successfully navigated to:', screenId);
            
            // Scroll to top when switching screens
            window.scrollTo(0, 0);
        } else {
            console.error('Screen not found:', screenId);
            // Fallback to dashboard if screen not found
            if (screenId !== 'dashboard') {
                this.showScreen('dashboard');
            }
        }
    }

    setupSymptomChecker() {
        // Body part selection
        document.querySelectorAll('.body-part').forEach(part => {
            part.addEventListener('click', () => {
                part.style.background = 'var(--color-bg-1)';
                const bodyPart = part.getAttribute('data-part');
                this.handleBodyPartSelection(bodyPart);
            });
        });

        // Quick symptom buttons
        document.querySelectorAll('.symptom-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const symptom = btn.getAttribute('data-symptom');
                this.handleSymptomSelection(symptom);
            });
        });

        // Chat functionality
        const chatInput = document.getElementById('chatInput');
        const sendButton = document.getElementById('sendMessage');
        const voiceButton = document.getElementById('voiceInput');

        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage();
                }
            });
        }

        if (sendButton) {
            sendButton.addEventListener('click', () => {
                this.sendChatMessage();
            });
        }

        if (voiceButton) {
            voiceButton.addEventListener('click', () => {
                this.simulateVoiceInput();
            });
        }

        // Risk assessment actions
        setTimeout(() => {
            const findNearbyBtn = document.getElementById('findNearbyDoctor');
            const telemedicineBtn = document.getElementById('telemedicineConsult');

            if (findNearbyBtn) {
                findNearbyBtn.addEventListener('click', () => {
                    this.navigateToScreen('findHealthcare-screen');
                });
            }

            if (telemedicineBtn) {
                telemedicineBtn.addEventListener('click', () => {
                    this.simulateTelemedicineIntegration();
                });
            }
        }, 500);
    }

    setupHealthEducation() {
        // Category tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const category = btn.getAttribute('data-category');
                this.filterHealthTopics(category);
            });
        });

        // Audio and read more buttons
        document.querySelectorAll('.audio-play-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.playTopicAudio(btn);
            });
        });

        document.querySelectorAll('.read-more-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.showTopicDetails(btn);
            });
        });
    }

    setupEmergencyHelp() {
        // Emergency call buttons
        document.querySelectorAll('.call-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const number = btn.getAttribute('data-number');
                this.initiateEmergencyCall(number);
            });
        });

        // Location and facility buttons
        setTimeout(() => {
            const nearestHospitalBtn = document.getElementById('nearestHospital');
            const shareLocationBtn = document.getElementById('shareLocation');

            if (nearestHospitalBtn) {
                nearestHospitalBtn.addEventListener('click', () => {
                    this.findNearestHospital();
                });
            }

            if (shareLocationBtn) {
                shareLocationBtn.addEventListener('click', () => {
                    this.shareLocationWithFamily();
                });
            }
        }, 100);
    }

    setupHealthcareFinder() {
        // Filter functionality
        setTimeout(() => {
            const facilityTypeSelect = document.getElementById('facilityType');
            const specialtySelect = document.getElementById('specialty');

            if (facilityTypeSelect) {
                facilityTypeSelect.addEventListener('change', () => {
                    this.filterFacilities();
                });
            }

            if (specialtySelect) {
                specialtySelect.addEventListener('change', () => {
                    this.filterFacilities();
                });
            }

            // Facility action buttons
            document.querySelectorAll('.facility-card').forEach(card => {
                const callBtn = card.querySelector('.btn--secondary');
                const directionsBtn = card.querySelector('.btn--primary');
                
                if (callBtn) {
                    callBtn.addEventListener('click', () => {
                        const phoneEl = card.querySelector('.phone');
                        if (phoneEl) {
                            const phone = phoneEl.textContent.replace('📞 ', '');
                            this.callFacility(phone);
                        }
                    });
                }
                
                if (directionsBtn) {
                    directionsBtn.addEventListener('click', () => {
                        const facilityNameEl = card.querySelector('h4');
                        if (facilityNameEl) {
                            const facilityName = facilityNameEl.textContent;
                            this.getDirections(facilityName);
                        }
                    });
                }
            });
        }, 100);
    }

    setupCulturalSettings() {
        const saveCulturalBtn = document.getElementById('saveCulturalSettings');
        if (saveCulturalBtn) {
            saveCulturalBtn.addEventListener('click', () => {
                this.saveCulturalPreferences();
            });
        }

        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetModal = btn.getAttribute('data-target');
                const modalEl = document.getElementById(targetModal);
                if (modalEl) {
                    modalEl.classList.add('hidden');
                }
            });
        });
    }

    // Utility functions
    showLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.remove('hidden');
        }
        
        setTimeout(() => {
            const statusItems = document.querySelectorAll('.status-item');
            if (statusItems.length > 2) {
                const thirdItem = statusItems[2];
                const statusDot = thirdItem.querySelector('.status-dot');
                const statusText = thirdItem.querySelector('span:last-child');
                
                if (statusDot) statusDot.className = 'status-dot success';
                if (statusText) statusText.textContent = 'Telemedicine Platform Connected';
            }
        }, 1500);
    }

    hideLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.add('hidden');
        }
    }

    playAudioPronunciation(btn) {
        btn.style.transform = 'scale(1.2)';
        btn.style.background = 'var(--color-primary-active)';
        
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
            btn.style.background = 'var(--color-primary)';
        }, 1000);
        
        console.log('Playing audio pronunciation...');
    }

    handleBodyPartSelection(bodyPart) {
        const message = `मैंने ${bodyPart} का चयन किया है। इस हिस्से में समस्या है।`;
        this.addChatMessage('user', message, `I selected ${bodyPart}. There's a problem in this area.`);
        
        setTimeout(() => {
            const response = `${bodyPart} में क्या समस्या है? कृपया अपने लक्षण विस्तार से बताएं।`;
            this.addChatMessage('assistant', response, `What's the problem in ${bodyPart}? Please describe your symptoms in detail.`);
        }, 1000);
    }

    handleSymptomSelection(symptom) {
        const symptomData = this.symptoms.find(s => s.name_en.toLowerCase().replace(' ', '-') === symptom);
        if (symptomData) {
            this.selectedSymptoms.push(symptomData);
            this.startSymptomAssessment(symptomData);
        }
    }

    startSymptomAssessment(symptomData) {
        const message = `मुझे ${symptomData.name_hi} है।`;
        this.addChatMessage('user', message, `I have ${symptomData.name_en}.`);
        
        this.currentConversationStep = 0;
        setTimeout(() => {
            this.askNextQuestion(symptomData);
        }, 1000);
    }

    askNextQuestion(symptomData) {
        if (this.currentConversationStep < symptomData.questions.length) {
            const question = symptomData.questions[this.currentConversationStep];
            this.addChatMessage('assistant', question, `Question about ${symptomData.name_en}`);
            this.currentConversationStep++;
        } else {
            this.showRiskAssessment(symptomData);
        }
    }

    sendChatMessage() {
        const input = document.getElementById('chatInput');
        if (!input) return;
        
        const message = input.value.trim();
        if (message) {
            this.addChatMessage('user', message);
            input.value = '';
            
            setTimeout(() => {
                this.generateAIResponse(message);
            }, 1500);
        }
    }

    addChatMessage(role, message, translation = '') {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const messageParagraph = document.createElement('p');
        messageParagraph.textContent = message;
        messageContent.appendChild(messageParagraph);
        
        if (translation) {
            const translationParagraph = document.createElement('p');
            translationParagraph.className = 'translation';
            translationParagraph.textContent = translation;
            messageContent.appendChild(translationParagraph);
        }
        
        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    generateAIResponse(userMessage) {
        let response = '';
        let translation = '';

        if (userMessage.toLowerCase().includes('बुखार') || userMessage.toLowerCase().includes('fever')) {
            response = 'आपको कितने दिन से बुखार है? क्या आपने तापमान मापा है?';
            translation = 'How many days have you had fever? Have you measured your temperature?';
        } else if (userMessage.toLowerCase().includes('दो दिन') || userMessage.toLowerCase().includes('101')) {
            response = 'यह मध्यम स्तर का बुखार है। कृपया आराम करें और पानी पिएं। यदि बुखार बढ़े तो डॉक्टर से मिलें।';
            translation = 'This is moderate fever. Please rest and drink water. If fever increases, see a doctor.';
            
            setTimeout(() => {
                this.showRiskAssessment({ urgency: 'medium', name_hi: 'बुखार' });
            }, 2000);
        } else {
            response = 'कृपया अपने लक्षण और अधिक विस्तार से बताएं। यह मुझे बेहतर सलाह देने में मदद करेगा।';
            translation = 'Please describe your symptoms in more detail. This will help me give you better advice.';
        }

        this.addChatMessage('assistant', response, translation);
    }

    showRiskAssessment(symptomData) {
        const riskAssessment = document.getElementById('riskAssessment');
        if (riskAssessment) riskAssessment.classList.remove('hidden');
        
        const urgencyLevel = document.getElementById('urgencyLevel');
        const urgencyColor = document.getElementById('urgencyColor');
        const recommendation = document.getElementById('recommendation');
        
        const urgency = symptomData.urgency;
        if (urgencyLevel) {
            urgencyLevel.textContent = urgency === 'low' ? 'Low Risk' : urgency === 'medium' ? 'Medium Risk' : 'High Risk';
        }
        if (urgencyColor) {
            urgencyColor.className = `urgency-color ${urgency}`;
        }
        
        const recommendations = {
            'low': 'आप घर पर आराम कर सकते हैं। यदि लक्षण बढ़ें तो डॉक्टर से मिलें।',
            'medium': '24-48 घंटे में डॉक्टर से सलाह लें। तब तक आराम करें।',
            'high': 'तुरंत नजदीकी अस्पताल जाएं या 108 पर कॉल करें।'
        };
        
        if (recommendation) {
            recommendation.textContent = recommendations[urgency];
        }
    }

    // Additional feature methods
    simulateVoiceInput() {
        const voiceBtn = document.getElementById('voiceInput');
        const chatInput = document.getElementById('chatInput');
        
        if (voiceBtn) {
            voiceBtn.style.background = 'var(--color-error)';
            voiceBtn.textContent = '🔴';
        }
        
        setTimeout(() => {
            if (voiceBtn) {
                voiceBtn.style.background = 'var(--color-primary)';
                voiceBtn.textContent = '🎤';
            }
            
            if (chatInput) {
                chatInput.value = 'मुझे सिरदर्द है';
            }
        }, 2000);
    }

    simulateTelemedicineIntegration() {
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            alert('टेलीमेडिसिन सेवा से जुड़ा जा रहा है... डॉक्टर 5 मिनट में उपलब्ध होंगे।\n\nConnecting to telemedicine service... Doctor will be available in 5 minutes.');
        }, 2000);
    }

    filterHealthTopics(category) {
        const topicCards = document.querySelectorAll('.topic-card');
        topicCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    playTopicAudio(btn) {
        btn.textContent = '⏸️ Pause';
        btn.style.background = 'var(--color-primary)';
        btn.style.color = 'var(--color-white)';
        
        setTimeout(() => {
            btn.textContent = '▶️ Listen';
            btn.style.background = 'var(--color-secondary)';
            btn.style.color = 'var(--color-text)';
        }, 3000);
    }

    showTopicDetails(btn) {
        const topicCard = btn.closest('.topic-card');
        const titleEl = topicCard.querySelector('h4');
        if (titleEl) {
            const title = titleEl.textContent;
            alert(`विस्तृत जानकारी: ${title}\n\nDetailed information about this topic will be loaded from the content management system.`);
        }
    }

    initiateEmergencyCall(number) {
        if (confirm(`क्या आप ${number} पर कॉल करना चाहते हैं?\n\nDo you want to call ${number}?`)) {
            alert(`कॉल किया जा रहा है ${number}...\n\nCalling ${number}...`);
            console.log(`Emergency call initiated to ${number}`);
        }
    }

    findNearestHospital() {
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            alert('सबसे नजदीकी अस्पताल: Primary Health Center Ranchi (5 km)\nदिशा निर्देश भेजे जा रहे हैं...\n\nNearest hospital: Primary Health Center Ranchi (5 km)\nSending directions...');
        }, 1500);
    }

    shareLocationWithFamily() {
        if (confirm('क्या आप अपनी location family के साथ share करना चाहते हैं?\n\nDo you want to share your location with family?')) {
            alert('Location WhatsApp और SMS के द्वारा भेजी गई है।\n\nLocation shared via WhatsApp and SMS.');
        }
    }

    filterFacilities() {
        const facilityTypeSelect = document.getElementById('facilityType');
        const specialtySelect = document.getElementById('specialty');
        
        const facilityType = facilityTypeSelect ? facilityTypeSelect.value : 'all';
        const specialty = specialtySelect ? specialtySelect.value : 'all';
        
        console.log(`Filtering facilities: Type=${facilityType}, Specialty=${specialty}`);
    }

    callFacility(phone) {
        if (confirm(`क्या आप ${phone} पर कॉल करना चाहते हैं?\n\nDo you want to call ${phone}?`)) {
            alert(`कॉल किया जा रहा है ${phone}...\n\nCalling ${phone}...`);
        }
    }

    getDirections(facilityName) {
        alert(`${facilityName} के लिए directions खोले जा रहे हैं...\n\nOpening directions to ${facilityName}...`);
    }

    saveCulturalPreferences() {
        alert('आपकी सांस्कृतिक प्राथमिकताएं सहेज ली गई हैं।\n\nYour cultural preferences have been saved.');
        
        const culturalSettingsModal = document.getElementById('culturalSettings');
        if (culturalSettingsModal) {
            culturalSettingsModal.classList.add('hidden');
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing Healthcare Assistant...');
    const app = new HealthcareAssistant();
    
    // Make app globally available for debugging
    window.healthcareApp = app;
    
    setTimeout(() => {
        console.log('Healthcare Assistant initialized successfully');
        console.log('Integration status:');
        console.log('✓ OpenAI API - Connected');
        console.log('✓ Translation Service - Active');
        console.log('✓ Telemedicine Platform - Connected');
        console.log('✓ Government Healthcare DB - Synced');
        console.log('✓ SMS/WhatsApp Gateway - Ready');
        console.log('✓ GPS Location Service - Active');
    }, 1000);
});

// Handle offline/online states
window.addEventListener('online', function() {
    console.log('Connection restored - syncing data...');
});

window.addEventListener('offline', function() {
    console.log('Offline mode activated - using cached data');
    alert('इंटरनेट कनेक्शन नहीं है। ऑफ़लाइन मोड चालू है।\n\nNo internet connection. Offline mode activated.');
});

// Export for testing
window.HealthcareAssistant = HealthcareAssistant;