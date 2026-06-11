document.addEventListener('DOMContentLoaded', () => {

    // ─── View Switching ──────────────────────────────────────────────────────
    const dashboardLayer = document.getElementById('dashboard-layer');
    const matchflowView = document.getElementById('matchflow-view');
    const btnOpenMatchflow = document.getElementById('btn-open-matchflow');
    const btnBackDashboard = document.getElementById('btn-back-dashboard');

    if (btnOpenMatchflow) {
        btnOpenMatchflow.addEventListener('click', () => {
            dashboardLayer.classList.add('hidden');
            matchflowView.classList.remove('hidden');
            // Reset card state when opening
            resetCardState();
        });
    }

    if (btnBackDashboard) {
        btnBackDashboard.addEventListener('click', () => {
            matchflowView.classList.add('hidden');
            dashboardLayer.classList.remove('hidden');
        });
    }

    // ─── Job Data ─────────────────────────────────────────────────────────────
    const jobList = [
        {
            company: 'Stripe',
            location: 'Remote',
            role: 'FRONTEND ENGINEER INTERN',
            logoClass: 'fa-stripe-s',
            logoColor: '#635bff',
            logoBg: '#fff',
            tags: ['React', 'TypeScript', 'Node.js'],
            alignment: 'Production React Deployments, FinTech Systems, High-performance UI'
        },
        {
            company: 'Vercel',
            location: 'San Francisco, CA',
            role: 'SOFTWARE ENGINEER INTERN',
            logoClass: 'fa-vimeo-v',
            logoColor: '#ffffff',
            logoBg: '#000',
            tags: ['Next.js', 'React', 'Go'],
            alignment: 'Edge Computing, Open Source, High-performance UI'
        },
        {
            company: 'Discord',
            location: 'Remote',
            role: 'FULLSTACK INTERN',
            logoClass: 'fa-discord',
            logoColor: '#5865F2',
            logoBg: '#fff',
            tags: ['React', 'Python', 'WebRTC'],
            alignment: 'Real-time Systems, Distributed Architecture, Community Building'
        },
        {
            company: 'Figma',
            location: 'San Francisco, CA',
            role: 'DESIGN ENGINEER INTERN',
            logoClass: 'fa-figma',
            logoColor: '#F24E1E',
            logoBg: '#fff',
            tags: ['React', 'WebGL', 'TypeScript'],
            alignment: 'Design Tooling, Creative Workflows, Web Performance'
        },
        {
            company: 'Linear',
            location: 'Remote',
            role: 'PRODUCT ENGINEER INTERN',
            logoClass: 'fa-bezier-curve',
            logoColor: '#5E6AD2',
            logoBg: '#fff',
            tags: ['React', 'GraphQL', 'TypeScript'],
            alignment: 'Product Craft, Developer Tools, Fast Iteration'
        }
    ];

    let currentJobIndex = 0;
    let isAnimating = false;

    // ─── DOM Elements ─────────────────────────────────────────────────────────
    const btnPass = document.getElementById('btn-pass');
    const btnMatch = document.getElementById('btn-match');
    const jobCard = document.getElementById('current-job-card');
    const cardBadge = document.getElementById('chat-badge');
    const chatList = document.getElementById('chat-list');
    const hintPass = document.getElementById('swipe-hint-pass');
    const hintMatch = document.getElementById('swipe-hint-match');
    const toast = document.getElementById('match-toast');
    const toastText = document.getElementById('match-toast-text');

    const cardCompany = document.getElementById('card-company');
    const cardRole = document.getElementById('card-role');
    const cardTags = document.getElementById('card-tags');
    const cardDesc = document.getElementById('card-desc');
    const logoBox = document.querySelector('.company-logo-box');
    const locationSpan = document.querySelector('.company-details span');

    // --- Role Toggle in MatchFlow ---
    const roleSelector = document.querySelector('.sidebar-left .role-selector');
    if (roleSelector) {
        roleSelector.style.cursor = 'pointer';
        roleSelector.addEventListener('click', () => {
            const roleText = roleSelector.querySelector('.role-current span');
            const roleIcon = roleSelector.querySelector('.role-current i');

            if (roleText && roleIcon) {
                if (roleText.textContent === 'Student') {
                    roleText.textContent = 'Employer';
                    roleIcon.className = 'fa-solid fa-building';
                } else {
                    roleText.textContent = 'Student';
                    roleIcon.className = 'fa-solid fa-graduation-cap';
                }
            }
        });
    }

    // ─── Card Update ──────────────────────────────────────────────────────────
    function resetCardState() {
        currentJobIndex = 0;
        updateCard(jobList[0]);
    }

    function updateCard(job) {
        if (!job) {
            jobCard.style.transition = 'none';
            jobCard.style.transform = '';
            jobCard.style.opacity = '1';
            jobCard.innerHTML = `
                <div class="no-more-jobs">
                    <i class="fa-solid fa-party-horn"></i>
                    <h3>You're all caught up!</h3>
                    <p>Check back later for new roles.</p>
                    <button class="btn btn-primary" onclick="location.reload()">
                        <i class="fa-solid fa-rotate-right"></i> Start Over
                    </button>
                </div>`;
            return;
        }

        // Update text / icons
        cardCompany.textContent = job.company;
        cardRole.textContent = job.role;
        locationSpan.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${job.location}`;

        const logoIcon = logoBox.querySelector('i');
        logoIcon.className = `fa-brands ${job.logoClass}`;
        logoIcon.style.color = job.logoColor;
        logoIcon.style.fontSize = '2rem';
        logoBox.style.background = job.logoBg;

        cardTags.innerHTML = job.tags
            .map(t => `<span class="tag">${t}</span>`)
            .join('');
        cardDesc.innerHTML = `This role offers mentorship in: <strong>${job.alignment}</strong>`;

        // Animate card in
        jobCard.style.transition = 'none';
        jobCard.style.transform = 'translateY(24px)';
        jobCard.style.opacity = '0';

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                jobCard.style.transition = 'transform 0.38s cubic-bezier(.22,.68,0,1.2), opacity 0.3s ease';
                jobCard.style.transform = 'translateY(0)';
                jobCard.style.opacity = '1';
            });
        });
    }

    // ─── Swipe Animation ──────────────────────────────────────────────────────
    function animateSwipe(direction) {
        if (isAnimating) return;
        if (currentJobIndex >= jobList.length) return;

        isAnimating = true;
        const currentJob = jobList[currentJobIndex];

        jobCard.style.transition = 'transform 0.42s cubic-bezier(.4,0,.2,1), opacity 0.35s ease';
        jobCard.style.transform = direction === 'left'
            ? 'translateX(-110%) rotate(-12deg)'
            : 'translateX(110%) rotate(12deg)';
        jobCard.style.opacity = '0';

        // Hide hints
        hintPass.style.opacity = '0';
        hintMatch.style.opacity = '0';

        if (direction === 'right' && currentJob) {
            addMatchToSidebar(currentJob);
            showToast(currentJob.company);
        }

        setTimeout(() => {
            currentJobIndex++;
            updateCard(jobList[currentJobIndex] || null);
            isAnimating = false;
        }, 420);
    }

    // ─── Toast ────────────────────────────────────────────────────────────────
    let toastTimer;
    function showToast(companyName) {
        clearTimeout(toastTimer);
        toastText.textContent = `Match requested with ${companyName}!`;
        toast.classList.remove('hidden', 'toast-hide');
        toast.classList.add('toast-show');
        toastTimer = setTimeout(() => {
            toast.classList.remove('toast-show');
            toast.classList.add('toast-hide');
            setTimeout(() => toast.classList.add('hidden'), 400);
        }, 2800);
    }

    // ─── Sidebar Update ───────────────────────────────────────────────────────
    function addMatchToSidebar(job) {
        // Update badge
        const currentCount = parseInt(cardBadge.textContent) || 0;
        cardBadge.textContent = currentCount + 1;

        // Add pulse to badge
        cardBadge.classList.remove('badge-pulse');
        void cardBadge.offsetWidth; // reflow to restart animation
        cardBadge.classList.add('badge-pulse');

        const logoContent = `<i class="fa-brands ${job.logoClass}" style="color:${job.logoColor}"></i>`;
        const logoBgStyle = `background: ${job.logoBg === '#fff' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.5)'}`;

        const newChat = document.createElement('div');
        newChat.className = 'chat-item glass-panel chat-item-new';
        newChat.innerHTML = `
            <div class="chat-item-header flex-between">
                <div class="chat-company">
                    <div class="chat-logo" style="${logoBgStyle}">${logoContent}</div>
                    <span>${job.company}</span>
                </div>
                <i class="fa-solid fa-chevron-right text-muted"></i>
            </div>
            <div class="chat-time"><i class="fa-regular fa-clock"></i> Just now</div>
            <div class="chat-status status-dark status-text-teal">Match requested</div>
        `;

        chatList.insertBefore(newChat, chatList.firstChild);

        // Trigger slide-in after paint
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                newChat.classList.add('chat-item-visible');
            });
        });
    }

    // ─── Button Listeners ─────────────────────────────────────────────────────
    btnPass.addEventListener('click', () => animateSwipe('left'));
    btnMatch.addEventListener('click', () => animateSwipe('right'));

    // ─── Keyboard Support ─────────────────────────────────────────────────────
    document.addEventListener('keydown', (e) => {
        if (matchflowView.classList.contains('hidden')) return;
        if (e.key === 'ArrowLeft' || e.key === 'a') animateSwipe('left');
        if (e.key === 'ArrowRight' || e.key === 'd') animateSwipe('right');
    });

    // ─── Touch / Drag Support ─────────────────────────────────────────────────
    let touchStartX = 0;
    let touchStartY = 0;
    let isDragging = false;

    jobCard.addEventListener('mousedown', dragStart);
    jobCard.addEventListener('touchstart', dragStart, { passive: true });
    document.addEventListener('mousemove', dragMove);
    document.addEventListener('touchmove', dragMove, { passive: true });
    document.addEventListener('mouseup', dragEnd);
    document.addEventListener('touchend', dragEnd);

    function dragStart(e) {
        if (isAnimating || currentJobIndex >= jobList.length) return;
        isDragging = true;
        touchStartX = e.touches ? e.touches[0].clientX : e.clientX;
        touchStartY = e.touches ? e.touches[0].clientY : e.clientY;
        jobCard.style.transition = 'none';
        jobCard.style.cursor = 'grabbing';
    }

    function dragMove(e) {
        if (!isDragging) return;
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        const dx = x - touchStartX;
        const rot = dx * 0.07;
        jobCard.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;

        // Show hints based on direction
        const threshold = 60;
        if (dx < -threshold) {
            hintPass.style.opacity = Math.min(1, (-dx - threshold) / 80) + '';
            hintMatch.style.opacity = '0';
        } else if (dx > threshold) {
            hintMatch.style.opacity = Math.min(1, (dx - threshold) / 80) + '';
            hintPass.style.opacity = '0';
        } else {
            hintPass.style.opacity = '0';
            hintMatch.style.opacity = '0';
        }
    }

    function dragEnd(e) {
        if (!isDragging) return;
        isDragging = false;
        jobCard.style.cursor = '';

        const x = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
        const dx = x - touchStartX;

        hintPass.style.opacity = '0';
        hintMatch.style.opacity = '0';

        if (dx < -100) {
            animateSwipe('left');
        } else if (dx > 100) {
            animateSwipe('right');
        } else {
            // Snap back
            jobCard.style.transition = 'transform 0.35s cubic-bezier(.22,.68,0,1.2)';
            jobCard.style.transform = 'translateX(0) rotate(0)';
        }
    }

    // ─── Status Toggle ────────────────────────────────────────────────────────
    const statusToggle = document.querySelector('.status-toggle');
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.querySelector('.status-text');
    let isActive = true;

    statusToggle.addEventListener('click', () => {
        isActive = !isActive;
        if (isActive) {
            statusDot.style.backgroundColor = 'var(--accent-teal)';
            statusDot.style.boxShadow = '0 0 8px var(--accent-teal)';
            statusText.textContent = 'ACTIVE SEEKING MODE';
            statusToggle.style.background = 'rgba(13, 148, 136, 0.1)';
            statusToggle.style.borderColor = 'rgba(13, 148, 136, 0.3)';
            statusText.style.color = 'var(--accent-teal)';
        } else {
            statusDot.style.backgroundColor = '#64748b';
            statusDot.style.boxShadow = 'none';
            statusText.textContent = 'PAUSED MATCHING';
            statusToggle.style.background = 'rgba(255, 255, 255, 0.05)';
            statusToggle.style.borderColor = 'var(--glass-border)';
            statusText.style.color = '#94a3b8';
        }
    });

    // ─── Sidebar Nav ──────────────────────────────────────────────────────────
    const navItems = document.querySelectorAll('.nav-item[data-nav]');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // ─── Keyboard shortcut hint ───────────────────────────────────────────────
    // Show hint briefly when MatchFlow opens
    if (btnOpenMatchflow) {
        btnOpenMatchflow.addEventListener('click', () => {
            setTimeout(() => {
                const hint = document.createElement('div');
                hint.className = 'keyboard-hint';
                hint.innerHTML = '<kbd>←</kbd> Pass &nbsp; <kbd>→</kbd> Match &nbsp; or drag the card';
                document.querySelector('.main-content-center').appendChild(hint);
                setTimeout(() => hint.classList.add('hint-fade'), 2500);
                setTimeout(() => hint.remove(), 3200);
            }, 300);
        });
    }

    // ─── Chat Modal Logic ─────────────────────────────────────────────────────
    const chatModal = document.getElementById('chat-modal');
    const closeChatModal = document.getElementById('close-chat-modal');
    const chatModalCompany = document.getElementById('chat-modal-company');
    const chatModalLogo = document.getElementById('chat-modal-logo');
    const chatModalStatus = document.getElementById('chat-modal-status');
    const chatMessages = document.getElementById('chat-modal-messages');
    const chatInput = document.getElementById('chat-input');
    const sendChatBtn = document.getElementById('send-chat-btn');

    // Sample initial messages for the mock chat
    const mockMessages = {
        'Rippling': [
            { sender: 'company', text: 'Hi Alex! We reviewed your profile and would love to schedule an interview.' }
        ],
        'OpenAI': [
            { sender: 'company', text: 'Thanks for requesting a match! Our team is currently reviewing your application.' }
        ],
        'Figma': [
            { sender: 'company', text: 'Hey Alex, we have a quick design exercise we would like you to complete.' },
            { sender: 'user', text: 'Sounds great! I will get started on it this weekend.' }
        ]
    };

    let currentChatCompany = '';

    function openChat(companyName, logoHTML, logoBg, statusText) {
        if (!chatModal) return;
        currentChatCompany = companyName;
        chatModalCompany.textContent = companyName;
        chatModalLogo.innerHTML = logoHTML;
        chatModalLogo.style.background = logoBg;
        chatModalStatus.textContent = statusText;

        // Initialize messages array if it doesn't exist
        if (!mockMessages[companyName]) {
            mockMessages[companyName] = [{ sender: 'company', text: `Hi Alex, thanks for connecting with ${companyName}!` }];
        }

        // Populate messages
        chatMessages.innerHTML = '';
        mockMessages[companyName].forEach(msg => appendMessage(msg.text, msg.sender));

        chatModal.classList.remove('hidden');
    }

    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.style.maxWidth = '80%';
        msgDiv.style.padding = '0.75rem 1rem';
        msgDiv.style.borderRadius = '12px';
        msgDiv.style.fontSize = '0.9rem';
        msgDiv.style.lineHeight = '1.4';

        if (sender === 'user') {
            msgDiv.style.alignSelf = 'flex-end';
            msgDiv.style.background = 'var(--accent-teal)';
            msgDiv.style.color = 'white';
            msgDiv.style.borderBottomRightRadius = '4px';
        } else {
            msgDiv.style.alignSelf = 'flex-start';
            msgDiv.style.background = 'rgba(255, 255, 255, 0.1)';
            msgDiv.style.color = 'var(--text-main)';
            msgDiv.style.borderBottomLeftRadius = '4px';
        }
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Delegate click event to chat list for both hardcoded and dynamically added items
    chatList.addEventListener('click', (e) => {
        const chatItem = e.target.closest('.chat-item');
        if (!chatItem) return;

        const companyName = chatItem.querySelector('.chat-company span').textContent;
        const logoHTML = chatItem.querySelector('.chat-logo').innerHTML;
        const logoBg = chatItem.querySelector('.chat-logo').style.background;
        const statusText = chatItem.querySelector('.chat-status').textContent;

        openChat(companyName, logoHTML, logoBg, statusText);
    });

    if (closeChatModal) {
        closeChatModal.addEventListener('click', () => {
            chatModal.classList.add('hidden');
        });
    }

    if (chatModal) {
        chatModal.addEventListener('click', (e) => {
            if (e.target === chatModal) chatModal.classList.add('hidden');
        });
    }

    function handleSend() {
        const text = chatInput.value.trim();
        if (text && currentChatCompany) {
            // Save user message to mockMessages state
            mockMessages[currentChatCompany].push({ sender: 'user', text });
            appendMessage(text, 'user');
            chatInput.value = '';

            // Mock company reply
            const replyCompany = currentChatCompany;
            setTimeout(() => {
                // Save company reply to state
                const replyText = 'We will get back to you soon!';
                mockMessages[replyCompany].push({ sender: 'company', text: replyText });

                // Only append to DOM if the modal is still open and showing the same company
                if (!chatModal.classList.contains('hidden') && currentChatCompany === replyCompany) {
                    appendMessage(replyText, 'company');
                }
            }, 1000);
        }
    }

    if (sendChatBtn) {
        sendChatBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

});