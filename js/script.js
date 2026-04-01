// // ─── CONFIG ─────────────────────────────────────────────────
//     const API_KEY = 'a5359f91cb9204e11f24b1f630ae2c3e';
//     const BASE    = 'https://api.themoviedb.org/3';
//     const IMG     = 'https://image.tmdb.org/t/p/';
//     const PLACEHOLDER = 'https://via.placeholder.com/300x450/1a0016/f43f5e?text=No+Poster';

//     // ─── STATE ──────────────────────────────────────────────────
//     let currentPage   = 1;
//     let currentQuery  = '';
//     let currentGenre  = '';
//     let totalPages    = 1;
//     let wishlist      = JSON.parse(localStorage.getItem('ff_wishlist') || '[]');
//     let backdropMovies = [];
//     let backdropIndex  = 0;
//     let backdropTimer  = null;
//     let currentModal   = null;
//     let trailerKey     = null;
//     let trailerVisible = false;
//     let fullOverview   = '';
//     let overviewShort  = '';
//     let activeSection  = 'discover';

//     // ─── GENRES MAP ─────────────────────────────────────────────
//     const GENRES = [
//       { id: '', name: '✦ All',        emoji: '' },
//       { id: 28,   name: 'Action',      emoji: '💥' },
//       { id: 35,   name: 'Comedy',      emoji: '😂' },
//       { id: 18,   name: 'Drama',       emoji: '🎭' },
//       { id: 10749,name: 'Romance',     emoji: '💗' },
//       { id: 27,   name: 'Horror',      emoji: '👻' },
//       { id: 878,  name: 'Sci-Fi',      emoji: '🚀' },
//       { id: 16,   name: 'Animation',   emoji: '🌈' },
//       { id: 12,   name: 'Adventure',   emoji: '🗺️'  },
//       { id: 9648, name: 'Mystery',     emoji: '🔍' },
//       { id: 10402,name: 'Music',       emoji: '🎵' },
//       { id: 14,   name: 'Fantasy',     emoji: '🧚' },
//       { id: 53,   name: 'Thriller',    emoji: '😱' },
//       { id: 99,   name: 'Documentary', emoji: '📽️'  },
//     ];

//     const GENRE_MAP = {};
//     GENRES.forEach(g => { if(g.id) GENRE_MAP[g.id] = g.name; });

//     // ─── INIT ────────────────────────────────────────────────────
//     document.addEventListener('DOMContentLoaded', () => {
//       applyTheme(localStorage.getItem('ff_theme') || 'dark');
//       buildGenrePills();
//       fetchHeroBackdrops();
//       fetchPopular();
//       fetchTrending();
//       renderWishlist();

//       document.getElementById('search-input').addEventListener('keydown', e => {
//         if (e.key === 'Enter') handleSearch();
//         updateClearBtn();
//       });

//       document.getElementById('search-input').addEventListener('input', updateClearBtn);

//       document.addEventListener('keydown', e => {
//         if (e.key === 'Escape') closeModal();
//       });

//       window.addEventListener('scroll', () => {
//         const navbar   = document.getElementById('navbar');
//         const backTop  = document.getElementById('back-top');
//         const scrollY  = window.scrollY;

//         navbar.classList.toggle('scrolled', scrollY > 50);
//         backTop.classList.toggle('show', scrollY > 400);
//       });
//     });

//     // ─── THEME ──────────────────────────────────────────────────
//     function toggleTheme() {
//       const html  = document.documentElement;
//       const isDark = html.getAttribute('data-theme') === 'dark';
//       applyTheme(isDark ? 'light' : 'dark');
//     }

//     function applyTheme(theme) {
//       document.documentElement.setAttribute('data-theme', theme);
//       localStorage.setItem('ff_theme', theme);
//       document.getElementById('theme-label').textContent = theme === 'dark' ? 'Dark' : 'Light';
//     }

//     // ─── SECTION ROUTING ────────────────────────────────────────
//     function showSection(section) {
//       activeSection = section;

//       document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

//       if (section === 'wishlist') {
//         document.getElementById('wishlist-section').style.display = 'block';
//         renderWishlist();
//         document.getElementById('wishlist-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
//         document.querySelectorAll('.nav-link')[2]?.classList.add('active');
//       } else if (section === 'trending') {
//         document.getElementById('trending-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
//         document.querySelectorAll('.nav-link')[1]?.classList.add('active');
//       } else {
//         document.getElementById('discover-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
//         document.querySelectorAll('.nav-link')[0]?.classList.add('active');
//       }
//     }

//     // ─── HERO BACKDROPS ─────────────────────────────────────────
//     async function fetchHeroBackdrops() {
//       try {
//         const res  = await fetch(`${BASE}/trending/movie/week?api_key=${API_KEY}&language=en-US&page=1`);
//         const data = await res.json();
//         backdropMovies = data.results.filter(m => m.backdrop_path).slice(0, 8);

//         buildBackdropDots();
//         setBackdrop(0);

//         backdropTimer = setInterval(() => {
//           backdropIndex = (backdropIndex + 1) % backdropMovies.length;
//           setBackdrop(backdropIndex);
//         }, 7000);
//       } catch(e) {
//         console.warn('Hero backdrop failed:', e);
//       }
//     }

//     function setBackdrop(index) {
//       if (!backdropMovies.length) return;
//       const movie = backdropMovies[index];

//       const el = document.getElementById('hero-backdrop');

//       // Fade out → change → fade in
//       el.style.opacity = '0';
//       setTimeout(() => {
//         el.style.backgroundImage = `url(${IMG}original${movie.backdrop_path})`;
//         el.style.opacity = '1';
//       }, 400);

//       updateBackdropDots(index);
//       updateHeroCard(movie);
//     }

//     function buildBackdropDots() {
//       const dots = document.getElementById('backdrop-dots');
//       dots.innerHTML = backdropMovies.map((_, i) =>
//         `<div class="backdrop-dot ${i===0?'active':''}" onclick="selectBackdrop(${i})"></div>`
//       ).join('');
//     }

//     function updateBackdropDots(index) {
//       document.querySelectorAll('.backdrop-dot').forEach((d, i) => {
//         d.classList.toggle('active', i === index);
//       });
//     }

//     function selectBackdrop(i) {
//       clearInterval(backdropTimer);
//       backdropIndex = i;
//       setBackdrop(i);
//       backdropTimer = setInterval(() => {
//         backdropIndex = (backdropIndex + 1) % backdropMovies.length;
//         setBackdrop(backdropIndex);
//       }, 7000);
//     }

//     async function updateHeroCard(movie) {
//       const card = document.getElementById('hero-movie-card');
//       card.style.display = 'flex';

//       document.getElementById('hero-card-poster').src =
//         movie.poster_path ? `${IMG}w185${movie.poster_path}` : PLACEHOLDER;
//       document.getElementById('hero-card-title').textContent = movie.title || movie.name || '';
//       document.getElementById('hero-card-year').textContent =
//         movie.release_date ? movie.release_date.slice(0,4) : '';

//       const genresEl = document.getElementById('hero-card-genres');
//       genresEl.innerHTML = (movie.genre_ids || []).slice(0,2)
//         .map(id => GENRE_MAP[id] ? `<span class="genre-chip">${GENRE_MAP[id]}</span>` : '')
//         .join('');
//     }

//     // ─── GENRE PILLS ────────────────────────────────────────────
//     function buildGenrePills() {
//       const el = document.getElementById('genre-pills');
//       el.innerHTML = GENRES.map(g =>
//         `<button class="genre-pill ${g.id===''?'active':''}"
//           data-genre="${g.id}"
//           onclick="selectGenre(${JSON.stringify(g.id)}, this)">
//           ${g.emoji} ${g.name}
//         </button>`
//       ).join('');
//     }

//     async function selectGenre(genreId, btn) {
//       document.querySelectorAll('.genre-pill').forEach(p => p.classList.remove('active'));
//       btn.classList.add('active');
//       currentGenre = genreId;
//       currentQuery = '';
//       currentPage  = 1;
//       document.getElementById('search-input').value = '';
//       updateClearBtn();

//       if (genreId === '') {
//         await fetchPopular();
//       } else {
//         await fetchByGenre(genreId);
//       }
//     }

//     // ─── SEARCH ─────────────────────────────────────────────────
//     function handleSearch() {
//       const q = document.getElementById('search-input').value.trim();
//       if (!q) return;
//       currentQuery = q;
//       currentPage  = 1;
//       currentGenre = '';

//       document.querySelectorAll('.genre-pill').forEach(p => p.classList.remove('active'));
//       document.querySelector('.genre-pill[data-genre=""]')?.classList.add('active');

//       searchMovies(q, 1, false);
//       document.getElementById('discover-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
//     }

//     function quickSearch(q) {
//       document.getElementById('search-input').value = q;
//       updateClearBtn();
//       handleSearch();
//     }

//     function clearSearch() {
//       document.getElementById('search-input').value = '';
//       updateClearBtn();
//       currentQuery = '';
//       currentPage  = 1;
//       fetchPopular();
//     }

//     function updateClearBtn() {
//       const val = document.getElementById('search-input').value;
//       const btn = document.getElementById('clear-btn');
//       btn.style.display = val ? 'flex' : 'none';
//     }

//     function focusSearch() {
//       document.getElementById('search-input').focus();
//       document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
//     }

//     function resetToDiscover() {
//       currentQuery = '';
//       currentGenre = '';
//       currentPage  = 1;
//       document.getElementById('search-input').value = '';
//       updateClearBtn();
//       document.querySelectorAll('.genre-pill').forEach(p => p.classList.remove('active'));
//       document.querySelector('.genre-pill[data-genre=""]')?.classList.add('active');
//       fetchPopular();
//     }

//     // ─── FETCH FUNCTIONS ─────────────────────────────────────────
//     async function fetchPopular() {
//       setMoviesTitle('Popular <span>Picks</span>', 'Curated just for you ✦');
//       showSkeletons(12);
//       hideError();

//       try {
//         const res  = await fetch(`${BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=${currentPage}`);
//         const data = await res.json();
//         totalPages = data.total_pages;
//         renderMovies(data.results, currentPage === 1);
//         updateLoadMore();
//       } catch(e) {
//         showError();
//       }
//     }

//     async function fetchByGenre(genreId, append = false) {
//       const genreName = GENRES.find(g => g.id == genreId)?.name || 'Genre';
//       setMoviesTitle(`${genreName} <span>Movies</span>`, `Best of ${genreName} ✦`);
//       if (!append) showSkeletons(12);
//       hideError();

//       try {
//         const res  = await fetch(
//           `${BASE}/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=${genreId}&sort_by=popularity.desc&page=${currentPage}`
//         );
//         const data = await res.json();
//         totalPages = data.total_pages;
//         renderMovies(data.results, !append);
//         updateLoadMore();
//       } catch(e) {
//         showError();
//       }
//     }

//     async function searchMovies(query, page = 1, append = false) {
//       setMoviesTitle(`Results for <span>"${query}"</span>`, 'Search results ✦');
//       if (!append) showSkeletons(12);
//       hideError();

//       try {
//         const res  = await fetch(
//           `${BASE}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`
//         );
//         const data = await res.json();
//         totalPages = data.total_pages;

//         if (!data.results || data.results.length === 0) {
//           clearSkeletons();
//           showError();
//           hideLoadMore();
//           return;
//         }

//         document.getElementById('movies-count').textContent =
//           `${data.total_results.toLocaleString()} results`;
//         renderMovies(data.results, !append);
//         updateLoadMore();
//       } catch(e) {
//         clearSkeletons();
//         showError();
//       }
//     }

//     async function fetchTrending() {
//       try {
//         const res  = await fetch(`${BASE}/trending/movie/week?api_key=${API_KEY}&language=en-US`);
//         const data = await res.json();
//         renderTrending(data.results.slice(0, 12));
//       } catch(e) {
//         console.warn('Trending failed:', e);
//       }
//     }

//     // ─── LOAD MORE ───────────────────────────────────────────────
//     async function loadMore() {
//       currentPage++;
//       if (currentQuery) {
//         await searchMovies(currentQuery, currentPage, true);
//       } else if (currentGenre) {
//         await fetchByGenre(currentGenre, true);
//       } else {
//         await fetchPopular();
//       }
//     }

//     function updateLoadMore() {
//       const btn = document.getElementById('load-more-btn');
//       btn.style.display = currentPage < totalPages ? 'block' : 'none';
//     }

//     function hideLoadMore() {
//       document.getElementById('load-more-btn').style.display = 'none';
//     }

//     // ─── RENDER MOVIES ───────────────────────────────────────────
//     function renderMovies(movies, replace = true) {
//       const grid = document.getElementById('movies-grid');
//       if (replace) grid.innerHTML = '';
//       clearSkeletons();

//       movies.forEach((movie, i) => {
//         const card = createMovieCard(movie, i);
//         grid.appendChild(card);
//       });
//     }

//     function createMovieCard(movie, delay = 0) {
//       const inWishlist = wishlist.some(w => w.id === movie.id);
//       const year = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A';
//       const rating = movie.vote_average ? movie.vote_average.toFixed(1) : '—';
//       const genres = (movie.genre_ids || []).slice(0, 1)
//         .map(id => GENRE_MAP[id] || '').filter(Boolean);

//       const card = document.createElement('div');
//       card.className = 'movie-card';
//       card.style.animationDelay = `${delay * 0.05}s`;
//       card.innerHTML = `
//         <div class="movie-poster-wrap">
//           ${movie.poster_path
//             ? `<img class="poster" src="${IMG}w342${movie.poster_path}" alt="${escHtml(movie.title)}" loading="lazy" />`
//             : `<div class="no-poster">🎬</div>`
//           }
//           <div class="poster-overlay">
//             <div class="play-btn-circle">▶</div>
//           </div>
//           <div class="rating-badge">⭐ ${rating}</div>
//           <button class="wishlist-btn ${inWishlist ? 'active' : ''}"
//             onclick="event.stopPropagation(); toggleWishlist(${movie.id}, this)">
//             ${inWishlist ? '♥' : '♡'}
//           </button>
//         </div>
//         <div class="movie-info">
//           <h3 class="movie-title">${escHtml(movie.title)}</h3>
//           <div class="movie-meta">
//             <span class="movie-year">${year}</span>
//             ${genres.map(g => `<span class="genre-chip">${g}</span>`).join('')}
//           </div>
//         </div>
//       `;
//       card.addEventListener('click', () => openModal(movie.id));
//       return card;
//     }

//     // ─── RENDER TRENDING ─────────────────────────────────────────
//     function renderTrending(movies) {
//       const grid = document.getElementById('trending-grid');
//       grid.innerHTML = movies.map((movie, i) => `
//         <div class="trending-item" onclick="openModal(${movie.id})">
//           <span class="trending-rank">${i + 1}</span>
//           ${movie.poster_path
//             ? `<img class="trending-poster" src="${IMG}w185${movie.poster_path}" alt="${escHtml(movie.title)}" loading="lazy" />`
//             : `<div class="trending-poster no-poster" style="height:195px;">🎬</div>`
//           }
//         </div>
//       `).join('');
//     }

//     // ─── SKELETON LOADERS ────────────────────────────────────────
//     function showSkeletons(count) {
//       const grid = document.getElementById('movies-grid');
//       grid.innerHTML = Array.from({length: count}, () => `
//         <div class="skeleton-card">
//           <div class="skeleton-poster"></div>
//           <div style="padding:12px;">
//             <div class="skeleton-text" style="width:80%;"></div>
//             <div class="skeleton-text" style="width:50%; margin-top:8px;"></div>
//           </div>
//         </div>
//       `).join('');
//     }

//     function clearSkeletons() {
//       // Skeletons will be replaced by renderMovies
//     }

//     // ─── ERROR STATE ─────────────────────────────────────────────
//     function showError() {
//       document.getElementById('movies-grid').innerHTML = '';
//       document.getElementById('error-state').classList.add('show');
//     }
//     function hideError() {
//       document.getElementById('error-state').classList.remove('show');
//     }

//     // ─── SECTION TITLES ─────────────────────────────────────────
//     function setMoviesTitle(html, sub = '') {
//       document.getElementById('movies-title').innerHTML = html;
//       document.getElementById('movies-sub').textContent = sub;
//       document.getElementById('movies-count').textContent = '';
//     }

//     // ─── MODAL ───────────────────────────────────────────────────
//     async function openModal(movieId) {
//       const overlay = document.getElementById('modal-overlay');
//       overlay.classList.add('open');
//       document.body.style.overflow = 'hidden';

//       // Reset
//       clearTrailer();
//       document.getElementById('cast-grid').innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;">Loading cast...</p>';
//       document.getElementById('modal-stats').innerHTML = '';
//       document.getElementById('modal-genres').innerHTML = '';
//       document.getElementById('modal-badges').innerHTML = '';

//       try {
//         const [detailRes, creditsRes, videosRes] = await Promise.all([
//           fetch(`${BASE}/movie/${movieId}?api_key=${API_KEY}&language=en-US`),
//           fetch(`${BASE}/movie/${movieId}/credits?api_key=${API_KEY}&language=en-US`),
//           fetch(`${BASE}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`),
//         ]);

//         const movie   = await detailRes.json();
//         const credits = await creditsRes.json();
//         const videos  = await videosRes.json();

//         currentModal = movie;
//         populateModal(movie, credits, videos);
//       } catch(e) {
//         console.error('Modal error:', e);
//         showToast('⚠️', 'Failed to load movie details');
//       }
//     }

//     function populateModal(movie, credits, videos) {
//       // Backdrop
//       const backdropEl = document.getElementById('modal-backdrop-img');
//       if (movie.backdrop_path) {
//         backdropEl.src = `${IMG}w1280${movie.backdrop_path}`;
//         backdropEl.style.display = 'block';
//       } else {
//         backdropEl.src = '';
//         backdropEl.style.display = 'none';
//       }

//       // Poster
//       const posterEl = document.getElementById('modal-poster');
//       if (movie.poster_path) {
//         posterEl.src = `${IMG}w342${movie.poster_path}`;
//         posterEl.style.display = 'block';
//       } else {
//         posterEl.src = PLACEHOLDER;
//       }

//       // Title & Tagline
//       document.getElementById('modal-title').textContent = movie.title || 'Untitled';
//       const tagEl = document.getElementById('modal-tagline');
//       tagEl.textContent = movie.tagline || '';
//       tagEl.style.display = movie.tagline ? 'block' : 'none';

//       // Badges
//       const year     = movie.release_date ? movie.release_date.slice(0, 4) : '—';
//       const rating   = movie.vote_average ? movie.vote_average.toFixed(1) : '—';
//       const runtime  = movie.runtime ? `${Math.floor(movie.runtime/60)}h ${movie.runtime%60}m` : '—';
//       const lang     = movie.original_language || '—';

//       document.getElementById('modal-badges').innerHTML = `
//         <span class="modal-badge badge-rating">⭐ ${rating}</span>
//         <span class="modal-badge badge-year">📅 ${year}</span>
//         <span class="modal-badge badge-runtime">⏱ ${runtime}</span>
//         <span class="modal-badge badge-lang">${lang}</span>
//       `;

//       // Genres
//       document.getElementById('modal-genres').innerHTML =
//         (movie.genres || []).map(g => `<span class="modal-genre-tag">${g.name}</span>`).join('');

//       // Stats
//       const budget  = movie.budget  > 0 ? '$' + formatMoney(movie.budget)  : '—';
//       const revenue = movie.revenue > 0 ? '$' + formatMoney(movie.revenue) : '—';
//       const votes   = movie.vote_count ? movie.vote_count.toLocaleString() : '—';
//       const status  = movie.status || '—';

//       document.getElementById('modal-stats').innerHTML = `
//         <div class="stat-box"><div class="stat-num">${rating}</div><div class="stat-label">Rating</div></div>
//         <div class="stat-box"><div class="stat-num">${votes}</div><div class="stat-label">Votes</div></div>
//         <div class="stat-box"><div class="stat-num">${budget}</div><div class="stat-label">Budget</div></div>
//         <div class="stat-box"><div class="stat-num">${revenue}</div><div class="stat-label">Revenue</div></div>
//       `;

//       // Director
//       const director = (credits.crew || []).find(c => c.job === 'Director');
//       if (director) {
//         document.getElementById('modal-director').style.display = 'flex';
//         document.getElementById('modal-director-name').textContent = director.name;
//       } else {
//         document.getElementById('modal-director').style.display = 'none';
//       }

//       // Overview
//       fullOverview  = movie.overview || 'No overview available.';
//       overviewShort = fullOverview.length > 220 ? fullOverview.slice(0, 220) + '…' : fullOverview;
//       const ovEl    = document.getElementById('modal-overview');
//       const rmBtn   = document.getElementById('read-more-btn');

//       ovEl.textContent = overviewShort;
//       if (fullOverview.length > 220) {
//         rmBtn.style.display = 'inline';
//         rmBtn.textContent   = 'Read more ↓';
//         rmBtn.dataset.expanded = 'false';
//       } else {
//         rmBtn.style.display = 'none';
//       }

//       // Trailer
//       const trailers = (videos.results || []).filter(v => v.site === 'YouTube' && v.type === 'Trailer');
//       trailerKey = trailers.length > 0 ? trailers[0].key : null;
//       const trailerBtn = document.getElementById('trailer-btn');
//       trailerBtn.style.opacity = trailerKey ? '1' : '0.4';
//       trailerBtn.style.pointerEvents = trailerKey ? 'auto' : 'none';

//       // Watch button
//       document.getElementById('watch-btn').dataset.movieId = movie.id;
//       document.getElementById('watch-btn').dataset.imdbId  = movie.imdb_id || '';

//       // Wishlist btn
//       const inWishlist = wishlist.some(w => w.id === movie.id);
//       const wlBtn = document.getElementById('wishlist-modal-btn');
//       wlBtn.textContent = inWishlist ? '♥' : '♡';
//       wlBtn.classList.toggle('active', inWishlist);

//       // Cast
//       renderCast(credits.cast || []);

//       // Scroll modal to top
//       document.getElementById('modal').scrollTop = 0;
//     }

//     function renderCast(cast) {
//       const grid = document.getElementById('cast-grid');
//       const top  = cast.slice(0, 15);

//       if (!top.length) {
//         grid.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;">No cast info available.</p>';
//         return;
//       }

//       grid.innerHTML = top.map(actor => `
//         <div class="cast-card" title="${escHtml(actor.name)}">
//           <img class="cast-photo"
//             src="${actor.profile_path ? IMG + 'w185' + actor.profile_path : 'https://via.placeholder.com/70x70/2d0028/f43f5e?text=?'}"
//             alt="${escHtml(actor.name)}"
//             loading="lazy"
//             onerror="this.src='https://via.placeholder.com/70x70/2d0028/f43f5e?text=?'"
//           />
//           <div class="cast-name">${escHtml(actor.name)}</div>
//           <div class="cast-character">${escHtml(actor.character || '')}</div>
//         </div>
//       `).join('');
//     }

//     function closeModal() {
//       document.getElementById('modal-overlay').classList.remove('open');
//       document.body.style.overflow = '';
//       clearTrailer();
//       currentModal = null;
//     }

//     function handleModalOverlayClick(e) {
//       if (e.target === document.getElementById('modal-overlay')) closeModal();
//     }

//     // ─── TRAILER ─────────────────────────────────────────────────
//     function toggleTrailer() {
//       if (!trailerKey) return;
//       const wrap   = document.getElementById('trailer-wrap');
//       const iframe = document.getElementById('trailer-iframe');
//       const btn    = document.getElementById('trailer-btn');

//       trailerVisible = !trailerVisible;
//       if (trailerVisible) {
//         iframe.src = `https://www.youtube.com/embed/${trailerKey}?autoplay=1`;
//         wrap.classList.add('show');
//         btn.textContent = '✕ Hide Trailer';
//       } else {
//         clearTrailer();
//         btn.textContent = '🎬 Trailer';
//       }
//     }

//     function clearTrailer() {
//       trailerVisible = false;
//       document.getElementById('trailer-iframe').src = '';
//       document.getElementById('trailer-wrap').classList.remove('show');
//       const btn = document.getElementById('trailer-btn');
//       if (btn) btn.textContent = '🎬 Trailer';
//     }

//     // ─── WATCH MOVIE ─────────────────────────────────────────────
//     function watchMovie() {
//       if (!currentModal) return;
//       const imdbId = document.getElementById('watch-btn').dataset.imdbId;
//       const title  = encodeURIComponent(currentModal.title || '');

//       if (imdbId) {
//         // Try to open on multiple platforms
//         const url = `https://www.imdb.com/title/${imdbId}/`;
//         window.open(url, '_blank');
//       } else {
//         // Fallback: search YouTube
//         window.open(`https://www.youtube.com/results?search_query=${title}+full+movie`, '_blank');
//       }
//     }

//     // ─── READ MORE ───────────────────────────────────────────────
//     function toggleReadMore() {
//       const btn  = document.getElementById('read-more-btn');
//       const ovEl = document.getElementById('modal-overview');
//       const exp  = btn.dataset.expanded === 'true';

//       if (exp) {
//         ovEl.textContent    = overviewShort;
//         btn.textContent     = 'Read more ↓';
//         btn.dataset.expanded = 'false';
//       } else {
//         ovEl.textContent    = fullOverview;
//         btn.textContent     = 'Read less ↑';
//         btn.dataset.expanded = 'true';
//       }
//     }

//     // ─── WISHLIST ────────────────────────────────────────────────
//     function toggleWishlist(movieId, btnEl) {
//       const idx = wishlist.findIndex(w => w.id === movieId);
//       if (idx > -1) {
//         wishlist.splice(idx, 1);
//         btnEl.textContent = '♡';
//         btnEl.classList.remove('active');
//         showToast('💔', 'Removed from wishlist');
//       } else {
//         // Find movie data from grid
//         const card = btnEl.closest('.movie-card');
//         const title = card?.querySelector('.movie-title')?.textContent || '';
//         const poster = card?.querySelector('.poster')?.src || '';
//         const year  = card?.querySelector('.movie-year')?.textContent || '';
//         wishlist.push({ id: movieId, title, poster, year });
//         btnEl.textContent = '♥';
//         btnEl.classList.add('active');
//         showToast('🌸', 'Added to wishlist!');
//       }
//       localStorage.setItem('ff_wishlist', JSON.stringify(wishlist));
//       renderWishlist();
//     }

//     function toggleWishlistModal() {
//       if (!currentModal) return;
//       const movie = currentModal;
//       const idx   = wishlist.findIndex(w => w.id === movie.id);
//       const btn   = document.getElementById('wishlist-modal-btn');

//       if (idx > -1) {
//         wishlist.splice(idx, 1);
//         btn.textContent = '♡';
//         btn.classList.remove('active');
//         showToast('💔', 'Removed from wishlist');
//       } else {
//         wishlist.push({
//           id: movie.id,
//           title: movie.title,
//           poster: movie.poster_path ? `${IMG}w342${movie.poster_path}` : PLACEHOLDER,
//           year: movie.release_date ? movie.release_date.slice(0,4) : '',
//           rating: movie.vote_average,
//           genre_ids: (movie.genres || []).map(g => g.id),
//         });
//         btn.textContent = '♥';
//         btn.classList.add('active');
//         showToast('🌸', 'Added to wishlist!');
//       }

//       localStorage.setItem('ff_wishlist', JSON.stringify(wishlist));
//       // Sync grid cards
//       syncWishlistButtons(movie.id, idx === -1);
//       renderWishlist();
//     }

//     function syncWishlistButtons(movieId, added) {
//       document.querySelectorAll('.wishlist-btn').forEach(btn => {
//         if (btn.closest('.movie-card')?.onclick?.toString().includes(movieId)) {
//           btn.textContent = added ? '♥' : '♡';
//           btn.classList.toggle('active', added);
//         }
//       });
//     }

//     function renderWishlist() {
//       const grid    = document.getElementById('wishlist-grid');
//       const empty   = document.getElementById('wishlist-empty');
//       const section = document.getElementById('wishlist-section');
//       const count   = document.getElementById('wishlist-count');

//       count.textContent = wishlist.length ? `${wishlist.length} saved` : '';

//       if (!wishlist.length) {
//         grid.innerHTML = '';
//         empty.style.display = 'block';
//         return;
//       }

//       empty.style.display = 'none';
//       grid.innerHTML = wishlist.map((movie, i) => `
//         <div class="movie-card" style="animation-delay:${i*0.05}s;" onclick="openModal(${movie.id})">
//           <div class="movie-poster-wrap">
//             <img class="poster" src="${movie.poster || PLACEHOLDER}" alt="${escHtml(movie.title)}" loading="lazy" />
//             <div class="poster-overlay"><div class="play-btn-circle">▶</div></div>
//             ${movie.rating ? `<div class="rating-badge">⭐ ${Number(movie.rating).toFixed(1)}</div>` : ''}
//             <button class="wishlist-btn active"
//               onclick="event.stopPropagation(); removeFromWishlist(${movie.id}, this)">♥</button>
//           </div>
//           <div class="movie-info">
//             <h3 class="movie-title">${escHtml(movie.title)}</h3>
//             <div class="movie-meta">
//               <span class="movie-year">${movie.year || ''}</span>
//             </div>
//           </div>
//         </div>
//       `).join('');
//     }

//     function removeFromWishlist(movieId, btn) {
//       const idx = wishlist.findIndex(w => w.id === movieId);
//       if (idx > -1) {
//         wishlist.splice(idx, 1);
//         localStorage.setItem('ff_wishlist', JSON.stringify(wishlist));
//         renderWishlist();
//         showToast('💔', 'Removed from wishlist');
//       }
//     }

//     // ─── TOAST ───────────────────────────────────────────────────
//     let toastTimer;
//     function showToast(icon, msg) {
//       const toast = document.getElementById('toast');
//       document.getElementById('toast-icon').textContent = icon;
//       document.getElementById('toast-msg').textContent  = msg;
//       toast.classList.add('show');
//       clearTimeout(toastTimer);
//       toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
//     }

//     // ─── UTILS ───────────────────────────────────────────────────
//     function escHtml(str) {
//       if (!str) return '';
//       return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
//     }

//     function formatMoney(n) {
//       if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
//       if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
//       if (n >= 1e3) return (n / 1e3).toFixed(0) + 'K';
//       return n.toString();
//     }

//     function scrollToTop() {
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
