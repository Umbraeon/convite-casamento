const elements = {
    sideCover: document.getElementById('sideCover'),
    openButton: document.getElementById('openButton')
};

let isOpen = false;

function init() {
    elements.openButton.addEventListener('click', openCover);
    elements.sideCover.addEventListener('click', openCover);
}

function openCover(e) {
    if (e) e.stopPropagation();
    if (isOpen) return;
    
    isOpen = true;
    elements.sideCover.classList.add('open');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}