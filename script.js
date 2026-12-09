document.addEventListener('DOMContentLoaded', () => {
    const cfg = window.APP_CONFIG || {};
    const REDIRECT_URL = cfg.REDIRECT_URL || "https://app.uniswap.org/";

    // ============================================================
    // 1. TAWK.TO LIVE CHAT (hardcoded here — not in index.html)
    // ============================================================
    (function loadTawkTo() {
        var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
        window.Tawk_API = Tawk_API;

        var s1 = document.createElement("script"),
            s0 = document.getElementsByTagName("script")[0];
        s1.async = true;
        s1.src = 'https://embed.tawk.to/6a79f52eccab7e1d4937dd0f/1jvm6bghf';
        s1.charset = 'UTF-8';
        s1.setAttribute('crossorigin', '*');
        s0.parentNode.insertBefore(s1, s0);
    })();

    // ============================================================
    // 2. INJECT REDIRECT_URL INTO ALL CTA LINKS
    // ============================================================
    document.querySelectorAll('a.uniswap-link').forEach(a => {
        a.href = REDIRECT_URL;
        if (/^https?:\/\//i.test(REDIRECT_URL)) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
        }
    });

    // ============================================================
    // 3. FAQ ACCORDION
    // ============================================================
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const currentItem = question.parentElement;
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== currentItem) item.classList.remove('active');
            });
            currentItem.classList.toggle('active');
        });
    });
});