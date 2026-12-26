// ==== Mobile Navigation ====

const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar && nav) {

    bar.addEventListener("click", () => {
        nav.classList.add("active");
    });

}

if (close && nav) {

    close.addEventListener("click", (event) => {
        event.preventDefault();
        nav.classList.remove("active");
    });

}


// ==== Shop Pagination ====

const productContainer = document.querySelector(
    "#product1 .pro-container"
);

const pagination = document.querySelector("#Pagination");


// *todo: Check shop elements

if (productContainer && pagination) {

    // *todo: Pagination settings

    const productsPerPage = 8;
    let currentPage = 1;

    // *todo: Get all products

    const products = Array.from(
        productContainer.querySelectorAll(".pro")
    );

    // *todo: Calculate total pages

    const totalPages = Math.ceil(
        products.length / productsPerPage
    );


    // ==== Show Products ====

    function showProducts(page) {

        const startIndex =
            (page - 1) * productsPerPage;

        const endIndex =
            startIndex + productsPerPage;

        products.forEach((product, index) => {

            if (
                index >= startIndex &&
                index < endIndex
            ) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }

        });

    }


    // ==== Create Pagination ====

    function createPagination() {

        pagination.innerHTML = "";

        if (totalPages <= 1) {
            return;
        }

        // *todo: Previous button

        const prevButton =
            document.createElement("button");

        prevButton.innerHTML = "&laquo;";

        prevButton.disabled =
            currentPage === 1;

        prevButton.addEventListener("click", () => {

            if (currentPage > 1) {

                currentPage--;

                updatePagination();

            }

        });

        pagination.appendChild(prevButton);


        // *todo: Page number buttons

        for (let i = 1; i <= totalPages; i++) {

            const button =
                document.createElement("button");

            button.textContent = i;

            if (i === currentPage) {

                button.classList.add("active");

                button.setAttribute(
                    "aria-current",
                    "page"
                );

            }

            button.addEventListener("click", () => {

                currentPage = i;

                updatePagination();

            });

            pagination.appendChild(button);

        }


        // *todo: Next button

        const nextButton =
            document.createElement("button");

        nextButton.innerHTML = "&raquo;";

        nextButton.disabled =
            currentPage === totalPages;

        nextButton.addEventListener("click", () => {

            if (currentPage < totalPages) {

                currentPage++;

                updatePagination();

            }

        });

        pagination.appendChild(nextButton);

    }


    // ==== Update Pagination ====

    function updatePagination() {

        showProducts(currentPage);

        createPagination();

    }


    // *todo: Start shop pagination

    updatePagination();

}


// ==== Blog Pagination ====

const blogArticles = Array.from(
    document.querySelectorAll("#blog .blog-box")
);

const blogPagination = document.querySelector(
    "#blog-pagination"
);


// *todo: Check blog elements

if (blogArticles.length && blogPagination) {

    // *todo: Pagination settings

    const articlesPerPage = 3;
    let currentBlogPage = 1;

    const totalBlogPages = Math.ceil(
        blogArticles.length / articlesPerPage
    );


    // ==== Show Articles ====

    function showArticles(page) {

        const startIndex =
            (page - 1) * articlesPerPage;

        const endIndex =
            startIndex + articlesPerPage;

        blogArticles.forEach((article, index) => {

            if (
                index >= startIndex &&
                index < endIndex
            ) {
                article.style.display = "";
            } else {
                article.style.display = "none";
            }

        });

    }


    // ==== Create Blog Pagination ====

    function createBlogPagination() {

        blogPagination.innerHTML = "";

        if (totalBlogPages <= 1) {
            return;
        }

        // *todo: Previous button

        const prevButton =
            document.createElement("button");

        prevButton.innerHTML = "&laquo;";

        prevButton.disabled =
            currentBlogPage === 1;

        prevButton.addEventListener("click", () => {

            if (currentBlogPage > 1) {

                currentBlogPage--;

                updateBlogPagination();

            }

        });

        blogPagination.appendChild(prevButton);


        // *todo: Page number buttons

        for (let i = 1; i <= totalBlogPages; i++) {

            const button =
                document.createElement("button");

            button.textContent = i;

            if (i === currentBlogPage) {

                button.classList.add("active");

                button.setAttribute(
                    "aria-current",
                    "page"
                );

            }

            button.addEventListener("click", () => {

                currentBlogPage = i;

                updateBlogPagination();

            });

            blogPagination.appendChild(button);

        }


        // *todo: Next button

        const nextButton =
            document.createElement("button");

        nextButton.innerHTML = "&raquo;";

        nextButton.disabled =
            currentBlogPage === totalBlogPages;

        nextButton.addEventListener("click", () => {

            if (currentBlogPage < totalBlogPages) {

                currentBlogPage++;

                updateBlogPagination();

            }

        });

        blogPagination.appendChild(nextButton);

    }


    // ==== Update Blog Pagination ====

    function updateBlogPagination() {

        showArticles(currentBlogPage);

        createBlogPagination();

    }


    // *todo: Start blog pagination

    updateBlogPagination();

}


const faqQuestions = document.querySelectorAll(
    "#faq .faq-question"
);

// Set initial accessibility state
faqQuestions.forEach((question) => {
    question.setAttribute("aria-expanded", "false");
});

faqQuestions.forEach((question) => {

    question.addEventListener("click", () => {

        const item = question.parentElement;

        const answer = item.querySelector(".faq-answer");

        const icon = question.querySelector("i");

        const isActive = item.classList.contains("active");

        // Close all questions

        faqQuestions.forEach((otherQuestion) => {

            const otherItem = otherQuestion.parentElement;

            const otherAnswer =
                otherItem.querySelector(".faq-answer");

            const otherIcon =
                otherQuestion.querySelector("i");

            otherItem.classList.remove("active");

            otherAnswer.style.maxHeight = "0";

            otherQuestion.setAttribute(
                "aria-expanded",
                "false"
            );

            otherIcon.classList.replace(
                "fa-minus",
                "fa-plus"
            );
        });

        // Open selected question

        if (!isActive) {

            item.classList.add("active");

            answer.style.maxHeight =
                answer.scrollHeight + "px";

            question.setAttribute(
                "aria-expanded",
                "true"
            );

            icon.classList.replace(
                "fa-plus",
                "fa-minus"
            );
        }

    });

});