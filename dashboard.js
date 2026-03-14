// 1. Récupérer l'utilisateur connecté
const userData = JSON.parse(localStorage.getItem('loggedInUser'));

// Si aucun utilisateur n'est connecté
if (!userData) {
    window.location.href = 'index.html';
}

// INITIALISATION DU DASHBOARD
function initDashboard() {

    document.getElementById('greetingName').innerText = userData.name;
    document.getElementById('currentDate').innerText =
        new Date().toLocaleDateString('fr-FR');

    // Solde
    document.getElementById('availableBalance').innerText =
        `${userData.wallet.balance} MAD`;

    // Cartes actives
    document.getElementById('activeCards').innerText =
        userData.wallet.cards.length;

    calculateStats();
    renderTransactions();
    renderCards();
}

// CALCUL REVENUS / DEPENSES
function calculateStats() {

    let income = 0;
    let expenses = 0;

    userData.wallet.transactions.forEach(tx => {

        if (tx.type === "credit") {
            income += tx.amount;
        } else {
            expenses += tx.amount;
        }

    });

    document.getElementById('monthlyIncome').innerText =
        `${income} MAD`;

    document.getElementById('monthlyExpenses').innerText =
        `${expenses} MAD`;
}

// AFFICHAGE DES TRANSACTIONS
function renderTransactions() {

    const list = document.getElementById('recentTransactionsList');
    list.innerHTML = '';

    userData.wallet.transactions.forEach(tx => {

        const item = document.createElement('div');
        item.className = 'transaction-item';

        item.innerHTML = `
            <div class="transaction-icon ${tx.type}">
                <i class="fas ${tx.type === 'credit' ? 'fa-arrow-down' : 'fa-arrow-up'}"></i>
            </div>

            <div class="transaction-details">
                <span class="transaction-name">${tx.from || tx.to}</span>
                <span class="transaction-date">${tx.date}</span>
            </div>

            <span class="transaction-amount ${tx.type}">
                ${tx.type === 'credit' ? '+' : '-'}${tx.amount} MAD
            </span>
        `;

        list.appendChild(item);

    });

}

// AFFICHAGE DES CARTES
function renderCards() {

    const grid = document.getElementById('cardsGrid');
    grid.innerHTML = '';

    userData.wallet.cards.forEach(card => {

        const cardEl = document.createElement('div');
        cardEl.className = 'card-item';

        cardEl.innerHTML = `
        <div class="card-preview ${card.type}">
            <div class="card-chip"></div>

            <div class="card-number">
                **** **** **** ${card.numcards.slice(-4)}
            </div>

            <div class="card-holder">${userData.name}</div>

            <div class="card-expiry">${card.expiry}</div>

            <div class="card-type">${card.type.toUpperCase()}</div>
        </div>
        `;

        grid.appendChild(cardEl);

    });

}

// TRANSFERT
function setupTransferForm() {

    const transferBtn = document.getElementById('quickTransfer');
    const transferSection = document.getElementById('transfer-section');
    const closeBtn = document.getElementById('closeTransferBtn');
    const cancelBtn = document.getElementById('cancelTransferBtn');
    const form = document.getElementById('transferForm');

    // Ouvrir modal
    transferBtn.addEventListener('click', () => {
        transferSection.classList.remove('hidden');
    });

    // Fermer modal
    closeBtn.addEventListener('click', () => {
        transferSection.classList.add('hidden');
    });

    // Annuler
    cancelBtn.addEventListener('click', () => {

        transferSection.classList.add('hidden');
        form.reset();

    });

    // Soumission
    form.addEventListener('submit', (e) => {

        e.preventDefault();

        const amount = parseFloat(
            document.getElementById('amount').value
        );

        const beneficiary =
            document.getElementById('beneficiary').value;

        // Vérification montant
        if (amount <= 0 || isNaN(amount)) {
            alert("Veuillez entrer un montant valide.");
            return;
        }

        // Vérification solde
        if (amount > userData.wallet.balance) {
            alert("Solde insuffisant !");
            return;
        }

        // Vérification bénéficiaire
        if (!beneficiary) {
            alert("Veuillez choisir un bénéficiaire.");
            return;
        }

        console.log("Traitement du transfert...");

        setTimeout(() => {

            // Débit
            userData.wallet.balance -= amount;

            // Nouvelle transaction
            const newTx = {
                id: Date.now().toString(),
                type: "debit",
                amount: amount,
                date: new Date().toLocaleDateString('fr-FR'),
                to: "Bénéficiaire " + beneficiary
            };

            userData.wallet.transactions.unshift(newTx);

            // Sauvegarde
            localStorage.setItem(
                'loggedInUser',
                JSON.stringify(userData)
            );

            // Mise à jour écran
            initDashboard();

            alert("Transfert réussi !");

            transferSection.classList.add('hidden');
            form.reset();

        }, 1000);

    });

}

// LANCEMENT
initDashboard();
setupTransferForm();
