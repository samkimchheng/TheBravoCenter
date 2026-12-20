document.addEventListener("DOMContentLoaded", function () {
    const navbarHTML = `
    <nav id="main-navbar" class="fixed top-0 inset-x-0 z-50 bg-white/85 backdrop-blur-xl border-b border-slate-200/70 transition-all duration-300">
        <!-- Subtle Top Brand Accent Line -->
        <div class="h-[2.5px] w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500"></div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-[74px] gap-4">

                <!-- Brand Logo -->
                <a href="index.html" class="flex items-center gap-3 group shrink-0 focus:outline-none">
                    <div class="relative p-0.5 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 shadow-sm group-hover:shadow-md transition-shadow">
                        <img src="assets/images/a.jpg" alt="Logo មជ្ឈមណ្ឌលមិត្តពូកែ"
                            class="h-10 w-10 object-cover rounded-[10px] bg-white block">
                    </div>
                    <div class="flex flex-col">
                        <span class="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors leading-tight tracking-tight whitespace-nowrap">
                            <span class="text-km">មជ្ឈមណ្ឌលមិត្តពូកែ</span>
                            <span class="text-en notranslate">TheBravoCenter</span>
                        </span>
                        <span class="text-[10px] font-bold text-slate-400 tracking-[0.14em] uppercase leading-tight hidden sm:block">
                            THE BRAVO CENTER • EST. 2014
                        </span>
                    </div>
                </a>

                <!-- Desktop Navigation (Clean 6-Item Single-Row Layout) -->
                <div class="hidden lg:flex items-center gap-1">
                    <a href="index.html"
                        class="nav-link desktop-link whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50/70 transition-all duration-200">
                        ទំព័រដើម
                    </a>

                    <!-- About & Center Dropdown -->
                    <div class="relative group">
                        <a href="about.html" data-group="about"
                            class="nav-link desktop-link whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50/70 transition-all duration-200 inline-flex items-center gap-1">
                            <span>អំពីមជ្ឈមណ្ឌល</span>
                            <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </a>
                        <div class="absolute left-0 pt-2.5 w-64 opacity-0 invisible translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                            <div class="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-xl shadow-slate-900/10 p-2 space-y-1">
                                <a href="about.html" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-base shrink-0">🏛️</span>
                                    <div>
                                        <div class="font-bold leading-tight">អំពីយើង</div>
                                        <div class="text-[11px] text-slate-400">ប្រវត្តិ ថ្នាក់ដឹកនាំ និងចក្ខុវិស័យ</div>
                                    </div>
                                </a>
                                <a href="features.html" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-base shrink-0">🎓</span>
                                    <div>
                                        <div class="font-bold leading-tight">សកម្មភាព និងវិញ្ញាបនបត្រ</div>
                                        <div class="text-[11px] text-slate-400">បន្ទប់សិក្សា និងគំរូវិញ្ញាបនបត្រ</div>
                                    </div>
                                </a>
                                <a href="testimonials.html" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-base shrink-0">⭐</span>
                                    <div>
                                        <div class="font-bold leading-tight">ចំណាប់អារម្មណ៍សិស្ស</div>
                                        <div class="text-[11px] text-slate-400">បទសម្ភាសន៍សិស្សបញ្ចប់ការសិក្សា</div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    <a href="courses.html"
                        class="nav-link desktop-link whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50/70 transition-all duration-200">
                        វគ្គសិក្សា
                    </a>

                    <!-- Learning Dropdown -->
                    <div class="relative group">
                        <a href="quiz.html" data-group="quiz"
                            class="nav-link desktop-link whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50/70 transition-all duration-200 inline-flex items-center gap-1">
                            <span>ពង្រឹងចំណេះដឹង</span>
                            <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </a>
                        <div class="absolute left-0 pt-2.5 w-64 opacity-0 invisible translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                            <div class="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-xl shadow-slate-900/10 p-2 space-y-1">
                                <a href="quiz.html?tab=quizzes" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-base shrink-0">📝</span>
                                    <div>
                                        <div class="font-bold leading-tight">តេស្តសមត្ថភាព</div>
                                        <div class="text-[11px] text-slate-400">សំណួរពហុជ្រើសរើស ៥០ សំណួរ</div>
                                    </div>
                                </a>
                                <a href="quiz.html?tab=lessons" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-base shrink-0">📘</span>
                                    <div>
                                        <div class="font-bold leading-tight">មេរៀនសំខាន់ៗ</div>
                                        <div class="text-[11px] text-slate-400">ឯកសារសង្ខេប និងគន្លឹះប្រើប្រាស់</div>
                                    </div>
                                </a>
                                <a href="quiz.html?tab=shortcuts" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center text-base shrink-0">⌨️</span>
                                    <div>
                                        <div class="font-bold leading-tight">មេរៀន Shortcut Key</div>
                                        <div class="text-[11px] text-slate-400">គ្រាប់ចុចកាត់សម្រាប់ការងារលឿន</div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- Games Dropdown -->
                    <div class="relative group">
                        <a href="games.html" data-group="games"
                            class="nav-link desktop-link whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50/70 transition-all duration-200 inline-flex items-center gap-1">
                            <span>ហ្គេម</span>
                            <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </a>
                        <div class="absolute left-0 pt-2.5 w-64 opacity-0 invisible translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                            <div class="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-xl shadow-slate-900/10 p-2 space-y-1">
                                <a href="memory-game.html" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center text-base shrink-0">🧠</span>
                                    <span class="font-bold">ល្បងប្រាជ្ញាស្វែងរកគូ</span>
                                </a>
                                <a href="spin-wheel.html" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-base shrink-0">🎡</span>
                                    <span class="font-bold">កម្មវិធីបង្វិលកងចាប់ឈ្មោះ</span>
                                </a>
                                <a href="robot-game.html" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors">
                                    <span class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-base shrink-0">🤖</span>
                                    <span class="font-bold">រ៉ូបូតសង្គ្រោះថាមពល</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <a href="contact.html"
                        class="nav-link desktop-link whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50/70 transition-all duration-200">
                        ទំនាក់ទំនង
                    </a>
                </div>

                <!-- Right CTA & Mobile Toggle -->
                <div class="flex items-center gap-2.5 shrink-0">
                    <a href="online-register.html"
                        class="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap group">
                        <span>ចុះឈ្មោះអនឡាញ</span>
                        <svg class="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                        </svg>
                    </a>

                    <button id="mobile-menu-btn" aria-label="បើកម៉ឺនុយ" aria-expanded="false"
                        class="lg:hidden p-2.5 rounded-xl text-slate-600 hover:text-blue-700 hover:bg-slate-100 focus:outline-none transition-colors border border-slate-200/80">
                        <svg id="menu-icon-open" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        <svg id="menu-icon-close" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu Drawer -->
        <div id="mobile-menu" class="hidden lg:hidden bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 shadow-2xl border-t border-slate-200/80 absolute w-full max-h-[82vh] overflow-y-auto">
            <div class="bg-slate-50 p-2 rounded-2xl border border-slate-200/70 space-y-1">
                <a href="index.html" class="nav-link mobile-link block px-4 py-2.5 text-sm text-slate-700 font-semibold hover:text-blue-700 hover:bg-white rounded-xl transition-all">🏠 ទំព័រដើម</a>
                <a href="courses.html" class="nav-link mobile-link block px-4 py-2.5 text-sm text-slate-700 font-semibold hover:text-blue-700 hover:bg-white rounded-xl transition-all">📚 វគ្គសិក្សា</a>

                <div class="pt-2 pb-1">
                    <span class="block px-4 py-1 text-slate-400 font-bold text-[11px] uppercase tracking-wider">អំពីមជ្ឈមណ្ឌល</span>
                    <a href="about.html" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">🏛️ អំពីយើង</a>
                    <a href="features.html" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">🎓 សកម្មភាព និងវិញ្ញាបនបត្រ</a>
                    <a href="testimonials.html" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">⭐ ចំណាប់អារម្មណ៍សិស្ស</a>
                </div>

                <div class="pt-2 pb-1">
                    <span class="block px-4 py-1 text-slate-400 font-bold text-[11px] uppercase tracking-wider">ពង្រឹងចំណេះដឹង</span>
                    <a href="quiz.html?tab=quizzes" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">📝 តេស្តសមត្ថភាព</a>
                    <a href="quiz.html?tab=lessons" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">📘 មេរៀនសំខាន់ៗ</a>
                    <a href="quiz.html?tab=shortcuts" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">⌨️ មេរៀន Shortcut Key</a>
                </div>

                <div class="pt-2 pb-1">
                    <span class="block px-4 py-1 text-slate-400 font-bold text-[11px] uppercase tracking-wider">ហ្គេមកម្សាន្ត</span>
                    <a href="memory-game.html" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">🧠 ល្បងប្រាជ្ញាស្វែងរកគូ</a>
                    <a href="spin-wheel.html" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">🎡 កម្មវិធីបង្វិលកងចាប់ឈ្មោះ</a>
                    <a href="robot-game.html" class="nav-link mobile-link block px-6 py-2 text-sm text-slate-600 font-medium hover:text-blue-700 hover:bg-white rounded-xl transition-all">🤖 រ៉ូបូតសង្គ្រោះថាមពល</a>
                </div>

                <a href="contact.html" class="nav-link mobile-link block px-4 py-2.5 text-sm text-slate-700 font-semibold hover:text-blue-700 hover:bg-white rounded-xl transition-all">📞 ទំនាក់ទំនង</a>
            </div>
            <a href="online-register.html" class="block w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-5 py-3.5 rounded-xl font-bold text-sm text-center shadow-lg shadow-emerald-500/25">
                ចុះឈ្មោះអនឡាញឥឡូវនេះ →
            </a>
        </div>
    </nav>
    `;

    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer) {
        navbarContainer.innerHTML = navbarHTML;
    }

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.toggle('hidden');
            mobileBtn.setAttribute('aria-expanded', String(!isHidden));
            if (iconOpen && iconClose) {
                iconOpen.classList.toggle('hidden', !isHidden);
                iconClose.classList.toggle('hidden', isHidden);
            }
        });
    }

    // Scroll elevation effect
    const mainNavbar = document.getElementById('main-navbar');
    if (mainNavbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 12) {
                mainNavbar.classList.add('shadow-lg', 'shadow-slate-900/5', 'bg-white/95');
                mainNavbar.classList.remove('bg-white/85');
            } else {
                mainNavbar.classList.remove('shadow-lg', 'shadow-slate-900/5', 'bg-white/95');
                mainNavbar.classList.add('bg-white/85');
            }
        }, { passive: true });
    }

    // Active Link Highlight
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const aboutPages = ['about.html', 'features.html', 'testimonials.html'];
    const gamePages = ['games.html', 'memory-game.html', 'spin-wheel.html', 'robot-game.html'];
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const group = link.getAttribute('data-group');
        const isDirectMatch = href === currentPath;
        const isGroupMatch =
            (group === 'about' && aboutPages.includes(currentPath)) ||
            (group === 'games' && gamePages.includes(currentPath)) ||
            (group === 'quiz' && currentPath === 'quiz.html');

        if (isDirectMatch || isGroupMatch) {
            link.classList.remove('text-slate-600', 'text-slate-700', 'font-semibold', 'font-medium');
            link.classList.add('text-blue-700', 'font-bold', 'bg-blue-50', 'ring-1', 'ring-blue-100');
        }
    });
});
