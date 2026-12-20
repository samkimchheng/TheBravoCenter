document.addEventListener("DOMContentLoaded", function () {
    const footerHTML = `
    <footer class="bg-slate-950 text-slate-300 border-t border-slate-800/80 mt-auto">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
                <!-- Brand & Bio -->
                <div class="lg:col-span-4 space-y-5">
                    <a href="index.html" class="inline-flex items-center gap-3 group">
                        <img src="assets/images/a.jpg" alt="Logo មជ្ឈមណ្ឌលមិត្តពូកែ" class="h-12 w-12 object-cover rounded-xl ring-2 ring-slate-800">
                        <div>
                            <div class="text-xl font-extrabold text-white tracking-tight">
                                <span class="text-km">មជ្ឈមណ្ឌលមិត្តពូកែ</span>
                                <span class="text-en notranslate">TheBravoCenter</span>
                            </div>
                            <div class="text-xs font-semibold text-blue-400 uppercase tracking-wider">Est. 2014 • Pursat, Cambodia</div>
                        </div>
                    </a>
                    <p class="text-sm text-slate-400 leading-relaxed max-w-sm">
                        ស្ថាប័នបណ្តុះបណ្តាលជំនាញកុំព្យូទ័រ និងបច្ចេកវិទ្យាប្រកបដោយគុណភាព និងស្តង់ដារ ដោយផ្តោតលើការអនុវត្តជាក់ស្តែងសម្រាប់ទីផ្សារការងារ។
                    </p>
                    <div class="flex items-center gap-2.5 pt-1">
                        <a href="https://www.facebook.com/bv.2pc" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                            class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        </a>
                        <a href="https://t.me/+P5qGl5bLKrVlYjg1" target="_blank" rel="noopener noreferrer" aria-label="Telegram"
                            class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-200">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .24z"/></svg>
                        </a>
                        <a href="http://tiktok.com/@bravocenter27" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
                            class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-900 hover:border-white transition-all duration-200">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                        </a>
                        <a href="https://www.instagram.com/thebravocenter" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                            class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all duration-200">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                        </a>
                        <a href="https://www.youtube.com/channel/UC_0tEm_EXBckheNDlvNaOYw" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                            class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-200">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        </a>
                    </div>
                </div>

                <!-- Quick Links -->
                <div class="lg:col-span-2 space-y-4">
                    <h4 class="text-white font-bold text-sm uppercase tracking-wider">តំណភ្ជាប់រហ័ស</h4>
                    <ul class="space-y-2.5 text-sm">
                        <li><a href="index.html" class="text-slate-400 hover:text-white transition-colors">ទំព័រដើម</a></li>
                        <li><a href="about.html" class="text-slate-400 hover:text-white transition-colors">អំពីយើង</a></li>
                        <li><a href="features.html" class="text-slate-400 hover:text-white transition-colors">សកម្មភាពសិក្សា</a></li>
                        <li><a href="testimonials.html" class="text-slate-400 hover:text-white transition-colors">ចំណាប់អារម្មណ៍សិស្ស</a></li>
                        <li><a href="contact.html" class="text-slate-400 hover:text-white transition-colors">ទំនាក់ទំនង</a></li>
                    </ul>
                </div>

                <!-- Learning & Courses -->
                <div class="lg:col-span-3 space-y-4">
                    <h4 class="text-white font-bold text-sm uppercase tracking-wider">ការសិក្សា និងធនធាន</h4>
                    <ul class="space-y-2.5 text-sm">
                        <li><a href="courses.html" class="text-slate-400 hover:text-white transition-colors">វគ្គសិក្សាទាំងអស់</a></li>
                        <li><a href="online-register.html" class="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">ចុះឈ្មោះសិក្សាអនឡាញ</a></li>
                        <li><a href="quiz.html?tab=quizzes" class="text-slate-400 hover:text-white transition-colors">តេស្តសមត្ថភាពកុំព្យូទ័រ</a></li>
                        <li><a href="quiz.html?tab=shortcuts" class="text-slate-400 hover:text-white transition-colors">មេរៀន Shortcut Key</a></li>
                        <li><a href="games.html" class="text-slate-400 hover:text-white transition-colors">ហ្គេមពង្រឹងប្រាជ្ញា (IQ Games)</a></li>
                    </ul>
                </div>

                <!-- Contact Info -->
                <div class="lg:col-span-3 space-y-4">
                    <h4 class="text-white font-bold text-sm uppercase tracking-wider">ព័ត៌មានទំនាក់ទំនង</h4>
                    <ul class="space-y-3 text-sm text-slate-400">
                        <li class="flex items-start gap-2.5">
                            <span class="text-blue-400 mt-0.5">📍</span>
                            <a href="https://maps.app.goo.gl/rWF3Ds1Z3kgBdYMe7" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors leading-relaxed">
                                ភូមិអូរអញ្ចាញ ឃុំបឹងកន្ទួត ស្រុកក្រគរ ខេត្តពោធិ៍សាត់
                            </a>
                        </li>
                        <li class="flex items-center gap-2.5">
                            <span class="text-blue-400">📞</span>
                            <span>093 58 60 24 / 092 56 40 54</span>
                        </li>
                        <li class="flex items-center gap-2.5">
                            <span class="text-blue-400">✉️</span>
                            <a href="mailto:camboview41@gmail.com" class="hover:text-white transition-colors">camboview41@gmail.com</a>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Bottom Bar -->
            <div class="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
                <div class="text-center md:text-left space-y-1">
                    <p>&copy; <span id="year"></span> <span class="text-km text-white font-semibold">មជ្ឈមណ្ឌលមិត្តពូកែ</span><span class="text-en notranslate text-white font-semibold">TheBravoCenter</span>. រក្សាសិទ្ធិគ្រប់យ៉ាង។</p>
                    <p class="text-xs text-slate-500">បង្កើតគេហទំព័រដោយ លោកគ្រូ <strong class="text-slate-300 notranslate">សំ គឹមឆេង</strong></p>
                </div>
                <div class="flex items-center gap-3">
                    <span class="text-xs font-medium text-slate-400">ចំនួនអ្នកចូលទស្សនា៖</span>
                    <img src="https://hits.sh/thebravocenter.com.svg?style=for-the-badge&label=%20&color=2563eb" alt="Visitor Counter" class="h-6 rounded shadow-sm">
                </div>
            </div>
        </div>
    </footer>
    `;

    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = footerHTML;
        const yearEl = document.getElementById('year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }
});
