/* Portfolio interactions: theme toggle, mobile nav, reveal, contact form, GitHub stats. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };
  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  /* ---------- Theme ---------- */
  var themeToggle = $('[data-theme-toggle]');
  var themeMeta = $('meta[name="theme-color"]');
  var THEME_COLORS = { dark: '#101318', light: '#f6f7f9' };

  function applyTheme(theme) {
    doc.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      /* storage may be disabled */
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? themeToggle.dataset.labelLight : themeToggle.dataset.labelDark
      );
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.dark);
    }
  }

  if (themeToggle) {
    var initialTheme = doc.dataset.theme === 'light' ? 'light' : 'dark';
    if (themeMeta) {
      themeMeta.setAttribute('content', THEME_COLORS[initialTheme]);
    }
    themeToggle.addEventListener('click', function () {
      applyTheme(doc.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = $('[data-nav-toggle]');
  var nav = $('#site-nav');

  if (navToggle && nav) {
    var desktopQuery = window.matchMedia('(min-width: 900px)');

    var setNavOpen = function (open) {
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute(
        'aria-label',
        open ? navToggle.dataset.labelClose : navToggle.dataset.labelOpen
      );
    };

    navToggle.addEventListener('click', function () {
      setNavOpen(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (event) {
      var target = event.target;
      if (target instanceof Element && target.closest('a') && !desktopQuery.matches) {
        setNavOpen(false);
      }
    });

    document.addEventListener('click', function (event) {
      if (desktopQuery.matches || !nav.classList.contains('is-open')) return;
      var target = event.target;
      if (target instanceof Node && (nav.contains(target) || navToggle.contains(target))) return;
      setNavOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    var onDesktopChange = function () {
      if (desktopQuery.matches) setNavOpen(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', onDesktopChange);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(onDesktopChange);
    }
  }

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  /* ---------- Reveal on scroll ---------- */
  var revealNodes = $$('[data-reveal]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window && revealNodes.length) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );
    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add('is-visible');
    });
  }

  /* ---------- Contact form (Web3Forms + hCaptcha) ---------- */
  var form = document.getElementById('contact-form');

  if (form) {
    var submitBtn = document.getElementById('cf-submit');
    var submitText = submitBtn ? submitBtn.querySelector('[data-submit-text]') : null;
    var spinner = submitBtn ? submitBtn.querySelector('.spinner') : null;
    var status = document.getElementById('cf-status');
    var fields = {
      name: document.getElementById('cf-name'),
      email: document.getElementById('cf-email'),
      message: document.getElementById('cf-message'),
    };

    var msg = function (key) {
      return form.dataset['msg' + key.charAt(0).toUpperCase() + key.slice(1)] || '';
    };

    var setFieldError = function (key, message) {
      var field = fields[key];
      var errorEl = form.querySelector('[data-error-for="' + key + '"]');
      if (!field || !errorEl) return;
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
        errorEl.hidden = false;
      } else {
        field.removeAttribute('aria-invalid');
        errorEl.textContent = '';
        errorEl.hidden = true;
      }
    };

    var validate = function () {
      var errors = {};
      var name = fields.name ? fields.name.value.trim() : '';
      var email = fields.email ? fields.email.value.trim() : '';
      var message = fields.message ? fields.message.value.trim() : '';

      if (name.length < 2) errors.name = msg('name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = msg('email');
      if (message.length < 10) errors.message = msg('message');

      ['name', 'email', 'message'].forEach(function (key) {
        setFieldError(key, errors[key] || '');
      });
      return errors;
    };

    ['name', 'email', 'message'].forEach(function (key) {
      if (fields[key]) {
        fields[key].addEventListener('input', function () {
          setFieldError(key, '');
        });
      }
    });

    var showStatus = function (type, text) {
      if (!status) return;
      status.textContent = text;
      status.className = 'form-status ' + (type === 'ok' ? 'form-status--ok' : 'form-status--error');
      status.hidden = false;
    };

    var resetCaptcha = function () {
      if (window.hcaptcha && typeof window.hcaptcha.reset === 'function') {
        try {
          window.hcaptcha.reset();
        } catch (error) {
          /* captcha widget may not be ready */
        }
      }
    };

    var setBusy = function (busy) {
      if (submitBtn) submitBtn.disabled = busy;
      if (submitText) {
        submitText.textContent = busy ? form.dataset.sendingLabel : form.dataset.submitLabel;
      }
      if (spinner) spinner.hidden = !busy;
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (status) status.hidden = true;

      var errors = validate();
      var firstError = ['name', 'email', 'message'].find(function (key) {
        return errors[key];
      });
      if (firstError) {
        fields[firstError].focus();
        return;
      }

      var captchaResponse = form.querySelector('[name="h-captcha-response"]');
      if (!captchaResponse || !captchaResponse.value) {
        showStatus('error', msg('captcha'));
        return;
      }

      setBusy(true);
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
        .then(function (response) {
          return response.json().catch(function () {
            return {};
          });
        })
        .then(function (result) {
          if (result && result.success) {
            showStatus('ok', msg('success'));
            form.reset();
            ['name', 'email', 'message'].forEach(function (key) {
              setFieldError(key, '');
            });
            resetCaptcha();
          } else {
            showStatus('error', (result && result.message) || msg('error'));
            resetCaptcha();
          }
        })
        .catch(function () {
          showStatus('error', msg('network'));
          resetCaptcha();
        })
        .finally(function () {
          setBusy(false);
        });
    });
  }

  /* ---------- Project category filter (data comes from _projects/) ---------- */
  var filterRoot = $('[data-project-filter]');
  if (filterRoot) {
    var filterButtons = $$('[data-filter]', filterRoot);
    var projectGrid = $('[data-project-grid]');
    var projectCards = projectGrid ? $$('[data-category]', projectGrid) : [];
    var projectEmpty = $('[data-project-empty]');

    var applyFilter = function (slug) {
      var visible = 0;
      projectCards.forEach(function (card) {
        var show = slug === 'all' || card.dataset.category === slug;
        card.hidden = !show;
        if (show) {
          visible += 1;
          card.classList.add('is-visible');
        }
      });
      filterButtons.forEach(function (btn) {
        var active = btn.dataset.filter === slug;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (projectEmpty) projectEmpty.hidden = slug === 'all' || visible > 0;
      if (projectGrid) projectGrid.hidden = visible === 0;
    };

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.dataset.filter || 'all');
      });
    });
  }

  /* ---------- All public repositories (Projects page, GitHub API + cache) ---------- */
  $$('[data-github-repos]').forEach(function (root) {
    var ghUser = root.dataset.githubUser;
    var lang = root.dataset.lang === 'id' ? 'id' : 'en';
    var list = $('[data-repo-list]', root);
    var statusEl = $('[data-repo-status]', root);
    if (!ghUser || !list) return;

    var curated = {};
    try {
      JSON.parse(root.dataset.curated || '[]').forEach(function (item) {
        if (item && item.name) curated[item.name] = item;
      });
    } catch (error) {
      curated = {};
    }

    var setStatus = function (text) {
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.hidden = !text;
    };

    var renderRepos = function (repos) {
      if (!Array.isArray(repos) || !repos.length) return;
      list.textContent = '';
      var fragment = document.createDocumentFragment();
      var demoLabel = root.dataset.labelDemo || 'Live demo';

      repos.forEach(function (repo) {
        var extra = curated[repo.name] || {};
        var desc = lang === 'id'
          ? extra.desc_id || extra.desc_en || ''
          : extra.desc_en || extra.desc_id || '';
        if (!desc) desc = repo.description || root.dataset.msgNodesc || '';
        var demo = extra.demo || '';

        var li = document.createElement('li');
        li.className = 'repo-card';

        var langEl = document.createElement('p');
        langEl.className = 'repo-card__lang mono';
        langEl.textContent = repo.language || 'Code';
        li.appendChild(langEl);

        var nameEl = document.createElement('h3');
        nameEl.className = 'repo-card__name';
        var link = document.createElement('a');
        link.href = repo.html_url || 'https://github.com/' + ghUser + '/' + repo.name;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = repo.name + ' \u2197';
        nameEl.appendChild(link);
        li.appendChild(nameEl);

        if (desc) {
          var descEl = document.createElement('p');
          descEl.className = 'repo-card__desc';
          descEl.textContent = desc;
          li.appendChild(descEl);
        }

        if (demo) {
          var demoEl = document.createElement('a');
          demoEl.className = 'repo-card__demo mono';
          demoEl.href = demo;
          demoEl.target = '_blank';
          demoEl.rel = 'noopener noreferrer';
          demoEl.textContent = demoLabel + ' \u2197';
          li.appendChild(demoEl);
        }

        fragment.appendChild(li);
      });

      list.appendChild(fragment);
      list.hidden = false;
      setStatus(repos.length + ' ' + (root.dataset.msgCount || ''));
    };

    var cacheKey = 'gh-repos:v1:' + ghUser;
    var CACHE_TTL = 6 * 60 * 60 * 1000;
    var cached = null;
    try {
      var raw = localStorage.getItem(cacheKey);
      if (raw) cached = JSON.parse(raw);
    } catch (error) {
      cached = null;
    }

    if (cached && Array.isArray(cached.repos) && Date.now() - cached.at < CACHE_TTL) {
      renderRepos(cached.repos);
      return;
    }

    setStatus(root.dataset.msgLoading || '');
    var url = 'https://api.github.com/users/' + encodeURIComponent(ghUser) + '/repos?per_page=100&sort=updated&direction=desc';
    fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (response) {
        if (!response.ok) throw new Error('GitHub API ' + response.status);
        return response.json();
      })
      .then(function (repos) {
        renderRepos(repos);
        try {
          localStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), repos: repos }));
        } catch (error) {
          /* storage may be disabled */
        }
      })
      .catch(function () {
        if (cached && Array.isArray(cached.repos)) {
          renderRepos(cached.repos);
        } else {
          setStatus(root.dataset.msgError || '');
        }
      });
  });

  /* ---------- GitHub profile summary + activity (cached, static fallback) ---------- */
  var githubSection = $('[data-github-section]');
  if (githubSection) {
    var ghUser = githubSection.dataset.githubUser;
    var lang = githubSection.dataset.lang === 'id' ? 'id' : 'en';
    var CACHE_KEY = 'gh-summary:' + ghUser;
    var CACHE_TTL = 6 * 60 * 60 * 1000;

    var setStat = function (key, value) {
      var node = githubSection.querySelector('[data-github-stat="' + key + '"]');
      if (node && value !== undefined && value !== null) node.textContent = String(value);
    };

    var renderProfile = function (profile) {
      if (!profile) return;
      if (typeof profile.public_repos === 'number') setStat('repos', profile.public_repos);
      if (typeof profile.followers === 'number') setStat('followers', profile.followers);
      if (profile.created_at) setStat('since', new Date(profile.created_at).getFullYear());
    };

    var activityBox = githubSection.querySelector('[data-github-activity]');
    var activityList = githubSection.querySelector('[data-github-activity-list]');
    var activityEmpty = githubSection.querySelector('[data-github-activity-empty]');

    var renderActivity = function (events) {
      if (!activityBox || !activityList) return;
      activityBox.hidden = false;
      activityList.textContent = '';

      if (!Array.isArray(events) || !events.length) {
        if (activityEmpty) activityEmpty.hidden = false;
        return;
      }
      if (activityEmpty) activityEmpty.hidden = true;

      var dateFmt = new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      var eventLabels = {};
      try {
        eventLabels = JSON.parse(githubSection.dataset.labels || '{}');
      } catch (error) {
        eventLabels = {};
      }

      events.slice(0, 5).forEach(function (ev) {
        var type = ev.type || '';
        var verb = eventLabels[type] || eventLabels.default || '';

        var repoName = ev.repo && ev.repo.name ? ev.repo.name : '';
        var li = document.createElement('li');
        var label = document.createElement('span');
        label.textContent = verb ? verb + ' ' : '';

        var link = document.createElement('a');
        link.href = 'https://github.com/' + repoName;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = repoName.split('/')[1] || repoName;

        var time = document.createElement('time');
        time.dateTime = ev.created_at || '';
        if (ev.created_at) {
          time.textContent = dateFmt.format(new Date(ev.created_at));
        }

        li.appendChild(label);
        li.appendChild(link);
        li.appendChild(time);
        activityList.appendChild(li);
      });
    };

    var fetchJson = function (url) {
      return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (response) {
        if (!response.ok) throw new Error('GitHub API ' + response.status);
        return response.json();
      });
    };

    var cached = null;
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (raw) cached = JSON.parse(raw);
    } catch (error) {
      cached = null;
    }

    if (cached && Date.now() - cached.at < CACHE_TTL) {
      renderProfile(cached.profile);
      renderActivity(cached.events);
    } else {
      var base = 'https://api.github.com/users/' + encodeURIComponent(ghUser);
      Promise.all([
        fetchJson(base),
        fetchJson(base + '/events/public?per_page=5').catch(function () {
          return [];
        }),
      ])
        .then(function (results) {
          var profile = results[0];
          var events = results[1];
          renderProfile(profile);
          renderActivity(events);
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), profile: profile, events: events }));
          } catch (error) {
            /* storage may be disabled */
          }
        })
        .catch(function () {
          if (cached) {
            renderProfile(cached.profile);
            renderActivity(cached.events);
          }
          /* Otherwise the static values already rendered in HTML stay in place. */
        });
    }
  }
})();
