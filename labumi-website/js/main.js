/* ===========================
   L'ABUMI Website JavaScript
   Navigation, Quiz, Forms, FAQ
   =========================== */

// === Mobile Navigation Toggle ===
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
});

// === Product Quiz Logic ===
const quizData = {
    questions: [
        {
            id: 'concern',
            question: "What's your main skin concern?",
            options: [
                { value: 'dryness', label: 'Dryness & Dehydration', desc: 'Skin feels tight, flaky, or lacks moisture' },
                { value: 'dullness', label: 'Dullness & Lack of Radiance', desc: 'Skin looks tired, uneven, or lacks glow' },
                { value: 'lines', label: 'Fine Lines & Aging', desc: 'Visible lines, wrinkles, or loss of firmness' },
                { value: 'tone', label: 'Uneven Skin Tone', desc: 'Dark spots, discoloration, or blotchy appearance' }
            ]
        },
        {
            id: 'type',
            question: "What's your skin type?",
            options: [
                { value: 'oily', label: 'Oily', desc: 'Shiny, prone to enlarged pores and breakouts' },
                { value: 'dry', label: 'Dry', desc: 'Tight, rough, sometimes flaky' },
                { value: 'combination', label: 'Combination', desc: 'Oily T-zone, dry cheeks' },
                { value: 'sensitive', label: 'Sensitive', desc: 'Easily irritated, reactive to products' }
            ]
        },
        {
            id: 'routine',
            question: "What's your preferred skincare routine?",
            options: [
                { value: 'simple', label: 'Simple (1-2 products)', desc: 'Quick and easy, minimal steps' },
                { value: 'complete', label: 'Complete (3-4 products)', desc: 'Full routine for best results' }
            ]
        }
    ],
    
    // Product recommendations based on answers
    recommendations: {
        'dryness-simple': {
            products: ['mist', 'cream'],
            reason: 'For dry skin, hydration is key. The BLEA MIST provides instant moisture while BLEA CREAM locks it in all day.'
        },
        'dryness-complete': {
            products: ['mist', 'ampoule', 'cream'],
            reason: 'Your complete hydration routine: MIST for instant moisture, AMPOULE for deep treatment, and CREAM to seal everything in.'
        },
        'dullness-simple': {
            products: ['toneup'],
            reason: 'For instant radiance, TONE UP CREAM is your go-to. It brightens immediately while providing daily skincare benefits.'
        },
        'dullness-complete': {
            products: ['mist', 'ampoule', 'toneup'],
            reason: 'For lasting glow: MIST to prep, AMPOULE for vitamin-rich brightening, and TONE UP CREAM for instant radiance.'
        },
        'lines-simple': {
            products: ['ampoule'],
            reason: 'BLEA AMPOULE with Sea Buckthorn is your concentrated anti-aging treatment. Use morning and night for best results.'
        },
        'lines-complete': {
            products: ['ampoule', 'cream', 'toneup'],
            reason: 'Combat aging with AMPOULE treatment, CREAM for overnight repair, and TONE UP for daytime protection and glow.'
        },
        'tone-simple': {
            products: ['toneup'],
            reason: 'TONE UP CREAM evens out skin tone instantly while working to brighten over time. Perfect for daily use!'
        },
        'tone-complete': {
            products: ['mist', 'ampoule', 'toneup'],
            reason: 'Even your tone with MIST hydration, AMPOULE brightening treatment, and TONE UP CREAM for instant perfection.'
        }
    },
    
    products: {
        mist: {
            name: 'BLEA MIST',
            korean: '비아 미스트',
            size: '100ml / 3.38 fl.oz',
            desc: 'Hydrating daily mist for instant moisture and refreshment',
            color: '#e8f4f8'
        },
        ampoule: {
            name: 'BLEA AMPOULE',
            korean: '비아 앰플',
            size: '50ml / 1.69 fl.oz',
            desc: 'Concentrated serum with Sea Buckthorn for brightening and repair',
            color: '#f8e8f4'
        },
        cream: {
            name: 'BLEA CREAM',
            korean: '비아 크림',
            size: '50g / 1.76 oz',
            desc: 'Daily moisturizer for smooth, radiant skin',
            color: '#f4f8e8'
        },
        toneup: {
            name: 'TONE UP CREAM',
            korean: '톤업 크림',
            size: '50g / 1.76 oz',
            desc: 'Instant brightening makeup base with skincare benefits',
            color: '#f8f4e8'
        }
    }
};

// Quiz state
let currentQuestion = 0;
let answers = {};

// Initialize quiz if on quiz page
document.addEventListener('DOMContentLoaded', function() {
    const quizContainer = document.querySelector('.quiz-container');
    if (quizContainer) {
        initQuiz();
    }
});

function initQuiz() {
    // Render first question
    renderQuestion(0);
    updateProgress();
}

function renderQuestion(index) {
    const question = quizData.questions[index];
    const questionsContainer = document.getElementById('quiz-questions');
    
    if (!questionsContainer) return;
    
    // Hide all questions
    document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
    
    // Show current question
    const questionEl = document.querySelector(`[data-question="${index}"]`);
    if (questionEl) {
        questionEl.classList.add('active');
    }
}

function selectOption(questionIndex, value) {
    const question = quizData.questions[questionIndex];
    answers[question.id] = value;
    
    // Visual feedback
    const questionEl = document.querySelector(`[data-question="${questionIndex}"]`);
    questionEl.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    // Auto-advance after short delay
    setTimeout(() => {
        if (questionIndex < quizData.questions.length - 1) {
            nextQuestion();
        } else {
            showResults();
        }
    }, 300);
}

function nextQuestion() {
    if (currentQuestion < quizData.questions.length - 1) {
        currentQuestion++;
        renderQuestion(currentQuestion);
        updateProgress();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion(currentQuestion);
        updateProgress();
    }
}

function updateProgress() {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((step, index) => {
        if (index <= currentQuestion) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function showResults() {
    const key = `${answers.concern}-${answers.routine}`;
    const recommendation = quizData.recommendations[key];
    
    if (!recommendation) {
        console.error('No recommendation found for:', key);
        return;
    }
    
    // Hide questions, show results
    document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
    const resultsEl = document.getElementById('quiz-results');
    if (resultsEl) {
        resultsEl.classList.add('active');
        
        // Populate results
        const productsContainer = document.getElementById('recommended-products');
        productsContainer.innerHTML = '';
        
        recommendation.products.forEach(productId => {
            const product = quizData.products[productId];
            productsContainer.innerHTML += `
                <div class="recommended-card">
                    <div class="recommended-image" style="background: linear-gradient(135deg, ${product.color}, #fff);"></div>
                    <div class="recommended-info">
                        <h3>${product.name}</h3>
                        <p class="product-korean">${product.korean}</p>
                        <p>${product.desc}</p>
                    </div>
                </div>
            `;
        });
        
        // Add reason
        const reasonEl = document.getElementById('recommendation-reason');
        if (reasonEl) {
            reasonEl.textContent = recommendation.reason;
        }
    }
}

function restartQuiz() {
    currentQuestion = 0;
    answers = {};
    
    // Reset UI
    document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    document.getElementById('quiz-results').classList.remove('active');
    renderQuestion(0);
    updateProgress();
}

// === FAQ Accordion ===
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// === Form Handling ===
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form[data-formspree]');
    
    forms.forEach(form => {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const submitBtn = form.querySelector('button[type="submit"]');
            const successMsg = form.querySelector('.form-success');
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            
            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    form.reset();
                    if (successMsg) {
                        successMsg.classList.add('show');
                    }
                    submitBtn.textContent = 'Sent!';
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                alert('Sorry, there was an error. Please try again.');
                submitBtn.textContent = 'Send Message';
            }
            
            submitBtn.disabled = false;
        });
    });
});

// === Smooth Scroll for Anchor Links ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// === Navbar Background on Scroll ===
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
    }
});

console.log('L\'ABUMI Website loaded successfully! 🌸');
