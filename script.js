document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.sidebar nav ul li a');
    const sections = document.querySelectorAll('.app-section');
    const clientsTableBody = document.querySelector('#clientsTable tbody');
    const plaintesTableBody = document.querySelector('#plaintesTable tbody');
    const pointsVenteTableBody = document.querySelector('#pointsVenteTable tbody');
    const commandesTableBody = document.querySelector('#commandesTable tbody');
    const commandesTraiteesTableBody = document.querySelector('#commandesTraiteesTable tbody');
    const searchResultsTableBody = document.querySelector('#searchResultsTable tbody');

    // Forms
    const clientForm = document.getElementById('clientForm');
    const plainteForm = document.getElementById('plainteForm');
    const pointVenteForm = document.getElementById('pointVenteForm');
    const commandeForm = document.getElementById('commandeForm');
    const searchForm = document.querySelector('.search-filter-form');
    
    // Inputs
    const clientIdInput = document.getElementById('clientId');
    const clientRapportInput = document.getElementById('clientRapport');
    const clientNomInput = document.getElementById('clientNom');
    const clientEmailInput = document.getElementById('clientEmail');
    const clientPhoneInput = document.getElementById('clientPhone');
    const clientAdresseInput = document.getElementById('clientAdresse');
    const saveClientBtn = document.getElementById('saveClientBtn');
    const cancelClientEditBtn = document.getElementById('cancelClientEditBtn');
    
    const plainteIdInput = document.getElementById('plainteId');
    const plainteRapportInput = document.getElementById('plainteRapport');
    const plainteClientIdInput = document.getElementById('plainteClientId');
    const plainteClientInput = document.getElementById('plainteClient');
    const commandePlainteInput = document.getElementById('commandePlainte');
    const delaiRealisationInput = document.getElementById('delaiRealisation');
    const pointVentePlainteInput = document.getElementById('pointVentePlainte');
    const nomResponsablePlainteInput = document.getElementById('nomResponsablePlainte');
    const datePlainteInput = document.getElementById('datePlainte');

    const pointVenteIdInput = document.getElementById('pointVenteId');
    const pointVenteRapportInput = document.getElementById('pointVenteRapport');
    const pointVenteNomInput = document.getElementById('pointVenteNom');
    const nomBoutiqueInput = document.getElementById('nomBoutique');
    const employePvInput = document.getElementById('employePv');
    const adressePvInput = document.getElementById('adressePv');
    const phonePvInput = document.getElementById('phonePv');

    const commandeIdInput = document.getElementById('commandeId');
    const commandeRapportInput = document.getElementById('commandeRapport');
    const commandeClientIdInput = document.getElementById('commandeClientId');
    const produitFournirInput = document.getElementById('produitFournir');
    const quantiteFournirInput = document.getElementById('quantiteFournir');
    const prixUnitaireInput = document.getElementById('prixUnitaire');
    const montantProduitInput = document.getElementById('montantProduit');
    const dateCommandeInput = document.getElementById('dateCommande');
    const statutCommandeSelect = document.getElementById('statutCommande');
    const responsableCommandeInput = document.getElementById('responsableCommande');
    const datetimeCommandeInput = document.getElementById('datetimeCommande');

    const searchClientInput = document.getElementById('searchClient');
    const searchPlainteInput = document.getElementById('searchPlainte');
    const searchPointVenteInput = document.getElementById('searchPointVente');
    const searchCommandeInput = document.getElementById('searchCommande');
    const searchRapportInput = document.getElementById('searchRapport');
    const searchNomInput = document.getElementById('searchNom');
    const searchPVInput = document.getElementById('searchPV');
    const searchMonthYearInput = document.getElementById('searchMonthYear');
    const searchButton = document.getElementById('searchButton');

    // Dashboard counters
    const dashboardNouveauxClientsCount = document.getElementById('dashboardNouveauxClientsCount');
    const dashboardPlaintesCount = document.getElementById('dashboardPlaintesCount');
    const dashboardCommandesCount = document.getElementById('dashboardCommandesCount');

    // Local storage keys
    const LS_CLIENTS_KEY = 'clients';
    const LS_PLAINTES_KEY = 'plaintes';
    const LS_POINTS_DE_VENTE_KEY = 'pointsDeVente';
    const LS_COMMANDES_KEY = 'commandes';
    const LS_COMMANDES_TRAITEES_KEY = 'commandesTraitees';
    const LS_REPORTS_KEY = 'rapports';

    let clients = JSON.parse(localStorage.getItem(LS_CLIENTS_KEY)) || [];
    let plaintes = JSON.parse(localStorage.getItem(LS_PLAINTES_KEY)) || [];
    let pointsDeVente = JSON.parse(localStorage.getItem(LS_POINTS_DE_VENTE_KEY)) || [];
    let commandes = JSON.parse(localStorage.getItem(LS_COMMANDES_KEY)) || [];
    let commandesTraitees = JSON.parse(localStorage.getItem(LS_COMMANDES_TRAITEES_KEY)) || [];
    let rapports = JSON.parse(localStorage.getItem(LS_REPORTS_KEY)) || [];

    let editClientId = null;
    let editPlainteId = null;
    let editPointVenteId = null;
    let editCommandeId = null;

    // Utility functions
    const generateUniqueId = (prefix) => {
        return prefix + new Date().getTime();
    };

    const generateRapportNumber = () => {
        return 'RAP' + new Date().getFullYear() + new Date().getMonth() + Math.floor(Math.random() * 1000);
    };

    const saveToLocalStorage = () => {
        localStorage.setItem(LS_CLIENTS_KEY, JSON.stringify(clients));
        localStorage.setItem(LS_PLAINTES_KEY, JSON.stringify(plaintes));
        localStorage.setItem(LS_POINTS_DE_VENTE_KEY, JSON.stringify(pointsDeVente));
        localStorage.setItem(LS_COMMANDES_KEY, JSON.stringify(commandes));
        localStorage.setItem(LS_COMMANDES_TRAITEES_KEY, JSON.stringify(commandesTraitees));
        localStorage.setItem(LS_REPORTS_KEY, JSON.stringify(rapports));
        updateDashboard();
    };

    const clearForm = (form) => {
        form.reset();
        if (form.id === 'clientForm') {
            editClientId = null;
            clientIdInput.value = '';
            clientRapportInput.value = '';
            saveClientBtn.innerHTML = '<i class="fas fa-save"></i> Enregistrer Client';
            cancelClientEditBtn.style.display = 'none';
        }
        if (form.id === 'plainteForm') {
            editPlainteId = null;
            plainteIdInput.value = '';
            plainteRapportInput.value = '';
        }
        if (form.id === 'pointVenteForm') {
            editPointVenteId = null;
            pointVenteIdInput.value = '';
            pointVenteRapportInput.value = '';
        }
        if (form.id === 'commandeForm') {
            editCommandeId = null;
            commandeIdInput.value = '';
            commandeRapportInput.value = '';
            montantProduitInput.value = '';
        }
    };

    // Dashboard
    const updateDashboard = () => {
        const today = new Date().toISOString().split('T')[0];
        const newClientsToday = clients.filter(c => c.dateCreated === today).length;
        const newPlaintesToday = plaintes.filter(p => p.date === today && p.status === 'En attente').length;
        const pendingOrders = commandes.filter(c => c.status === 'En attente').length;

        dashboardNouveauxClientsCount.textContent = newClientsToday;
        dashboardPlaintesCount.textContent = newPlaintesToday;
        dashboardCommandesCount.textContent = pendingOrders;
    };

    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = e.target.closest('a').getAttribute('data-nav-target');

            sections.forEach(section => {
                section.classList.remove('active');
            });
            document.querySelector(`[data-section="${targetSection}"]`).classList.add('active');

            navLinks.forEach(navLink => navLink.parentElement.classList.remove('active'));
            e.target.closest('li').classList.add('active');
        });
    });

    // Date & Time
    const updateDateTime = () => {
        const now = new Date();
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
        document.getElementById('currentDate').textContent = now.toLocaleDateString('fr-FR', dateOptions);
        document.getElementById('currentTime').textContent = now.toLocaleTimeString('fr-FR', timeOptions);
    };

    setInterval(updateDateTime, 1000);
    updateDateTime();

    // Client Management
    const renderClients = (filteredClients = clients) => {
        clientsTableBody.innerHTML = '';
        filteredClients.forEach(client => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${client.id}</td>
                <td>${client.rapport}</td>
                <td>${client.name}</td>
                <td>${client.email}</td>
                <td>${client.phone}</td>
                <td>${client.address}</td>
                <td class="actions">
                    <button onclick="editClient('${client.id}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteClient('${client.id}')"><i class="fas fa-trash"></i></button>
                </td>
            `;
            clientsTableBody.appendChild(row);
        });
    };

    clientForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const client = {
            id: editClientId || generateUniqueId('CLI'),
            rapport: clientRapportInput.value || generateRapportNumber(),
            name: clientNomInput.value,
            email: clientEmailInput.value,
            phone: clientPhoneInput.value,
            address: clientAdresseInput.value,
            dateCreated: new Date().toISOString().split('T')[0]
        };

        if (editClientId) {
            clients = clients.map(c => c.id === editClientId ? client : c);
        } else {
            clients.push(client);
            rapports.push({
                id: client.rapport,
                type: 'Client',
                name: client.name,
                date: client.dateCreated
            });
        }
        saveToLocalStorage();
        renderClients();
        clearForm(clientForm);
    });

    window.editClient = (id) => {
        const client = clients.find(c => c.id === id);
        if (client) {
            editClientId = client.id;
            clientIdInput.value = client.id;
            clientRapportInput.value = client.rapport;
            clientNomInput.value = client.name;
            clientEmailInput.value = client.email;
            clientPhoneInput.value = client.phone;
            clientAdresseInput.value = client.address;
            saveClientBtn.innerHTML = '<i class="fas fa-save"></i> Mettre à jour';
            cancelClientEditBtn.style.display = 'inline-block';
        }
    };

    cancelClientEditBtn.addEventListener('click', () => clearForm(clientForm));

    window.deleteClient = (id) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
            clients = clients.filter(c => c.id !== id);
            saveToLocalStorage();
            renderClients();
        }
    };
    
    searchClientInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = clients.filter(client => 
            client.name.toLowerCase().includes(searchTerm) || 
            client.id.toLowerCase().includes(searchTerm) || 
            client.phone.toLowerCase().includes(searchTerm)
        );
        renderClients(filtered);
    });

    // Complaint Management
    const renderPlaintes = (filteredPlaintes = plaintes) => {
        plaintesTableBody.innerHTML = '';
        filteredPlaintes.forEach(plainte => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${plainte.id}</td>
                <td>${plainte.rapport}</td>
                <td>${plainte.clientId}</td>
                <td>${plainte.description}</td>
                <td>${plainte.commande}</td>
                <td>${plainte.delai}</td>
                <td>${plainte.pointVente}</td>
                <td>${plainte.responsable}</td>
                <td>${plainte.date}</td>
                <td><span class="status ${plainte.status.toLowerCase().replace(' ', '-')}">${plainte.status}</span></td>
                <td class="actions">
                    <button onclick="editPlainte('${plainte.id}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deletePlainte('${plainte.id}')"><i class="fas fa-trash"></i></button>
                    ${plainte.status === 'En attente' ? `<button onclick="resolvePlainte('${plainte.id}')"><i class="fas fa-check"></i></button>` : ''}
                </td>
            `;
            plaintesTableBody.appendChild(row);
        });
    };

    plainteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const plainte = {
            id: editPlainteId || generateUniqueId('PL'),
            rapport: plainteRapportInput.value || generateRapportNumber(),
            clientId: plainteClientIdInput.value,
            description: plainteClientInput.value,
            commande: commandePlainteInput.value,
            delai: delaiRealisationInput.value,
            pointVente: pointVentePlainteInput.value,
            responsable: nomResponsablePlainteInput.value,
            date: datePlainteInput.value,
            status: 'En attente'
        };

        if (editPlainteId) {
            plaintes = plaintes.map(p => p.id === editPlainteId ? plainte : p);
        } else {
            plaintes.push(plainte);
            rapports.push({
                id: plainte.rapport,
                type: 'Plainte',
                name: plainte.clientId,
                date: plainte.date,
                status: plainte.status
            });
        }
        saveToLocalStorage();
        renderPlaintes();
        clearForm(plainteForm);
    });

    window.editPlainte = (id) => {
        const plainte = plaintes.find(p => p.id === id);
        if (plainte) {
            editPlainteId = plainte.id;
            plainteIdInput.value = plainte.id;
            plainteRapportInput.value = plainte.rapport;
            plainteClientIdInput.value = plainte.clientId;
            plainteClientInput.value = plainte.description;
            commandePlainteInput.value = plainte.commande;
            delaiRealisationInput.value = plainte.delai;
            pointVentePlainteInput.value = plainte.pointVente;
            nomResponsablePlainteInput.value = plainte.responsable;
            datePlainteInput.value = plainte.date;
        }
    };

    window.deletePlainte = (id) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette plainte ?')) {
            plaintes = plaintes.filter(p => p.id !== id);
            saveToLocalStorage();
            renderPlaintes();
        }
    };

    window.resolvePlainte = (id) => {
        const plainte = plaintes.find(p => p.id === id);
        if (plainte) {
            plainte.status = 'Résolue';
            saveToLocalStorage();
            renderPlaintes();
        }
    };

    searchPlainteInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = plaintes.filter(plainte => 
            plainte.clientId.toLowerCase().includes(searchTerm) || 
            plainte.description.toLowerCase().includes(searchTerm)
        );
        renderPlaintes(filtered);
    });

    // Point of Sale Management
    const renderPointsDeVente = (filteredPv = pointsDeVente) => {
        pointsVenteTableBody.innerHTML = '';
        filteredPv.forEach(pv => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${pv.id}</td>
                <td>${pv.rapport}</td>
                <td>${pv.nomPv}</td>
                <td>${pv.nomBoutique}</td>
                <td>${pv.employe}</td>
                <td>${pv.adresse}</td>
                <td>${pv.phone}</td>
                <td class="actions">
                    <button onclick="editPointVente('${pv.id}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deletePointVente('${pv.id}')"><i class="fas fa-trash"></i></button>
                </td>
            `;
            pointsVenteTableBody.appendChild(row);
        });
    };

    pointVenteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pv = {
            id: editPointVenteId || generateUniqueId('PV'),
            rapport: pointVenteRapportInput.value || generateRapportNumber(),
            nomPv: pointVenteNomInput.value,
            nomBoutique: nomBoutiqueInput.value,
            employe: employePvInput.value,
            adresse: adressePvInput.value,
            phone: phonePvInput.value
        };

        if (editPointVenteId) {
            pointsDeVente = pointsDeVente.map(p => p.id === editPointVenteId ? pv : p);
        } else {
            pointsDeVente.push(pv);
            rapports.push({
                id: pv.rapport,
                type: 'Point de Vente',
                name: pv.nomPv,
                date: new Date().toISOString().split('T')[0]
            });
        }
        saveToLocalStorage();
        renderPointsDeVente();
        clearForm(pointVenteForm);
    });

    window.editPointVente = (id) => {
        const pv = pointsDeVente.find(p => p.id === id);
        if (pv) {
            editPointVenteId = pv.id;
            pointVenteIdInput.value = pv.id;
            pointVenteRapportInput.value = pv.rapport;
            pointVenteNomInput.value = pv.nomPv;
            nomBoutiqueInput.value = pv.nomBoutique;
            employePvInput.value = pv.employe;
            adressePvInput.value = pv.adresse;
            phonePvInput.value = pv.phone;
        }
    };

    window.deletePointVente = (id) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce point de vente ?')) {
            pointsDeVente = pointsDeVente.filter(p => p.id !== id);
            saveToLocalStorage();
            renderPointsDeVente();
        }
    };

    searchPointVenteInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = pointsDeVente.filter(pv => 
            pv.nomPv.toLowerCase().includes(searchTerm) || 
            pv.nomBoutique.toLowerCase().includes(searchTerm) ||
            pv.employe.toLowerCase().includes(searchTerm)
        );
        renderPointsDeVente(filtered);
    });

    // Order Management
    const renderCommandes = (filteredCommandes = commandes) => {
        commandesTableBody.innerHTML = '';
        filteredCommandes.forEach(commande => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${commande.id}</td>
                <td>${commande.rapport}</td>
                <td>${commande.clientId}</td>
                <td>${commande.produit}</td>
                <td>${commande.quantite}</td>
                <td>${commande.prix}</td>
                <td>${commande.montant}</td>
                <td>${commande.date}</td>
                <td><span class="status ${commande.status.toLowerCase().replace(' ', '-')}">${commande.status}</span></td>
                <td>${commande.responsable}</td>
                <td>${commande.datetime}</td>
                <td class="actions">
                    <button onclick="editCommande('${commande.id}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteCommande('${commande.id}')"><i class="fas fa-trash"></i></button>
                    ${commande.status === 'En attente' ? `<button onclick="processCommande('${commande.id}')"><i class="fas fa-check"></i></button>` : ''}
                </td>
            `;
            commandesTableBody.appendChild(row);
        });
    };

    const renderCommandesTraitees = (filteredCommandes = commandesTraitees) => {
        commandesTraiteesTableBody.innerHTML = '';
        filteredCommandes.forEach(commande => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${commande.id}</td>
                <td>${commande.clientId}</td>
                <td>${commande.date}</td>
                <td>${commande.dateTraitement}</td>
            `;
            commandesTraiteesTableBody.appendChild(row);
        });
    };

    const calculateMontant = () => {
        const quantite = parseFloat(quantiteFournirInput.value);
        const prix = parseFloat(prixUnitaireInput.value);
        if (!isNaN(quantite) && !isNaN(prix)) {
            montantProduitInput.value = (quantite * prix).toFixed(2);
        } else {
            montantProduitInput.value = '';
        }
    };
    quantiteFournirInput.addEventListener('input', calculateMontant);
    prixUnitaireInput.addEventListener('input', calculateMontant);

    commandeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const commande = {
            id: editCommandeId || generateUniqueId('CMD'),
            rapport: commandeRapportInput.value || generateRapportNumber(),
            clientId: commandeClientIdInput.value,
            produit: produitFournirInput.value,
            quantite: quantiteFournirInput.value,
            prix: prixUnitaireInput.value,
            montant: montantProduitInput.value,
            date: dateCommandeInput.value,
            status: statutCommandeSelect.value,
            responsable: responsableCommandeInput.value,
            datetime: datetimeCommandeInput.value || new Date().toLocaleString('fr-FR')
        };

        if (editCommandeId) {
            commandes = commandes.map(c => c.id === editCommandeId ? commande : c);
        } else {
            commandes.push(commande);
            rapports.push({
                id: commande.rapport,
                type: 'Commande',
                name: commande.clientId,
                date: commande.date,
                status: commande.status,
                montant: commande.montant
            });
        }
        saveToLocalStorage();
        renderCommandes();
        clearForm(commandeForm);
    });

    window.editCommande = (id) => {
        const commande = commandes.find(c => c.id === id);
        if (commande) {
            editCommandeId = commande.id;
            commandeIdInput.value = commande.id;
            commandeRapportInput.value = commande.rapport;
            commandeClientIdInput.value = commande.clientId;
            produitFournirInput.value = commande.produit;
            quantiteFournirInput.value = commande.quantite;
            prixUnitaireInput.value = commande.prix;
            montantProduitInput.value = commande.montant;
            dateCommandeInput.value = commande.date;
            statutCommandeSelect.value = commande.status;
            responsableCommandeInput.value = commande.responsable;
            datetimeCommandeInput.value = commande.datetime;
        }
    };

    window.deleteCommande = (id) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) {
            commandes = commandes.filter(c => c.id !== id);
            saveToLocalStorage();
            renderCommandes();
        }
    };

    window.processCommande = (id) => {
        const commande = commandes.find(c => c.id === id);
        if (commande) {
            commande.status = 'Réalisée';
            const rapport = rapports.find(r => r.id === commande.rapport);
            if (rapport) rapport.status = 'Réalisée';
            
            commandesTraitees.push({
                id: commande.id,
                clientId: commande.clientId,
                date: commande.date,
                dateTraitement: new Date().toISOString().split('T')[0]
            });
            commandes = commandes.filter(c => c.id !== id);
            saveToLocalStorage();
            renderCommandes();
            renderCommandesTraitees();
        }
    };

    searchCommandeInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = commandes.filter(commande => 
            commande.clientId.toLowerCase().includes(searchTerm) ||
            commande.produit.toLowerCase().includes(searchTerm)
        );
        renderCommandes(filtered);
    });

    // General Search
    searchButton.addEventListener('click', (e) => {
        e.preventDefault();
        const rapport = searchRapportInput.value.toLowerCase();
        const nom = searchNomInput.value.toLowerCase();
        const pv = searchPVInput.value.toLowerCase();
        const monthYear = searchMonthYearInput.value;

        const filteredResults = rapports.filter(r => {
            const matchesRapport = rapport ? r.id.toLowerCase().includes(rapport) : true;
            const matchesNom = nom ? r.name.toLowerCase().includes(nom) : true;
            const matchesPV = pv ? (r.type === 'Plainte' || r.type === 'Commande') && r.pointVente.toLowerCase().includes(pv) : true;
            const matchesMonthYear = monthYear ? r.date.startsWith(monthYear) : true;
            return matchesRapport && matchesNom && matchesPV && matchesMonthYear;
        });

        searchResultsTableBody.innerHTML = '';
        filteredResults.forEach(result => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${result.id}</td>
                <td>${result.name}</td>
                <td>${result.date}</td>
                <td>${result.type}</td>
                <td>${result.status || 'N/A'}</td>
            `;
            searchResultsTableBody.appendChild(row);
        });
    });

    // Initial render
    renderClients();
    renderPlaintes();
    renderPointsDeVente();
    renderCommandes();
    renderCommandesTraitees();
    updateDashboard();
});




//CODE DE PROTECTION



// Définis le mot de passe requis
const motDePasseRequis = '00C1';

// Demande à l'utilisateur d'entrer le mot de passe
let motDePasseSaisi = prompt('Veuillez entrer le mot de passe pour accéder à l\'application.');

// Vérifie si le mot de passe saisi est correct
if (motDePasseSaisi === motDePasseRequis) {
  // Le mot de passe est correct, tu peux continuer
  alert('Accès accordé !');
  // Ici, tu peux mettre tout le code de ton application
  // Par exemple, afficher le contenu de la page
} else {
  // Le mot de passe est incorrect
  alert('Mot de passe incorrect. Accès refusé !');
  // Tu peux rediriger l'utilisateur ou cacher le contenu
  window.location.href = ''; // Exemple de redirection
}
