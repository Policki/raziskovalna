const subjects = {
    Matematika: { symbol: "∫", color: "sage" },
    Slovenščina: { symbol: "Aa", color: "peach" },
    Zgodovina: { symbol: "§", color: "gold" },
    Biologija: { symbol: "β", color: "gold" },
};

const materials = [
    {
        id: "prva-svetovna-vojna",
        title: "Prva svetovna vojna",
        subject: "Zgodovina",
        grade: 3,
        kind: "Zapiski",
        description: "Pregled vzrokov, zavezništev in prelomnic prve svetovne vojne od sarajevskega atentata do versajske mirovne pogodbe.",
    },
    {
        id: "odvodi",
        title: "Odvodi in integrali",
        subject: "Matematika",
        grade: 4,
        kind: "Vaje",
        description: "Zbirka vaj za odvajanje, računanje integralov in uporabo odvoda pri iskanju ekstremov funkcije.",
    },
    {
        id: "esej",
        title: "Esej za maturo",
        subject: "Slovenščina",
        grade: 4,
        kind: "Vodnik",
        description: "Koraki za pripravo eseja od razčlembe navodil in zasnove odstavkov do končnega pregleda besedila.",
    },
    {
        id: "kvadratna-funkcija",
        title: "Kvadratna funkcija",
        subject: "Matematika",
        grade: 3,
        kind: "Vaje",
        description: "Od ničel do temena parabole z rešenimi primeri in vajami.",
    },
    {
        id: "formule",
        title: "Zbirka formul",
        subject: "Matematika",
        grade: 3,
        kind: "Zapiski",
        description: "Formule za potence, logaritme, trigonometrijo in računanje z zaporedji.",
    },
    {
        id: "obdobja",
        title: "Književna obdobja",
        subject: "Slovenščina",
        grade: 2,
        kind: "Zapiski",
        description: "Pregled književnosti od razsvetljenstva do realizma z značilnostmi, avtorji in deli.",
    },
    {
        id: "matura-biologija",
        title: "Zapiski za maturo",
        subject: "Biologija",
        grade: 4,
        kind: "Zapiski",
        description: "Povzetki o zgradbi celice, dedovanju, evoluciji in ekosistemih za ponavljanje pred maturo.",
    },
];

const featuredMaterial = materials.find((material) => material.id === "kvadratna-funkcija");
const shelfStorageKey = "rob.saved-materials";
const previewLength = 3;
const shelfList = document.getElementById("shelf-list");
const shelfToggle = document.getElementById("shelf-toggle");
const catalogList = document.getElementById("catalog-list");
const catalogToggle = document.getElementById("catalog-toggle");
const searchControls = document.getElementById("search-controls");
const search = document.getElementById("material-search");
const subjectFilter = searchControls.querySelector('[name="subject"]');
const gradeFilter = searchControls.querySelector('[name="grade"]');
const kindFilter = searchControls.querySelector('[name="kind"]');
const rowTemplate = document.getElementById("material-row-template");
const materialDialog = document.getElementById("material-dialog");
const saveButton = document.getElementById("save-material");
const downloadLink = document.getElementById("download-material");
const uploadDialog = document.getElementById("upload-dialog");
const uploadForm = document.getElementById("upload-form");
const fileInput = uploadForm.elements.namedItem("file");

let savedIds = loadShelf();
let shelfExpanded = false;
let catalogExpanded = false;
let activeMaterial;
let materialOpener;

function loadShelf() {
    try {
        const ids = JSON.parse(localStorage.getItem(shelfStorageKey));
        if (Array.isArray(ids)) {
            return ids.filter((id) => materials.some((material) => material.id === id));
        }
    } catch {
        // The dashboard also works when the browser blocks local storage.
    }

    return ["formule", "obdobja", "matura-biologija"];
}

function materialMeta(material) {
    return `${material.subject} · ${material.grade}. letnik`;
}

function renderMaterials(list, entries) {
    const rows = entries.map((material) => {
        const row = rowTemplate.content.firstElementChild.cloneNode(true);
        const button = row.querySelector("button");
        const icon = row.querySelector(".subject-icon");
        const subject = subjects[material.subject];

        icon.textContent = subject.symbol;
        icon.dataset.color = subject.color;
        row.querySelector(".material-title").textContent = material.title;
        row.querySelector(".material-meta").textContent = materialMeta(material);
        button.addEventListener("click", () => openMaterial(material, button));
        return row;
    });

    list.replaceChildren(...rows);
}

function updateListToggle(button, expanded, visible) {
    const label = button.firstElementChild;
    button.hidden = !visible;
    button.setAttribute("aria-expanded", String(expanded));
    label.textContent = expanded ? label.dataset.collapse : label.dataset.expand;
}

function renderShelf() {
    const saved = savedIds.map((id) => materials.find((material) => material.id === id));
    const visible = shelfExpanded ? saved : saved.slice(0, previewLength);

    renderMaterials(shelfList, visible);
    document.getElementById("shelf-count").textContent = `${saved.length} na polici`;
    document.getElementById("shelf-empty").hidden = saved.length > 0;
    updateListToggle(shelfToggle, shelfExpanded, saved.length > previewLength);
}

function normalizeText(text) {
    return text.toLocaleLowerCase("sl").normalize("NFD").replace(/\p{M}/gu, "");
}

function renderCatalog() {
    const query = normalizeText(search.value).trim();
    const words = query.split(/\s+/);
    const hasFilters = Boolean(query || subjectFilter.value || gradeFilter.value || kindFilter.value);
    const matches = materials.filter((material) => {
        const text = normalizeText(`${material.title} ${materialMeta(material)} ${material.kind} ${material.description}`);

        return (!subjectFilter.value || material.subject === subjectFilter.value)
            && (!gradeFilter.value || material.grade === Number(gradeFilter.value))
            && (!kindFilter.value || material.kind === kindFilter.value)
            && words.every((word) => text.includes(word));
    });

    const visible = catalogExpanded || hasFilters ? matches : matches.slice(0, previewLength);
    renderMaterials(catalogList, visible);
    document.getElementById("catalog-empty").hidden = visible.length > 0;
    document.getElementById("search-status").textContent = `Število prikazanih gradiv je ${visible.length}.`;
    updateListToggle(catalogToggle, catalogExpanded, !hasFilters && materials.length > previewLength);
}

function updateSaveButton() {
    saveButton.textContent = savedIds.includes(activeMaterial.id) ? "Odstrani s police" : "Shrani na polico";
}

function openMaterial(material, opener) {
    activeMaterial = material;
    materialOpener = opener;
    document.getElementById("material-dialog-title").textContent = material.title;
    document.getElementById("material-dialog-meta").textContent = `${materialMeta(material)} · ${material.kind}`;
    document.getElementById("material-description").textContent = material.description;
    downloadLink.hidden = !material.file;

    if (material.file) {
        downloadLink.href = URL.createObjectURL(material.file);
        downloadLink.download = material.file.name;
    }

    updateSaveButton();
    materialDialog.showModal();
}

const selectOptions = {
    subject: Object.keys(subjects).map((subject) => [subject, subject]),
    grade: [1, 2, 3, 4].map((grade) => [`${grade}. letnik`, grade]),
    kind: ["Zapiski", "Vaje", "Vodnik"].map((kind) => [kind, kind]),
};

document.querySelectorAll("select[data-options]").forEach((select) => {
    for (const [label, value] of selectOptions[select.name]) {
        select.add(new Option(label, value));
    }
});

document.getElementById("featured-title").textContent = featuredMaterial.title;
document.getElementById("featured-meta").textContent = materialMeta(featuredMaterial);
document.getElementById("featured-description").textContent = featuredMaterial.description;
document.getElementById("featured-open").addEventListener("click", (event) => {
    openMaterial(featuredMaterial, event.currentTarget);
});

saveButton.addEventListener("click", () => {
    const { id } = activeMaterial;
    savedIds = savedIds.includes(id) ? savedIds.filter((savedId) => savedId !== id) : [id, ...savedIds];
    try {
        localStorage.setItem(shelfStorageKey, JSON.stringify(savedIds));
    } catch {
        // Keep the shelf usable for the current visit.
    }

    updateSaveButton();
    renderShelf();
});

materialDialog.addEventListener("close", () => {
    if (downloadLink.hasAttribute("href")) {
        URL.revokeObjectURL(downloadLink.href);
        downloadLink.removeAttribute("href");
    }

    if (!materialOpener.isConnected) {
        document.getElementById("shelf-title").focus();
    }
});

searchControls.addEventListener("input", renderCatalog);
catalogToggle.addEventListener("click", () => {
    catalogExpanded = !catalogExpanded;
    renderCatalog();
});
shelfToggle.addEventListener("click", () => {
    shelfExpanded = !shelfExpanded;
    renderShelf();
});

document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelectorAll("[data-upload]").forEach((button) => {
    button.addEventListener("click", () => uploadDialog.showModal());
});

fileInput.addEventListener("change", () => fileInput.setCustomValidity(""));
uploadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = new FormData(uploadForm);
    const file = fields.get("file");
    if (!file.name.toLowerCase().endsWith(".pdf")) {
        fileInput.setCustomValidity("Izberi datoteko PDF.");
        fileInput.reportValidity();
        return;
    }

    materials.unshift({
        id: `dodano-${materials.length}`,
        title: fields.get("title").trim(),
        subject: fields.get("subject"),
        grade: Number(fields.get("grade")),
        kind: fields.get("kind"),
        description: "Datoteka je bila dodana za predogled v tem brskalniku.",
        file,
    });

    const contributions = document.getElementById("contributions-list");
    renderMaterials(contributions, materials.filter((material) => material.file));
    contributions.hidden = false;
    renderCatalog();
    uploadForm.reset();
    uploadDialog.close();
    document.getElementById("contributions-title").focus();
});

const profile = document.querySelector(".profile");
document.addEventListener("click", (event) => {
    if (!profile.contains(event.target) || event.target.closest(".profile-menu a")) {
        profile.open = false;
    }
});

const infoDialog = document.getElementById("info-dialog");
const info = {
    help: {
        title: "Pomoč",
        description: "Išči po naslovu ali ključni besedi. Zadetke lahko omejiš s filtri in odprto gradivo shraniš na polico.",
    },
    privacy: {
        title: "Zasebnost",
        description: "Knjižna polica se shrani v tem brskalniku. Datoteke, dodane za predogled, so na voljo do osvežitve strani.",
    },
};

document.querySelectorAll("[data-info]").forEach((button) => {
    button.addEventListener("click", () => {
        const { title, description } = info[button.dataset.info];
        document.getElementById("info-title").textContent = title;
        document.getElementById("info-description").textContent = description;
        infoDialog.showModal();
    });
});

renderShelf();
renderCatalog();
