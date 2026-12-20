"use strict";
/* 01. Impressão do portfólio */
const printButton = document.getElementById("print-button");
if (printButton)
    printButton.addEventListener("click", () => window.print());

/* 02. Carrosséis reutilizáveis: cada data-carousel identifica um projeto. */
const galleries = new Map();
const makeButton = (className, label, content) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.setAttribute("aria-label", label);
    button.textContent = content;
    return button;
};
const wrapIndex = (index, length) => ((index % length) + length) % length;
document.querySelectorAll("[data-carousel]").forEach(section => {
    const id = section.dataset.carousel;
    const title = section.dataset.carouselTitle || "Galeria do projeto";
    const grid = section.querySelector(".gallery-grid");
    if (!id || !grid || galleries.has(id))
        return;
    const images = Array.from(grid.querySelectorAll(".gallery-item")).flatMap(figure => {
        const link = figure.querySelector(".gallery-image-link");
        const img = link?.querySelector("img");
        if (!link || !img)
            return [];
        return [{ figure, link, src: link.href, alt: img.alt,
                caption: figure.querySelector("figcaption strong")?.textContent.trim() || img.alt || "Imagem" }];
    });
    if (!images.length)
        return;
    const controls = document.createElement("div");
    controls.className = "carousel-controls";
    const previous = makeButton("carousel-arrow", "Imagem anterior", "❮");
    const next = makeButton("carousel-arrow", "Próxima imagem", "❯");
    const count = document.createElement("span");
    count.className = "carousel-count";
    count.setAttribute("role", "status");
    controls.append(previous, count, next);
    const thumbnails = document.createElement("div");
    thumbnails.className = "carousel-thumbnails";
    thumbnails.setAttribute("role", "group");
    thumbnails.setAttribute("aria-label", `Miniaturas — ${title}`);
    let current = 0;
    const thumbnailButtons = images.map((image, index) => {
        const button = makeButton("carousel-thumbnail", `Visualizar ${image.caption}`, "");
        const img = document.createElement("img");
        img.src = image.src;
        img.alt = "";
        img.loading = "lazy";
        const label = document.createElement("span");
        label.textContent = image.caption;
        button.append(img, label);
        button.addEventListener("click", () => show(index));
        thumbnails.append(button);
        return button;
    });

    function show(index) {
        current = wrapIndex(index, images.length);
        images.forEach((image, i) => { image.figure.hidden = i !== current; });
        thumbnailButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === current)));
        count.textContent = `${current + 1} / ${images.length}`;
        // Mantém a miniatura selecionada visível sem deslocar a página.
        const active = thumbnailButtons[current];
        const outer = thumbnails.getBoundingClientRect();
        const inner = active.getBoundingClientRect();
        if (inner.left < outer.left)
            thumbnails.scrollLeft += inner.left - outer.left;
        if (inner.right > outer.right)
            thumbnails.scrollLeft += inner.right - outer.right;
    }
    previous.addEventListener("click", () => show(current - 1));
    next.addEventListener("click", () => show(current + 1));
    previous.disabled = next.disabled = images.length === 1;
    section.setAttribute("role", "region");
    section.setAttribute("aria-label", `Galeria — ${title}`);
    section.addEventListener("keydown", event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
            return;
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
            return;
        event.preventDefault();
        const index = { ArrowLeft: current - 1, ArrowRight: current + 1,
            Home: 0, End: images.length - 1 }[event.key];
        // Se o foco estava na imagem que será ocultada, move-o à nova imagem.
        const imageFocused = images[current].figure.contains(document.activeElement);
        show(index);
        if (imageFocused)
            images[current].link.focus({ preventScroll: true });
    });
    grid.after(controls, thumbnails);
    section.classList.add("carousel-ready");
    show(0);
    galleries.set(id, { title, images, show });
});

/* 03. Visualizador compartilhado: abre apenas as imagens do projeto selecionado.
   Os links originais continuam acessíveis sem JavaScript ou com Ctrl + clique. */
const viewer = document.getElementById("image-viewer");
if (viewer && typeof viewer.showModal === "function" && galleries.size) {
    const viewerImage = document.getElementById("viewer-image");
    const title = document.getElementById("viewer-title");
    const caption = document.getElementById("viewer-caption");
    const counter = document.getElementById("viewer-counter");
    const original = document.getElementById("viewer-original");
    const status = document.getElementById("viewer-status");
    const thumbnails = document.getElementById("viewer-thumbnails");
    const closeButton = document.getElementById("viewer-close");
    const previousButton = document.getElementById("viewer-prev");
    const nextButton = document.getElementById("viewer-next");
    const fullscreenButton = document.getElementById("viewer-fullscreen");
    let activeGallery = null;
    let currentIndex = 0;
    let previousFocus = null;
    let closing = false;

    function updateViewer(index) {
        if (!activeGallery)
            return;
        const images = activeGallery.images;
        currentIndex = wrapIndex(index, images.length);
        const image = images[currentIndex];
        status.textContent = "";
        viewerImage.alt = image.alt;
        viewerImage.src = image.src;
        caption.textContent = image.caption;
        counter.textContent = `${currentIndex + 1} / ${images.length}`;
        original.href = image.src;
        Array.from(thumbnails.children).forEach((button, i) => {
            button.setAttribute("aria-pressed", String(i === currentIndex));
        });
    }

    function openViewer(gallery, index, trigger) {
        activeGallery = gallery;
        previousFocus = trigger;
        title.textContent = gallery.title;
        thumbnails.textContent = "";
        gallery.images.forEach((image, i) => {
            const button = makeButton("viewer-thumbnail", `Visualizar ${image.caption}`, "");
            const img = document.createElement("img");
            img.src = image.src;
            img.alt = "";
            img.loading = "lazy";
            button.append(img);
            button.addEventListener("click", () => updateViewer(i));
            thumbnails.append(button);
        });
        previousButton.disabled = nextButton.disabled = gallery.images.length === 1;
        updateViewer(index);
        if (!viewer.open)
            viewer.showModal();
        document.body.classList.add("viewer-open");
        closeButton.focus();
    }

    function bindTrigger(trigger, gallery, index) {
        trigger.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
                return;
            event.preventDefault();
            openViewer(gallery, index, trigger);
        });
    }
    galleries.forEach(gallery => gallery.images.forEach((image, i) => bindTrigger(image.link, gallery, i)));
    document.querySelectorAll("[data-carousel-open]").forEach(trigger => {
        const gallery = galleries.get(trigger.dataset.carouselOpen);
        if (!gallery)
            return;
        const index = gallery.images.findIndex(image => image.src === trigger.href);
        if (index >= 0)
            bindTrigger(trigger, gallery, index);
    });

    async function closeViewer() {
        if (closing)
            return;
        closing = true;
        try {
            if (document.fullscreenElement === viewer)
                await document.exitFullscreen();
        }
        catch (error) {
            console.warn("Não foi possível sair da tela cheia.", error);
        }
        finally {
            if (viewer.open)
                viewer.close();
            closing = false;
        }
    }
    closeButton.addEventListener("click", closeViewer);
    previousButton.addEventListener("click", () => updateViewer(currentIndex - 1));
    nextButton.addEventListener("click", () => updateViewer(currentIndex + 1));
    viewer.addEventListener("cancel", event => { event.preventDefault(); closeViewer(); });
    viewer.addEventListener("close", () => {
        document.body.classList.remove("viewer-open");
        if (previousFocus)
            previousFocus.focus({ preventScroll: true });
        previousFocus = null;
        activeGallery = null;
    });
    viewerImage.addEventListener("error", () => {
        status.textContent = "Não foi possível carregar a imagem. Verifique o arquivo original.";
    });
    viewerImage.addEventListener("load", () => { status.textContent = ""; });

    /* 04. Tela cheia nativa opcional e navegação pelo teclado */
    fullscreenButton.hidden = !(document.fullscreenEnabled && typeof viewer.requestFullscreen === "function");
    fullscreenButton.addEventListener("click", async () => {
        try {
            if (document.fullscreenElement === viewer)
                await document.exitFullscreen();
            else
                await viewer.requestFullscreen();
        }
        catch (error) {
            status.textContent = "Tela cheia nativa indisponível. A visualização ampliada continua funcionando.";
        }
    });
    document.addEventListener("fullscreenchange", () => {
        const label = document.fullscreenElement === viewer ? "Sair da tela cheia" : "Ativar tela cheia";
        fullscreenButton.setAttribute("aria-label", label);
        fullscreenButton.title = label;
    });
    document.addEventListener("keydown", event => {
        if (!viewer.open || !activeGallery || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
            return;
        const actions = { ArrowLeft: currentIndex - 1, ArrowRight: currentIndex + 1,
            Home: 0, End: activeGallery.images.length - 1 };
        if (Object.hasOwn(actions, event.key)) {
            event.preventDefault();
            updateViewer(actions[event.key]);
        }
    });
}

// Menu compacto com retorno do foco ao fechar pelo teclado.
const menuButton = document.querySelector(".hamburger");
const links = document.getElementById("links");
function toggleLinks(open) {
    links.classList.toggle("visible", open);
    menuButton.setAttribute("aria-expanded", String(open));
}
const mobile = window.matchMedia("(max-width:760px)");
function syncMenu() {
    menuButton.hidden = !mobile.matches;
    toggleLinks(false);
}
document.documentElement.classList.add("enhanced");
syncMenu();
mobile.addEventListener("change", syncMenu);
menuButton.addEventListener("click", () => toggleLinks(!links.classList.contains("visible")));
document.addEventListener("click", event => {
    if (!menuButton.contains(event.target)) toggleLinks(false);
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && links.classList.contains("visible")) {
        toggleLinks(false);
        menuButton.focus();
    }
});

// Exemplo isolado da agenda. Todos os valores estão em minutos após a meia-noite.
function slotMessage(start) {
    const overlap = Math.min(start + 30, 880) - Math.max(start, 840);
    if (overlap > 0) return `Conflito de ${overlap} minutos com o corte já marcado.`;
    return start < 840 ? "Disponível. O atendimento termina às 14h, quando o corte começa."
                       : "Disponível. O corte termina às 14h40, quando o novo atendimento começa.";
}
const slots = document.querySelectorAll("[data-start]");
slots.forEach(slot => slot.addEventListener("click", () => {
    slots.forEach(item => item.setAttribute("aria-pressed", String(item === slot)));
    document.querySelector(".slots output").textContent = slotMessage(Number(slot.dataset.start));
}));

const projects = document.querySelectorAll(".work details");
function showProject() {
    const project = document.getElementById(location.hash.slice(1));
    if (project?.matches(".work details")) project.open = true;
}
window.addEventListener("hashchange", showProject);
showProject();
let expanded = [];
window.addEventListener("beforeprint", () => {
    expanded = Array.from(projects, project => project.open);
    projects.forEach(project => project.open = true);
});
window.addEventListener("afterprint", () => {
    projects.forEach((project, i) => project.open = expanded[i]);
});
