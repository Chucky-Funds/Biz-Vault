document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('testimonialGrid');
    const evalWrapper = document.getElementById('testimonialEval');
    const fadeWrapper = document.getElementById('fadeOutWrapper');
    const continueBtn = document.getElementById('continueBtn');

    let reviews = [];
    let loaded = 0;
    const BATCH_SIZE = 6;
    const MAX_REVIEWS = 200;
    const LIMIT_PER_CYCLE = 24; // stop every 24
    let cycleLimit = LIMIT_PER_CYCLE;
    let loading = false;
    let observer;

    // --- Shuffle Array Utility ---
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // --- Utilities ---
    function renderStars(rating) {
        let html = "";
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) html += `<i class="fas fa-star"></i>`;
            else if (i - rating === 0.5) html += `<i class="fas fa-star-half-alt"></i>`;
            else html += `<i class="far fa-star"></i>`;
        }
        return html;
    }

    function formatDate(dateStr) {
        const d = new Date(dateStr);
        return d.toLocaleDateString();
    }

    function renderBadges(badges) {
        if (!badges || !badges.length) return '';
        return badges.filter(b => b !== 'Top Reviewer').map(b => `<span class="badge badge-primary">${b}</span>`).join('');
    }

    function renderVersion(version) {
        return version ? `<span class="testimonial-version">Version: ${version}</span>` : '';
    }

    function renderInteraction(r) {
        return `<div class="testimonial-interact">
            <button class="btn-helpful" data-id="${r.id}"><i class="fas fa-thumbs-up"></i> Helpful (${r.helpful})</button>
            <button class="btn-nothelpful" data-id="${r.id}"><i class="fas fa-thumbs-down"></i> Not Helpful (${r.notHelpful})</button>
        </div>`;
    }

    // --- Review Card ---
    function renderReviewCard(r) {
        const imgUrl = `https://randomuser.me/api/portraits/${r.id % 2 === 0 ? "men" : "women"}/${r.id % 90}.jpg`;
        return `<div class="testimonial-item${r.highlight ? ' testimonial-highlight' : ''}">
            <div class="testimonial-img"><img src="${imgUrl}" alt="${r.name}" onerror="this.onerror=null;this.src='img/user.png';"></div>
            <div class="testimonial-text"><p>${r.review}</p></div>
            <div class="testimonial-title">
                <div class="r-name-badges">
                    <h4>${r.name}</h4>
                    <span>${renderBadges(r.badges)}</span>
                </div>
                <div>
                    <span>${r.role}</span>
                    <span>${renderStars(r.rating)}</span>
                </div>
                <div>${r.age ? `Age: ${r.age}` : ''} ${r.location ? `| ${r.location}` : ''}</div>
            </div>
            <div class="testimonial-meta">
                <div>
                ${renderVersion(r.version)}
                <span class="testimonial-date">${formatDate(r.date)}</span>
                </div>
            </div>
            <div>${renderInteraction(r)}</div>
        </div>`;
    }

    // --- Evaluation Box ---
    function renderEvaluation() {
        if (!evalWrapper) return;

        const totalStart = 1482736; // starting number
        let currentTotal = totalStart;

        const avg = 4.6;
        const percents = [1, 3, 6, 18, 72];
        const recommend = 90;
        const lastUpdated = "September 2025";
        const featuredSnippet = `"Fast payouts and reliable service. Highly recommended!"`;

        let bars = '';
        for (let i = 4; i >= 0; i--) {
            bars += `
                <div class="testimonial-eval-row">
                    <span>${i + 1}★</span>
                    <div class="testimonial-eval-bar">
                        <div class="testimonial-eval-bar-inner" style="width:${percents[i]}%"></div>
                    </div>
                </div>`;
        }

        evalWrapper.innerHTML = `
            <div class="testimonial-eval-main">
                <p class="section-title" style="color: white; font-size: 30px; font-weight: bold;">Ratings & Reviews</p>
                <p class="section-sub">
                    “Based on <span id="reviewTotalText">${currentTotal.toLocaleString()}</span>+ verified reviews, our high rating reflects the trust and satisfaction of our users. Each review highlights the quality and reliability we deliver.”
                </p>
                <div class="testimonial-eval-rating">
                    <span class="testimonial-eval-avg">${avg} / 5</span>
                    <span class="testimonial-eval-stars">${renderStars(avg)}</span>
                    <span class="testimonial-eval-total">
                        <span class="review-counter">
                            <span id="reviewTotalNum">${currentTotal.toLocaleString()}</span>
                        </span> reviews
                    </span>
                </div>
                <div class="testimonial-eval-bars">${bars}</div>
                <div class="testimonial-eval-extra">
                    <span><i class="fas fa-thumbs-up"></i> ${recommend}% recommend</span>
                </div>
                <div class="testimonial-featured">
                    <blockquote>${featuredSnippet}</blockquote>
                </div>
            </div>
        `;

        // Animate the total increasing every 5 seconds with +1 effect
        setInterval(() => {
    // create +1 element under the number
    const numSpan = document.getElementById("reviewTotalNum");
    const plusEl = document.createElement("span");
    plusEl.textContent = "+1";
    plusEl.className = "review-plus";

    numSpan.style.position = "relative";
    numSpan.appendChild(plusEl);

    // after animation ends, update the number and remove the +1
    setTimeout(() => {
        currentTotal += 1;
        document.getElementById("reviewTotalText").textContent = currentTotal.toLocaleString();
        document.getElementById("reviewTotalNum").textContent = currentTotal.toLocaleString();
        plusEl.remove();
    }, 200); // matches riseUp animation duration
}, 60000);
    }
    // --- Determine column count robustly ---
    function getColumnCount() {
        try {
            const cs = window.getComputedStyle(grid).getPropertyValue('grid-template-columns');
            if (cs && cs.trim() && cs !== 'none') {
                const cols = cs.split(/\s+/).filter(s => s.length > 0).length;
                if (cols && cols > 0) return cols;
            }
        } catch (e) {}

        const containerWidth = grid.clientWidth || document.documentElement.clientWidth;
        let minColWidth = 280;
        if (window.matchMedia('(max-width: 480px)').matches) {
            minColWidth = containerWidth;
        } else if (window.matchMedia('(max-width: 768px)').matches) {
            minColWidth = 240;
        } else {
            minColWidth = 280;
        }
        return Math.max(1, Math.floor(containerWidth / minColWidth));
    }

    // --- Highlight last row ---
    function highlightLastRow() {
        grid.querySelectorAll('.testimonial-item').forEach(el => el.classList.remove('last-row'));
        const items = Array.from(grid.querySelectorAll('.testimonial-item'));
        if (!items.length) return;

        let columns = getColumnCount();
        if (columns < 1) columns = 1;
        columns = Math.min(columns, items.length);

        const remainder = items.length % columns;
        const lastRowCount = remainder === 0 ? columns : remainder;
        const lastRowStart = items.length - lastRowCount;

        for (let i = lastRowStart; i < items.length; i++) {
            items[i].classList.add('last-row');
        }
    }

    // --- Load in batches ---
    function loadBatch() {
        if (loading) return;
        loading = true;

        const remaining = reviews.length - loaded;
        if (remaining <= 0) {
            loading = false;
            return;
        }

        const count = Math.min(BATCH_SIZE, remaining, cycleLimit - loaded);
        const html = reviews.slice(loaded, loaded + count).map(renderReviewCard).join('');
        grid.insertAdjacentHTML('beforeend', html);
        loaded += count;

        if (loaded >= cycleLimit) {
            showFadeOut();
        }

        const sentinel = document.getElementById('testimonial-sentinel');
        if (sentinel) grid.appendChild(sentinel);

        loading = false;
    }

    function loadUntilFilled() {
        while (document.body.scrollHeight <= window.innerHeight && loaded < cycleLimit) {
            loadBatch();
        }
    }

    // --- show/hide fade ---
    function showFadeOut() {
        grid.classList.add('fade-last');
        if (fadeWrapper) fadeWrapper.classList.remove('hidden');
        if (observer) observer.disconnect();
        highlightLastRow();
        setTimeout(highlightLastRow, 80);
        setTimeout(highlightLastRow, 250);
        setTimeout(highlightLastRow, 600);
    }

    function resumeLoading() {
        cycleLimit += LIMIT_PER_CYCLE;
        grid.classList.remove('fade-last');
        grid.querySelectorAll('.testimonial-item').forEach(el => el.classList.remove('last-row'));
        if (fadeWrapper) fadeWrapper.classList.add('hidden');
        setupInfiniteScroll();
        loadBatch();
    }

    // --- Infinite Scroll ---
    function setupInfiniteScroll() {
        let sentinel = document.getElementById('testimonial-sentinel');
        if (!sentinel) {
            sentinel = document.createElement('div');
            sentinel.id = 'testimonial-sentinel';
            grid.appendChild(sentinel);
        }

        if (observer) observer.disconnect();
        observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) loadBatch();
        }, { threshold: 0.1 });

        observer.observe(sentinel);
    }

    let resizeTimer;
    window.addEventListener('resize', () => {
        if (!grid.classList.contains('fade-last')) return;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            highlightLastRow();
        }, 140);
    });

    if (continueBtn) {
        continueBtn.addEventListener('click', resumeLoading);
    }

    // --- Load JSON + Init ---
    fetch('reviews.json')
        .then(res => res.json())
        .then(data => {
            if (!Array.isArray(data) || data.length === 0) {
                console.error('No testimonials found in review.json');
                return;
            }

            reviews = shuffleArray(data.slice(0, MAX_REVIEWS));
            renderEvaluation();
            loadUntilFilled();
            setupInfiniteScroll();
        })
        .catch(err => {
            console.error('Failed to load review.json', err);
        });
});
