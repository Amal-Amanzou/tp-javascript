import finduserbymail from './database.js';

const submitBtn = document.getElementById('submitbtn');
const mailInput = document.getElementById('mail');
const passwordInput = document.getElementById('password');
const errorDiv = document.getElementById('error');

submitBtn.addEventListener('click', () => {
    const email = mailInput.value;
    const password = passwordInput.value;

    // Appel de la fonction de recherche dans la base de données
    const user = finduserbymail(email, password);

    if (user) {
        // SUCCÈS : On stocke les infos de l'utilisateur dans le localStorage 
        // pour les récupérer sur la page dashboard
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        
        // Redirection vers le dashboard
        window.location.href = 'dashboard.html';
    } else {
        // ÉCHEC
        errorDiv.style.color = 'red';
        errorDiv.innerText = "Email ou mot de passe incorrect.";
    }
});