// Sélection des boutons par leur ID
const loginBtn = document.getElementById('Loginbtn');
const signinBtn = document.getElementById('Signinbtn');

// Redirection vers la page login.html quand on clique sur "Login"
loginBtn.addEventListener('click', () => {
    window.location.href = 'login.html';
});

// Pour l'instant, Sign in peut faire la même chose ou une alerte
signinBtn.addEventListener('click', () => {
    alert("Fonctionnalité d'inscription bientôt disponible !");
});