async function showLogo() {
  const root = document.documentElement;
  if (!root.classList.contains('loading') || !window.gsap) return;

  const image = document.querySelector('main img');
  const response = await fetch(image.src);
  if (!response.ok) return;
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement;
  if (svg.localName !== 'svg' || !root.classList.contains('loading')) return;
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', image.alt);
  image.replaceWith(svg);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.set('#mascot', { transformOrigin: '50% 100%' });
    gsap.set('#hand', { transformOrigin: '0% 85%' });
    gsap.set('#eyes, #stars use', { transformOrigin: '50% 50%' });

    function blink() {
      return gsap.timeline()
        .to('#eyes', { scaleY: 0.1, duration: 0.09, ease: 'power2.in' })
        .to('#lids', { opacity: 1, duration: 0.03 }, 0.06)
        .to('#eyes', { scaleY: 1, duration: 0.16, ease: 'power2.out' }, 0.14)
        .to('#lids', { opacity: 0, duration: 0.03 }, 0.14);
    }

    function wave() {
      return gsap.to('#hand', { rotation: -18, duration: 0.16, ease: 'sine.inOut', repeat: 3, yoyo: true });
    }

    const idle = gsap.timeline({ repeat: -1 }).add(blink(), 4).add(wave(), 10);

    const intro = gsap.timeline({ delay: 0.2 });
    intro.from('#mascot', { opacity: 0, duration: 0.22 }, 0)
      .from('#mascot', { x: -180, rotation: -12, duration: 0.66, ease: 'power1.out' }, 0)
      .fromTo('#mascot', { y: 145 }, { y: -45, duration: 0.39, ease: 'power1.out' }, 0)
      .to('#mascot', { y: 0, duration: 0.27, ease: 'power1.in' }, 0.39)
      .to('#mascot', { scaleY: 0.89, scaleX: 1.06, duration: 0.09 })
      .to('#mascot', { scaleY: 1, scaleX: 1, duration: 0.32, ease: 'back.out(2)' })
      .from('#stars use', { scale: 0, rotation: -35, stagger: 0.09, duration: 0.38, ease: 'back.out(2)' }, 0.76)
      .from('#babaloo', { opacity: 0, y: 32, duration: 0.52, ease: 'power3.out' }, 0.91)
      .from('#games', { opacity: 0, y: 18, duration: 0.44 }, 1.21)
      .add(blink())
      .add(wave())
      .add(idle);
  });
}

showLogo().catch(console.error).finally(() => document.documentElement.classList.remove('loading'));
