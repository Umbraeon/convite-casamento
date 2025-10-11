// Configuração da abertura do convite
const sideCover = document.getElementById('sideCover');
const openButton = document.getElementById('openButton');

function openInvitation() {
    sideCover.classList.add('open');
}

// Event listeners
openButton.addEventListener('click', openInvitation);
sideCover.addEventListener('click', openInvitation);

// Touch para mobile
sideCover.addEventListener('touchstart', function(e) {
    e.preventDefault();
    openInvitation();
}, { passive: false });

// Adicionar efeito de clique no lacre
openButton.addEventListener('mousedown', function() {
    this.style.transform = 'scale(0.95)';
});

openButton.addEventListener('mouseup', function() {
    this.style.transform = 'scale(1.05)';
});

openButton.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});