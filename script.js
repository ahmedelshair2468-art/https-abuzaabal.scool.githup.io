const totalPages = 120;
let currentPage = 1;

// أسماء صفحات الموقع
const pageTitles = [
    "الرئيسية",
    "حدائق المدرسة وأشجار الظل",
    "المعامل والفصول",
    "الأنشطة الطلابية",
    "المساحات الخضراء",
    "أهمية الأشجار في المدرسة",
    "أماكن الجلوس والاستراحة",
    "العناية بحديقة المدرسة",
    "النظافة والمحافظة على البيئة",
    "مبادرات الطلاب",
    "أخبار المدرسة",
    "إرشادات طلاب البكالوريا"
];

// جميع صور الموقع وأسماؤها
const schoolImages = [
    {
        src: "images/school-garden.png",
        title: "فناء المدرسة",
        alt: "فناء المدرسة والأشجار"
    },
    {
        src: "images/classroom.jpg",
        title: "الفصول الدراسية",
        alt: "طلاب الثانوية العامة داخل الفصل"
    },
    {
        src: "images/laboratory.jpg",
        title: "معمل العلوم",
        alt: "طلاب الثانوية العامة داخل معمل العلوم"
    },
    {
        src: "images/computer-lab.jpg",
        title: "معمل الكمبيوتر",
        alt: "طلاب الثانوية العامة داخل معمل الكمبيوتر"
    },
    {
        src: "images/activities.jpg",
        title: "الأنشطة الرياضية",
        alt: "الأنشطة الرياضية لطلاب المدرسة"
    },
    {
        src: "images/library.jpg",
        title: "مكتبة المدرسة",
        alt: "طلاب المدرسة داخل المكتبة"
    },
    {
        src: "images/school-radio.jpg",
        title: "الإذاعة المدرسية",
        alt: "طلاب الإذاعة المدرسية"
    },
    {
        src: "images/school-trips.jpg",
        title: "الرحلات المدرسية",
        alt: "طلاب المدرسة في رحلة مدرسية"
    }
];

// الحصول على اسم الصفحة
function getPageTitle(page) {
    return pageTitles[page - 1] || `صفحة المدرسة رقم ${page}`;
}

// توحيد الحروف والأرقام للبحث
function normalizeText(text) {
    return String(text)
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
        .trim();
}

// إنشاء دليل الصفحات
function initDirectory() {
    const container = document.getElementById("links-container");

    if (!container) return;

    container.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");

        button.className = "page-link";
        button.type = "button";
        button.textContent = `${i} - ${getPageTitle(i)}`;

        button.addEventListener("click", () => {
            loadPage(i);
            toggleDirectory(false);
        });

        container.appendChild(button);
    }

    const searchInput = document.getElementById("page-search");

    if (searchInput) {
        searchInput.addEventListener("input", searchPages);
    }

    searchPages();
}

// البحث داخل دليل الصفحات
function searchPages() {
    const input = document.getElementById("page-search");
    const container = document.getElementById("links-container");
    const count = document.getElementById("search-count");
    const noResults = document.getElementById("no-results");

    if (!input || !container) return;

    const query = normalizeText(input.value);
    const buttons = container.querySelectorAll("button");

    let visibleCount = 0;

    buttons.forEach(button => {
        const text = normalizeText(button.textContent);
        const match = text.includes(query);

        button.style.display = match ? "" : "none";

        if (match) visibleCount++;
    });

    if (count) {
        count.textContent = query
            ? `عدد النتائج: ${visibleCount}`
            : "جميع الصفحات";
    }

    if (noResults) {
        noResults.classList.toggle("hidden", visibleCount !== 0);
    }
}

// مسح البحث
function clearSearch() {
    const input = document.getElementById("page-search");

    if (!input) return;

    input.value = "";
    searchPages();
}

// فتح وإغلاق دليل الصفحات
function toggleDirectory(forceState) {
    const directory = document.getElementById("pages-directory");

    if (!directory) return;

    if (typeof forceState === "boolean") {
        directory.classList.toggle("hidden", !forceState);
    } else {
        directory.classList.toggle("hidden");
    }
}

// عرض مجموعة صور
function galleryMarkup(images) {
    return `
        <div class="gallery-grid">
            ${images.map(image => `
                <div class="gallery-card">
                    <img
                        src="${image.src}"
                        alt="${image.alt}"
                        loading="lazy"
                    >
                    <h3>${image.title}</h3>
                </div>
            `).join("")}
        </div>
    `;
}

// الصفحة الرئيسية
function homeMarkup() {
    return `
        <section class="intro-card">
            <h2>🎓 أهلاً بكم في موقع طلاب البكالوريا</h2>
            <p>
                موقع مدرسة أبو زعبل الثانوية المشتركة،
                مساحة للتعلم والإبداع والأنشطة الطلابية.
            </p>
        </section>

        <section class="content-card">
            <h2>🌳 فناء المدرسة</h2>
            <p>بيئة مدرسية جميلة تجمع بين العلم والطبيعة.</p>
            ${galleryMarkup([schoolImages[0]])}
        </section>

        <section class="content-card">
            <h2>🏫 الفصول والمعامل</h2>
            <p>بيئة تعليمية تساعد الطلاب على التعلم والتطبيق.</p>
            ${galleryMarkup([
                schoolImages[1],
                schoolImages[2],
                schoolImages[3]
            ])}
        </section>

        <section class="content-card">
            <h2>🏆 الأنشطة الطلابية</h2>
            <p>تنمية المواهب والمهارات والأنشطة المدرسية.</p>
            ${galleryMarkup([
                schoolImages[4],
                schoolImages[6]
            ])}
        </section>

        <section class="content-card">
            <h2>📚 مكتبة المدرسة</h2>
            ${galleryMarkup([schoolImages[5]])}
        </section>

        <section class="content-card">
            <h2>🚌 الرحلات المدرسية</h2>
            ${galleryMarkup([schoolImages[7]])}
        </section>
    `;
}

// محتوى كل صفحة
function pageMarkup(page) {

    if (page === 1) {
        return homeMarkup();
    }

    if (page === 2) {
        return `
            <section class="content-card">
                <h2>🌳 حدائق المدرسة وأشجار الظل</h2>
                <p>
                    المساحات الخضراء تضيف جمالاً للمدرسة
                    وتوفر بيئة مناسبة للراحة والتعلم.
                </p>
                ${galleryMarkup([schoolImages[0]])}
            </section>
        `;
    }

    if (page === 3) {
        return `
            <section class="content-card">
                <h2>🏫 المعامل والفصول الدراسية</h2>
                <p>
                    توفر المدرسة بيئة تعليمية تساعد الطلاب
                    على اكتساب المهارات العلمية والتكنولوجية.
                </p>

                <h3>الفصول الدراسية</h3>
                ${galleryMarkup([schoolImages[1]])}

                <h3>معمل العلوم</h3>
                ${galleryMarkup([schoolImages[2]])}

                <h3>معمل الكمبيوتر</h3>
                ${galleryMarkup([schoolImages[3]])}
            </section>
        `;
    }

    if (page === 4) {
        return `
            <section class="content-card">
                <h2>🏆 الأنشطة الطلابية</h2>
                <p>
                    الأنشطة الطلابية تساعد على اكتشاف المواهب
                    وتنمية روح التعاون والعمل الجماعي.
                </p>

                <h3>الأنشطة الرياضية</h3>
                ${galleryMarkup([schoolImages[4]])}

                <h3>الإذاعة المدرسية</h3>
                ${galleryMarkup([schoolImages[6]])}
            </section>
        `;
    }

    if (page === 5) {
        return `
            <section class="content-card">
                <h2>🌿 المساحات الخضراء</h2>
                ${galleryMarkup([schoolImages[0]])}
            </section>
        `;
    }

    if (page === 6) {
        return `
            <section class="content-card">
                <h2>🌳 أهمية الأشجار في المدرسة</h2>
                <p>
                    تساعد الأشجار على تحسين البيئة المدرسية
                    وتوفير الظل والمظهر الجمالي.
                </p>
                ${galleryMarkup([schoolImages[0]])}
            </section>
        `;
    }

    if (page === 7 || page === 8 || page === 9) {
        return `
            <section class="content-card">
                <h2>${getPageTitle(page)}</h2>
                <p>
                    نعمل جميعاً على المحافظة على المدرسة
                    وجعلها مكاناً نظيفاً وجميلاً.
                </p>
                ${galleryMarkup([schoolImages[0]])}
            </section>
        `;
    }

    if (page === 10) {
        return `
            <section class="content-card">
                <h2>🌟 مبادرات الطلاب</h2>
                <p>أفكار ومبادرات طلابية لخدمة المدرسة والمجتمع.</p>
                ${galleryMarkup([
                    schoolImages[4],
                    schoolImages[6]
                ])}
            </section>
        `;
    }

    if (page === 11) {
        return `
            <section class="content-card">
                <h2>📰 أخبار المدرسة</h2>
                <p>تابعوا أخبار وفعاليات مدرسة أبو زعبل الثانوية المشتركة.</p>
                ${galleryMarkup([schoolImages[7]])}
            </section>
        `;
    }

    if (page === 12) {
        return `
            <section class="content-card">
                <h2>📚 إرشادات طلاب البكالوريا</h2>
                <p>
                    الاجتهاد وتنظيم الوقت والمشاركة
                    في الأنشطة من أهم عوامل النجاح.
                </p>
                ${galleryMarkup([schoolImages[5]])}
            </section>
        `;
    }

    return `
        <section class="content-card">
            <h2>${getPageTitle(page)}</h2>
            <p>
                نرحب بكم في صفحة ${getPageTitle(page)}،
                ونسعى دائماً لتقديم محتوى مفيد لطلاب المدرسة.
            </p>
        </section>
    `;
}

// تحديث أزرار الصفحات
function updateActivePage() {
    const indicator = document.getElementById("page-indicator");
    const prevButton = document.getElementById("prev-btn");
    const nextButton = document.getElementById("next-btn");

    if (indicator) {
        indicator.textContent = `صفحة ${currentPage} من ${totalPages}`;
    }

    if (prevButton) {
        prevButton.disabled = currentPage === 1;
    }

    if (nextButton) {
        nextButton.disabled = currentPage === totalPages;
    }

    const links = document.querySelectorAll(".page-link");

    links.forEach(link => {
        const pageNumber = parseInt(link.textContent, 10);

        link.classList.toggle(
            "active",
            pageNumber === currentPage
        );
    });
}

// تحميل الصفحة
function loadPage(page) {
    page = Number(page);

    if (!Number.isInteger(page) || page < 1 || page > totalPages) {
        return;
    }

    currentPage = page;

    const content = document.getElementById("app-content");

    if (!content) return;

    content.innerHTML = pageMarkup(currentPage);

    updateActivePage();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// الانتقال للصفحة السابقة أو التالية
function changePage(direction) {
    loadPage(currentPage + direction);
}

// تشغيل الموقع
document.addEventListener("DOMContentLoaded", () => {
    initDirectory();
    loadPage(1);
});