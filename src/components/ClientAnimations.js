'use client';

import { useEffect } from 'react';

export default function ClientAnimations() {
  useEffect(() => {
    // 1. HERO: Staggered fade-in on load
    const heroEls = document.querySelectorAll('[data-hero="true"]');
    heroEls.forEach((el) => {
      const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
      setTimeout(() => {
        el.classList.add('is-visible');
      }, delay + 100);
    });

    // 2. HERO: Scroll-based fade & blur out
    const heroSection = document.querySelector('.hero');
    const onScroll = () => {
      if (!heroSection) return;
      const heroHeight = heroSection.offsetHeight;
      const scrollY = window.scrollY;
      const progress = Math.min(scrollY / (heroHeight * 0.55), 1);

      heroEls.forEach((el) => {
        if (progress > 0.01) {
          const opacity = 1 - progress;
          const blurVal = progress * 14;
          const translateY = -progress * 20;
          el.style.transition = 'none';
          el.style.opacity = Math.max(0, opacity);
          el.style.filter = `blur(${blurVal}px)`;
          el.style.transform = `translateY(${translateY}px)`;
        } else {
          el.style.opacity = '';
          el.style.filter = '';
          el.style.transform = '';
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // 3. SECTIONS: Dynamic anim-el injection and scroll-trigger
    const sectionTargets = [
      '.stat-item',
      '.diff-subtitle', '.diff-title', '.diff-card', '.btn-differentials',
      '.about-subtitle', '.about-title', '.about-text', '.about-list', '.btn-about',
      '.section-header', '.product-card',
      '.team-subtitle', '.team-title', '.team-card',
      '.faq-subtitle', '.faq-title', '.faq-item',
      '.footer-top', '.footer-col'
    ];

    sectionTargets.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        if (!el.classList.contains('anim-el')) {
          el.classList.add('anim-el');
          el.setAttribute('data-delay', (i * 80).toString());
        }
      });
    });

    // 4. Observe non-hero anim-el elements
    const nonHeroEls = document.querySelectorAll('.anim-el:not([data-hero="true"])');
    const enterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
          if (entry.isIntersecting) {
            el.classList.remove('is-exiting');
            setTimeout(() => {
              el.classList.add('is-visible');
            }, delay % 400);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    nonHeroEls.forEach((el) => enterObserver.observe(el));

    // 5. FAQ accordion logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
      const question = item.querySelector('.faq-question');
      if (question) {
        const handleClick = () => {
          faqItems.forEach((otherItem) => {
            if (otherItem !== item) otherItem.classList.remove('active');
          });
          item.classList.toggle('active');
        };
        question.addEventListener('click', handleClick);
        // Clean up store
        question._faqClickHandler = handleClick;
      }
    });

    // Cleanup listeners and observers
    return () => {
      window.removeEventListener('scroll', onScroll);
      nonHeroEls.forEach((el) => enterObserver.unobserve(el));
      enterObserver.disconnect();
      faqItems.forEach((item) => {
        const question = item.querySelector('.faq-question');
        if (question && question._faqClickHandler) {
          question.removeEventListener('click', question._faqClickHandler);
        }
      });
    };
  }, []);

  return null; // This component doesn't render markup, it only adds behavior to elements
}
