const API_BASE = '/api';

const dom = {
    inputText: document.getElementById('inputText'),
    resultsSection: document.getElementById('resultsSection'),
    errorMessage: document.getElementById('errorMessage'),
    loadingIndicator: document.getElementById('loadingIndicator'),
};

function loadExample(sentence) {
    dom.inputText.value = sentence;
    dom.inputText.focus();
}

function cleanAll() {
    dom.inputText.value = '';
    dom.resultsSection.style.display = 'none';
    dom.errorMessage.style.display = 'none';
    dom.loadingIndicator.style.display = 'none';

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => card.style.display = 'none');
}

function showError(message) {
    dom.errorMessage.textContent = message;
    dom.errorMessage.style.display = 'block';
    dom.loadingIndicator.style.display = 'none';
}

function hideError() {
    dom.errorMessage.style.display = 'none';
}

function showLoading() {
    dom.loadingIndicator.style.display = 'flex';
    dom.errorMessage.style.display = 'none';
}

function hideLoading() {
    dom.loadingIndicator.style.display = 'none';
}

function showCard(id) {
    document.getElementById(id).style.display = 'block';
}

function hideAllCards() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => card.style.display = 'none');
}

function populateTokensTable(tokens) {
    const tbody = document.querySelector('#tokensTable tbody');
    tbody.innerHTML = '';
    tokens.forEach(token => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${token.index}</td>
            <td><strong>${token.word}</strong></td>
            <td><code>${token.pos}</code></td>
            <td>${token.lemma}</td>
        `;
        tbody.appendChild(row);
    });
    showCard('cardTokens');
}

function populateDepsTable(dependencies) {
    const tbody = document.querySelector('#depsTable tbody');
    tbody.innerHTML = '';
    dependencies.forEach(dep => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${dep.governor} <small>(${dep.governorIndex})</small></td>
            <td><code>${dep.dependency}</code></td>
            <td>${dep.dependent} <small>(${dep.dependentIndex})</small></td>
        `;
        tbody.appendChild(row);
    });
    showCard('cardDependencies');
}

function showTree(tree) {
    const treeOutput = document.getElementById('treeOutput');
    treeOutput.textContent = tree;
    showCard('cardTree');
}

function showClassification(data) {
    document.getElementById('sentenceType').textContent = data.sentenceType || '-';
    document.getElementById('detectedConnector').textContent = data.detectedConnector || '-';
    document.getElementById('semanticRelation').textContent = data.semanticRelation || '-';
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

        dom.resultsSection.style.display = 'block';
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
        dom.resultsSection.style.display = 'block';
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
        dom.resultsSection.style.display = 'block';
        showSimpleAnalysis(simple);
    } catch (err) {
        showError(err.message);
    } finally {
        hideLoading();
    }
}

async function loadComparison() {
    try {
        const response = await fetch(API_BASE + '/comparison');
        const data = await response.json();
        const tbody = document.querySelector('#comparisonTable tbody');
        tbody.innerHTML = '';
        data.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${row.feature}</strong></td>
                <td>${row.corenlp}</td>
                <td>${row.spacy}</td>
                <td><em>${row.notes}</em></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error loading comparison:', err);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadComparison();

    dom.inputText.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            analyzeSentence();
        }
    });
});
