// ==========================================
// SEARCH ENGINE
// ==========================================
class SearchEngine {
    constructor(windowElement) {
        this.contentArea = windowElement.querySelector('.window-content');
        this.matchCountLabel = windowElement.querySelector('.match-count');
        this.originalContent = this.contentArea.innerHTML;
        this.matches = [];
        this.currentIndex = -1;
    }

    search(term) {
        if (!term) {
            this.contentArea.innerHTML = this.originalContent;
            this.matchCountLabel.textContent = '';
            this.matches = [];
            return;
        }

        const cleanTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${cleanTerm})`, 'gi');

        this.contentArea.innerHTML = this.originalContent;

        const walker = document.createTreeWalker(this.contentArea, NodeFilter.SHOW_TEXT, null, false);
        const nodesToReplace = [];
        while (walker.nextNode()) {
            if (regex.test(walker.currentNode.nodeValue)) {
                nodesToReplace.push(walker.currentNode);
            }
        }

        if (nodesToReplace.length === 0) {
            this.matchCountLabel.textContent = '0 found';
            return;
        }

        nodesToReplace.forEach(node => {
            const span = document.createElement('span');
            span.innerHTML = node.nodeValue.replace(regex, '<mark class="highlight">$1</mark>');
            node.parentNode.replaceChild(span, node);
        });

        this.matches = this.contentArea.querySelectorAll('mark.highlight');
        this.currentIndex = -1;
        this.matchCountLabel.textContent = `${this.matches.length} found`;

        if (this.matches.length > 0) this.next();
    }

    next() {
        if (this.matches.length === 0) return;
        if (this.currentIndex >= 0 && this.matches[this.currentIndex]) {
            this.matches[this.currentIndex].classList.remove('highlight-active');
        }
        this.currentIndex = (this.currentIndex + 1) % this.matches.length;
        this._activate();
    }

    prev() {
        if (this.matches.length === 0) return;
        if (this.currentIndex >= 0 && this.matches[this.currentIndex]) {
            this.matches[this.currentIndex].classList.remove('highlight-active');
        }
        this.currentIndex = (this.currentIndex - 1 + this.matches.length) % this.matches.length;
        this._activate();
    }

    _activate() {
        const match = this.matches[this.currentIndex];
        match.classList.add('highlight-active');
        match.scrollIntoView({ behavior: 'smooth', block: 'center' });
        this.matchCountLabel.textContent = `${this.currentIndex + 1} of ${this.matches.length}`;
    }
}
window.SearchEngine = SearchEngine;
