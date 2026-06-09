/* ==========================================================================
   SPA ROUTER — js/router.js
   Hash-based routing with transition anim triggers
   ========================================================================== */

const ROUTES = {
  '':         'home',
  'home':     'home',
  'summary':  'summary',
  'projects': 'projects'
};

class Router {
  constructor() {
    this.currentRoute = '';
    this.onRouteChange = null;
    this._init();
  }

  _init() {
    window.addEventListener('hashchange', () => this._handleRoute());
    window.addEventListener('load', () => this._handleRoute());
  }

  _handleRoute() {
    const hash = window.location.hash.replace('#', '').replace('/', '');
    const route = ROUTES[hash] || 'home';

    if (route === this.currentRoute) return;

    const app = document.getElementById('app');

    // Page fade-out transition trigger
    app.classList.add('page-exit');

    setTimeout(() => {
      this.currentRoute = route;
      this._updateNavLinks(route);

      if (this.onRouteChange) {
        this.onRouteChange(route);
      }

      // Snap scroll to top immediately
      window.scrollTo({ top: 0, behavior: 'instant' });

      // Page enter transition trigger
      requestAnimationFrame(() => {
        app.classList.remove('page-exit');
      });
    }, 280); // Corresponds to CSS transitions duration
  }

  _updateNavLinks(route) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href').replace('#', '').replace('/', '') || 'home';
      link.classList.toggle('active', href === route);
    });
  }

  navigate(route) {
    window.location.hash = route;
  }
}
