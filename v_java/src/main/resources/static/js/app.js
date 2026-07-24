'use strict';

const API_BASE = '/api';
const SPACY_URL = 'http://localhost:5173';

const dom = {
    inputText: document.getElementById('inputText'),
    resultsSection: document.getElementById('resultsSection'),
    errorMessage: document.getElementById('errorMessage'),
    errorText: document.getElementById('errorText'),
    loadingIndicator: document.getElementById('loadingIndicator'),
    spacyFrame: document.getElementById('spacyFrame'),
};

/* ============================================================
   Navegación entre vistas (Stanford / spaCy / Comparativa)
   ============================================================ */
let spacyLoaded = false;
let comparisonLoaded = false;

function switchView(view) {
    document.querySelectorAll('.view').forEach(section => {
        section.classList.toggle('is-active', section.id === 'view-' + view);
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('is-active', link.dataset.view === view);
    });

    if (view === 'spacy' && !spacyLoaded) {
        dom.spacyFrame.src = SPACY_URL;
        spacyLoaded = true;
    }
    if (view === 'comparativa' && !comparisonLoaded) {
        loadComparison();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   Utilidades de UI
   ============================================================ */
function showError(message) {
    dom.errorText.textContent = message;
    dom.errorMessage.hidden = false;
    dom.loadingIndicator.hidden = true;
}

function showLoading() {
    dom.loadingIndicator.hidden = false;
    dom.errorMessage.hidden = true;
}

function hideLoading() {
    dom.loadingIndicator.hidden = true;
}

function showCard(id) {
    document.getElementById(id).hidden = false;
}

function hideAllCards() {
    document.querySelectorAll('#view-stanford .card').forEach(card => card.hidden = true);
}

function cleanAll() {
    dom.inputText.value = '';
    dom.resultsSection.hidden = true;
    dom.errorMessage.hidden = true;
    dom.loadingIndicator.hidden = true;
    hideAllCards();
    dom.inputText.focus();
}

/* Crea una celda <td>. Usa textContent para evitar inyección de HTML. */
function cell(text, opts = {}) {
    const td = document.createElement('td');
    if (opts.mono) {
        const code = document.createElement('code');
        code.textContent = text;
        td.appendChild(code);
    } else if (opts.strong) {
        const strong = document.createElement('strong');
        strong.textContent = text;
        td.appendChild(strong);
    } else {
        td.textContent = text;
    }
    if (opts.sub !== undefined && opts.sub !== null) {
        const small = document.createElement('small');
        small.textContent = ' (' + opts.sub + ')';
        td.appendChild(small);
    }
    return td;
}

/* ============================================================
   Renderizado de resultados
   ============================================================ */
function populateTokensTable(tokens) {
    const tbody = document.querySelector('#tokensTable tbody');
    tbody.replaceChildren();
    tokens.forEach(token => {
        const row = document.createElement('tr');
        row.appendChild(cell(String(token.index)));
        row.appendChild(cell(token.word, { strong: true }));
        row.appendChild(cell(token.pos, { mono: true }));
        row.appendChild(cell(token.lemma));
        tbody.appendChild(row);
    });
    showCard('cardTokens');
}

function populateDepsTable(dependencies) {
    const tbody = document.querySelector('#depsTable tbody');
    tbody.replaceChildren();
    dependencies.forEach(dep => {
        const row = document.createElement('tr');
        row.appendChild(cell(dep.governor, { sub: dep.governorIndex }));
        row.appendChild(cell(dep.dependency, { mono: true }));
        row.appendChild(cell(dep.dependent, { sub: dep.dependentIndex }));
        tbody.appendChild(row);
    });
    showCard('cardDependencies');
}

function showTree(tree) {
    document.getElementById('treeOutput').textContent = tree;
    showCard('cardTree');
}

function showClassification(data) {
    document.getElementById('sentenceType').textContent = data.sentenceType || '—';
    document.getElementById('detectedConnector').textContent = data.detectedConnector || '—';
    document.getElementById('semanticRelation').textContent = data.semanticRelation || '—';
    showCard('cardClassification');
    showCard('cardRelation');
}

function showSimpleAnalysis(data) {
    document.getElementById('subjectResult').textContent = data.subject || 'No detectado';
    document.getElementById('verbResult').textContent = data.mainVerb || 'No detectado';
    document.getElementById('objectResult').textContent = data.directObject || 'No detectado';
    showCard('cardSimple');
}

function showProcessingTime(timeMs) {
    document.getElementById('processingTime').textContent = timeMs + ' ms';
    showCard('cardProcessingTime');
}

/* ============================================================
   Llamadas a la API (backend Java, mismo origen)
   ============================================================ */
async function apiPost(endpoint, body) {
    const response = await fetch(API_BASE + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || 'Error del servidor');
    }
    return data;
}

async function analyzeSentence() {
    const text = dom.inputText.value.trim();
    if (!text) {
        showError('Por favor, ingrese una oración para analizar.');
        return;
    }
    showLoading();
    hideAllCards();
    try {
        const analysis = await apiPost('/analyze', { text });
        const classification = await apiPost('/classify', { text });

        dom.resultsSection.hidden = false;
        populateTokensTable(analysis.tokens);
        populateDepsTable(analysis.dependencies);
        showTree(analysis.syntacticTree);
        showClassification(classification);
        showProcessingTime(analysis.processingTimeMs);
    } catch (err) {
        showError(err.message);
    } finally {
        hideLoading();
    }
}

async function classifySentence() {
    const text = dom.inputText.value.trim();
    if (!text) {
        showError('Por favor, ingrese una oración para clasificar.');
        return;
    }
    showLoading();
    hideAllCards();
    try {
        const classification = await apiPost('/classify', { text });
        dom.resultsSection.hidden = false;
        showClassification(classification);
    } catch (err) {
        showError(err.message);
    } finally {
        hideLoading();
    }
}

async function simpleAnalysis() {
    const text = dom.inputText.value.trim();
    if (!text) {
        showError('Por favor, ingrese una oración para el análisis simple.');
        return;
    }
    showLoading();
    hideAllCards();
    try {
        const simple = await apiPost('/simple-analysis', { text });
        dom.resultsSection.hidden = false;
        showSimpleAnalysis(simple);
    } catch (err) {
        showError(err.message);
    } finally {
        hideLoading();
    }
}

async function loadComparison() {
    const tbody = document.querySelector('#comparisonTable tbody');
    const errorEl = document.getElementById('comparisonError');
    try {
        const response = await fetch(API_BASE + '/comparison');
        const data = await response.json();
        tbody.replaceChildren();
        data.forEach(row => {
            const tr = document.createElement('tr');
            tr.appendChild(cell(row.feature, { strong: true }));

            const corenlpCell = cell(row.corenlp);
            corenlpCell.className = 'col-corenlp';
            tr.appendChild(corenlpCell);

            tr.appendChild(cell(row.spacy));

            const notesCell = document.createElement('td');
            const em = document.createElement('em');
            em.textContent = row.notes;
            notesCell.appendChild(em);
            tr.appendChild(notesCell);

            tbody.appendChild(tr);
        });
        errorEl.hidden = true;
        comparisonLoaded = true;
    } catch (err) {
        errorEl.textContent = 'No se pudo cargar la comparativa desde el backend Java. Verifique que el servidor esté en ejecución.';
        errorEl.hidden = false;
    }
}

/* ============================================================
   Inicialización de eventos
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    // Navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => switchView(link.dataset.view));
    });

    // Botones de acción
    document.getElementById('btnAnalyze').addEventListener('click', analyzeSentence);
    document.getElementById('btnSimple').addEventListener('click', simpleAnalysis);
    document.getElementById('btnClassify').addEventListener('click', classifySentence);
    document.getElementById('btnClean').addEventListener('click', cleanAll);

    // Oraciones de ejemplo
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            dom.inputText.value = btn.textContent.trim();
            dom.inputText.focus();
        });
    });

    // Recarga del iframe de spaCy
    document.getElementById('btnReloadSpacy').addEventListener('click', () => {
        dom.spacyFrame.src = SPACY_URL;
        spacyLoaded = true;
    });

    // Atajo: Ctrl+Enter para analizar
    dom.inputText.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            analyzeSentence();
        }
    });
});
