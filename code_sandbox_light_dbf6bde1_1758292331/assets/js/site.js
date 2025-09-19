/**
 * Clikin Tech - Site-specific JavaScript
 * Custom animations and interactive features
 */

// Site-specific functionality
class SiteEffects {
  constructor() {
    this.init();
  }

  init() {
    this.setupParallaxEffect();
    this.setupNeonEffects();
    this.setupCounterAnimations();
    this.setupTechStackAnimation();
  }

  setupParallaxEffect() {
    const heroBackground = document.querySelector('.hero-bg img');
    
    if (heroBackground) {
      const handleScroll = () => {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        heroBackground.style.transform = `translateY(${parallax}px)`;
      };

      window.addEventListener('scroll', handleScroll);
    }
  }

  setupNeonEffects() {
    // Add interactive neon glow to cards
    const neonCards = document.querySelectorAll('.card.neon');
    
    neonCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 0 30px rgba(0, 255, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.4)';
      });

      card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '';
      });
    });

    // Animate neon buttons
    const neonButtons = document.querySelectorAll('.btn-neon, .btn-neon-outline');
    
    neonButtons.forEach(button => {
      button.addEventListener('mouseenter', () => {
        button.style.textShadow = '0 0 10px currentColor';
      });

      button.addEventListener('mouseleave', () => {
        button.style.textShadow = '';
      });
    });
  }

  setupCounterAnimations() {
    // Create stats section if needed
    this.createStatsSection();

    const counters = document.querySelectorAll('.counter');
    
    if (counters.length > 0 && 'IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      counters.forEach(counter => counterObserver.observe(counter));
    }
  }

  createStatsSection() {
    // Add a stats section after the hero if it doesn't exist
    const existingStats = document.querySelector('.stats-section');
    if (existingStats) return;

    const hero = document.querySelector('.hero');
    if (!hero) return;

    const statsHTML = `
      <section class="section stats-section">
        <div class="container">
          <div class="stats-row">
            <div class="stat-item" data-aos="fade-up">
              <div class="stat-number counter" data-target="50">0</div>
              <div class="stat-label">AI Projects Delivered</div>
            </div>
            <div class="stat-item" data-aos="fade-up" data-aos-delay="100">
              <div class="stat-number counter" data-target="95">0</div>
              <div class="stat-label">Client Satisfaction %</div>
            </div>
            <div class="stat-item" data-aos="fade-up" data-aos-delay="200">
              <div class="stat-number counter" data-target="24">0</div>
              <div class="stat-label">Industries Served</div>
            </div>
            <div class="stat-item" data-aos="fade-up" data-aos-delay="300">
              <div class="stat-number counter" data-target="3">0</div>
              <div class="stat-label">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>
    `;

    hero.insertAdjacentHTML('afterend', statsHTML);

    // Add CSS for stats section
    this.addStatsCSS();
  }

  addStatsCSS() {
    const style = document.createElement('style');
    style.textContent = `
      .stats-section {
        background: linear-gradient(135deg, var(--accent-color) 0%, var(--secondary-color) 100%);
        padding: 3rem 0;
      }
      
      .stats-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 2rem;
        text-align: center;
      }
      
      .stat-item {
        padding: 1rem;
      }
      
      .stat-number {
        font-size: 3rem;
        font-weight: 700;
        background: linear-gradient(45deg, var(--primary-color), var(--neon-color));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 0.5rem;
      }
      
      .stat-label {
        color: var(--text-secondary);
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      
      @media (max-width: 768px) {
        .stat-number {
          font-size: 2.5rem;
        }
        .stats-row {
          grid-template-columns: repeat(2, 1fr);
        }
      }
    `;
    document.head.appendChild(style);
  }

  animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    updateCounter();
  }

  setupTechStackAnimation() {
    // Add floating tech icons animation
    this.createTechIcons();
  }

  createTechIcons() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const techIcons = [
      { icon: '🤖', name: 'AI' },
      { icon: '🧠', name: 'ML' },
      { icon: '📊', name: 'Data' },
      { icon: '💡', name: 'Innovation' },
      { icon: '⚡', name: 'Performance' },
      { icon: '🔮', name: 'Future' }
    ];

    const iconContainer = document.createElement('div');
    iconContainer.className = 'floating-icons';
    iconContainer.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;
      z-index: 1;
    `;

    techIcons.forEach((tech, index) => {
      const iconElement = document.createElement('div');
      iconElement.className = 'floating-icon';
      iconElement.innerHTML = tech.icon;
      iconElement.style.cssText = `
        position: absolute;
        font-size: 2rem;
        opacity: 0.1;
        animation: float ${8 + index}s ease-in-out infinite;
        animation-delay: ${index * 0.5}s;
        left: ${20 + (index * 10)}%;
        top: ${30 + (index % 3) * 20}%;
      `;
      iconContainer.appendChild(iconElement);
    });

    hero.appendChild(iconContainer);

    // Add floating animation CSS
    this.addFloatingCSS();
  }

  addFloatingCSS() {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% {
          transform: translateY(0px) rotate(0deg);
        }
        25% {
          transform: translateY(-20px) rotate(5deg);
        }
        50% {
          transform: translateY(-40px) rotate(0deg);
        }
        75% {
          transform: translateY(-20px) rotate(-5deg);
        }
      }
      
      .floating-icon {
        transition: opacity 0.3s ease;
      }
      
      .hero:hover .floating-icon {
        opacity: 0.3;
      }
    `;
    document.head.appendChild(style);
  }
}

// Interactive Demo Section
class InteractiveDemo {
  constructor() {
    this.createDemoSection();
  }

  createDemoSection() {
    const solutions = document.getElementById('solutions');
    if (!solutions) return;

    const demoHTML = `
      <section class="section demo-section">
        <div class="container">
          <h2 class="section-title">Experience Our AI in Action</h2>
          <div class="demo-container">
            <div class="demo-tabs">
              <button class="demo-tab active" data-demo="chatbot">AI Chatbot</button>
              <button class="demo-tab" data-demo="analytics">Predictive Analytics</button>
              <button class="demo-tab" data-demo="vision">Computer Vision</button>
            </div>
            <div class="demo-content">
              <div class="demo-panel active" id="chatbot">
                <div class="chat-interface">
                  <div class="chat-messages" id="chatMessages">
                    <div class="message bot">
                      <div class="message-content">
                        👋 Hello! I'm an AI assistant. Try asking me about Clikin Tech's services!
                      </div>
                    </div>
                  </div>
                  <div class="chat-input">
                    <input type="text" id="chatInput" placeholder="Ask me anything about our AI solutions...">
                    <button id="sendMessage">Send</button>
                  </div>
                </div>
              </div>
              <div class="demo-panel" id="analytics">
                <div class="analytics-demo">
                  <h4>Sales Prediction Model</h4>
                  <canvas id="analyticsChart" style="max-height: 300px;"></canvas>
                  <button id="generatePrediction" class="btn btn-primary">Generate New Prediction</button>
                </div>
              </div>
              <div class="demo-panel" id="vision">
                <div class="vision-demo">
                  <h4>Object Detection Demo</h4>
                  <div class="upload-area" id="uploadArea">
                    <p>Drop an image here or click to upload</p>
                    <input type="file" id="imageUpload" accept="image/*" style="display: none;">
                  </div>
                  <div id="imagePreview" style="display: none;">
                    <img id="previewImage" style="max-width: 100%; height: auto;">
                    <div id="detectionResults"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    solutions.insertAdjacentHTML('afterend', demoHTML);
    this.addDemoCSS();
    this.setupDemoInteractivity();
  }

  addDemoCSS() {
    const style = document.createElement('style');
    style.textContent = `
      .demo-section {
        background: linear-gradient(135deg, var(--background-dark) 0%, var(--accent-color) 100%);
      }
      
      .demo-container {
        max-width: 800px;
        margin: 0 auto;
      }
      
      .demo-tabs {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 2rem;
      }
      
      .demo-tab {
        padding: 1rem 2rem;
        background: transparent;
        border: 2px solid var(--primary-color);
        color: var(--primary-color);
        border-radius: var(--border-radius);
        cursor: pointer;
        transition: var(--transition);
        font-family: var(--font-primary);
      }
      
      .demo-tab.active,
      .demo-tab:hover {
        background: var(--primary-color);
        color: var(--secondary-color);
      }
      
      .demo-panel {
        display: none;
        background: var(--glass-bg);
        backdrop-filter: blur(10px);
        border-radius: var(--border-radius);
        padding: 2rem;
        border: 1px solid var(--glass-border);
      }
      
      .demo-panel.active {
        display: block;
      }
      
      .chat-interface {
        max-width: 600px;
        margin: 0 auto;
      }
      
      .chat-messages {
        height: 300px;
        overflow-y: auto;
        padding: 1rem;
        background: rgba(0, 0, 0, 0.2);
        border-radius: var(--border-radius);
        margin-bottom: 1rem;
      }
      
      .message {
        margin-bottom: 1rem;
        display: flex;
        gap: 0.5rem;
      }
      
      .message.bot .message-content {
        background: var(--primary-color);
        color: var(--secondary-color);
        margin-right: auto;
      }
      
      .message.user .message-content {
        background: var(--glass-bg);
        color: var(--text-primary);
        margin-left: auto;
      }
      
      .message-content {
        padding: 0.75rem 1rem;
        border-radius: 1rem;
        max-width: 80%;
      }
      
      .chat-input {
        display: flex;
        gap: 0.5rem;
      }
      
      .chat-input input {
        flex: 1;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--glass-border);
        border-radius: var(--border-radius);
        color: var(--text-primary);
        font-family: var(--font-primary);
      }
      
      .upload-area {
        border: 2px dashed var(--primary-color);
        border-radius: var(--border-radius);
        padding: 3rem;
        text-align: center;
        cursor: pointer;
        transition: var(--transition);
      }
      
      .upload-area:hover {
        border-color: var(--neon-color);
        background: rgba(0, 255, 255, 0.05);
      }
      
      @media (max-width: 768px) {
        .demo-tabs {
          flex-direction: column;
        }
        
        .demo-tab {
          padding: 0.75rem 1rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  setupDemoInteractivity() {
    // Tab switching
    document.querySelectorAll('.demo-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const demoType = tab.dataset.demo;
        
        // Update active tab
        document.querySelectorAll('.demo-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update active panel
        document.querySelectorAll('.demo-panel').forEach(panel => panel.classList.remove('active'));
        document.getElementById(demoType).classList.add('active');
      });
    });

    // Chatbot functionality
    this.setupChatbot();
    
    // Analytics demo
    this.setupAnalytics();
    
    // Vision demo
    this.setupVisionDemo();
  }

  setupChatbot() {
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');

    const responses = [
      "Clikin Tech specializes in AI & ML development, creating predictive analytics and computer vision solutions.",
      "We serve industries like Healthcare, Logistics, Retail, Fintech, HR-Tech, and Ed-Tech with custom AI solutions.",
      "Our LLM integration services include custom assistants, semantic search, and intelligent chatbots like this one!",
      "We follow a proven process: Discovery → Development → Deployment → Optimization for maximum ROI.",
      "Our data science team creates advanced dashboards, BI solutions, and statistical models for actionable insights."
    ];

    const sendMessage = () => {
      const message = chatInput.value.trim();
      if (!message) return;

      // Add user message
      chatMessages.innerHTML += `
        <div class="message user">
          <div class="message-content">${message}</div>
        </div>
      `;

      chatInput.value = '';

      // Simulate bot response
      setTimeout(() => {
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        chatMessages.innerHTML += `
          <div class="message bot">
            <div class="message-content">${randomResponse}</div>
          </div>
        `;
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);

      chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    sendButton.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

  setupAnalytics() {
    // This would integrate with Chart.js if available
    const generateButton = document.getElementById('generatePrediction');
    if (generateButton) {
      generateButton.addEventListener('click', () => {
        alert('Analytics demo would show predictive charts here. Chart.js integration available on request.');
      });
    }
  }

  setupVisionDemo() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const previewImage = document.getElementById('previewImage');

    uploadArea.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          previewImage.src = e.target.result;
          imagePreview.style.display = 'block';
          uploadArea.style.display = 'none';
          
          // Simulate object detection
          setTimeout(() => {
            document.getElementById('detectionResults').innerHTML = `
              <div style="margin-top: 1rem; padding: 1rem; background: rgba(0, 255, 255, 0.1); border-radius: 8px;">
                <strong>Detected Objects:</strong> Person (95%), Car (87%), Building (78%)
                <br><small>* This is a simulated demo. Real computer vision integration available.</small>
              </div>
            `;
          }, 1500);
        };
        reader.readAsDataURL(file);
      }
    });
  }
}

// Initialize site effects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  new SiteEffects();
  new InteractiveDemo();
});

// Add to global namespace
if (window.ClikinTech) {
  window.ClikinTech.SiteEffects = SiteEffects;
  window.ClikinTech.InteractiveDemo = InteractiveDemo;
}