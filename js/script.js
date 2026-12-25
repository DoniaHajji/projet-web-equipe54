// ============================================
// Rosée Bio - JavaScript du projet pédagogique
// ============================================

// 1. PANIER : cette partie fonctionne sur les pages qui affichent des produits.
let cart = JSON.parse(localStorage.getItem("roseeCart")) || [];
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const cartMessage = document.getElementById("cart-message");

 
function updateCart() {
    let total = 0;
    let count = 0;

    cart.forEach(function(product) {
        total += product.price * product.quantity;
        count += product.quantity;
    });

    // Mettre à jour le nombre de produits
    if (cartCount) {
        cartCount.textContent = count;
    }

    // Sauvegarder le panier
    localStorage.setItem("roseeCart", JSON.stringify(cart));

    // Afficher le contenu du panier uniquement
    // sur les pages qui possèdent cart-items
    if (cartItems) {
        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerHTML =
                '<p class="empty-state">Votre panier est vide.</p>';
        }

        cart.forEach(function(product, index) {
            const subtotal = product.price * product.quantity;

            const row = document.createElement("div");
            row.className = "cart-item";

            row.innerHTML = `
                <div>
                    <h3>${product.name}</h3>
                    <p>${product.price} TND × ${product.quantity}</p>
                </div>
                <strong>${subtotal} TND</strong>
                <div class="quantity-controls">
                    <button class="quantity-btn minus-btn"
                        data-index="${index}" type="button">−</button>
                    <span>${product.quantity}</span>
                    <button class="quantity-btn plus-btn"
                        data-index="${index}" type="button">+</button>
                </div>
                <button class="remove-btn"
                    data-index="${index}" type="button">Supprimer</button>
            `;

            cartItems.appendChild(row);
        });
    }

    if (cartTotal) {
        cartTotal.textContent = total;
    }
}

document.addEventListener("click", function(event) {
    const button = event.target;
    if (button.classList.contains("add-to-cart")) {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        const found = cart.find(function(item) { return item.name === name; });
        if (found) found.quantity++;
        else cart.push({ name: name, price: price, quantity: 1 });
        updateCart();
        if (cartMessage) cartMessage.textContent = name + " ajouté au panier.";
    }
});

if (cartItems) {
    cartItems.addEventListener("click", function(event) {
        const button = event.target;
        if (!button.classList.contains("plus-btn") && !button.classList.contains("minus-btn") && !button.classList.contains("remove-btn")) return;
        const index = Number(button.dataset.index);
        if (!cart[index]) return;
        if (button.classList.contains("plus-btn")) cart[index].quantity++;
        else if (button.classList.contains("minus-btn")) {
            cart[index].quantity--;
            if (cart[index].quantity <= 0) cart.splice(index, 1);
        } else if (button.classList.contains("remove-btn")) {
            cart[index].quantity--;
            if (cart[index].quantity <= 0) cart.splice(index, 1);
        }
        updateCart();
    });
}
const clearButton = document.getElementById("clear-cart");
if (clearButton) clearButton.addEventListener("click", function() {
    cart = [];
    updateCart();
    if (cartMessage) cartMessage.textContent = "Le panier a été vidé.";
});
updateCart();

// 2. FORMULAIRE CONTACT : fonctions de validation demandées dans le cahier des charges.
const formulaire = document.getElementById("formContact");
function afficherErreur(id, message, champId) {
    document.getElementById(id).textContent = message;
    if (champId) {
        const champ = document.getElementById(champId);
        champ.classList.toggle("invalid", message !== "");
        champ.classList.toggle("valid", message === "");
    }
}
function verifierNom() {
    const valeur = document.getElementById("nom").value.trim();
    const ok = valeur.length >= 3 && /^[A-Za-zÀ-ÿ' -]+$/.test(valeur);
    afficherErreur("erreurNom", ok ? "" : "Le nom doit contenir au moins 3 lettres.", "nom");
    return ok;
}
function verifierPrenom() {
    const valeur = document.getElementById("prenom").value.trim();
    const ok = valeur.length >= 3 && /^[A-Za-zÀ-ÿ' -]+$/.test(valeur);
    afficherErreur("erreurPrenom", ok ? "" : "Le prénom doit contenir au moins 3 lettres.", "prenom");
    return ok;
}
function verifierEmail() {
    const email = document.getElementById("email").value.trim();
    const arobase = email.indexOf("@");
    const point = email.lastIndexOf(".");
    const ok = arobase > 0 && point > arobase + 1 && point < email.length - 1;
    afficherErreur("erreurEmail", ok ? "" : "Adresse e-mail invalide (exemple@site.com).", "email");
    return ok;
}
function verifierTelephone() {
    const telephone = document.getElementById("telephone").value.trim();
    const ok = /^[0-9]{8}$/.test(telephone);
    afficherErreur("erreurTelephone", ok ? "" : "Le téléphone doit contenir exactement 8 chiffres.", "telephone");
    return ok;
}
function verifierDate() {
    const valeur = document.getElementById("dateNaissance").value;
    const ok = valeur !== "" && new Date(valeur + "T00:00:00") <= new Date();
    afficherErreur("erreurDate", ok ? "" : "Saisissez une date valide qui n'est pas dans le futur.", "dateNaissance");
    return ok;
}
function verifierGenre() {
    const choix = document.getElementsByName("genre");
    let ok = false;
    for (let i = 0; i < choix.length; i++) if (choix[i].checked) ok = true;
    document.getElementById("erreurGenre").textContent = ok ? "" : "Choisissez une option.";
    return ok;
}
function verifierInterets() {
    const choix = document.getElementsByName("interets");
    let ok = false;
    for (let i = 0; i < choix.length; i++) if (choix[i].checked) ok = true;
    document.getElementById("erreurInterets").textContent = ok ? "" : "Choisissez au moins un centre d'intérêt.";
    return ok;
}
function verifierMessage() {
    const message = document.getElementById("message").value.trim();
    const ok = message.length >= 10 && message.length <= 300;
    afficherErreur("erreurMessage", ok ? "" : "Le message doit contenir entre 10 et 300 caractères.", "message");
    return ok;
}
function validerFormulaire(event) {
    event.preventDefault();
    // L'opérateur & exécute toutes les vérifications pour afficher toutes les erreurs.
    const ok = verifierNom() & verifierPrenom() & verifierEmail() & verifierTelephone() & verifierDate() & verifierGenre() & verifierInterets() & verifierMessage();
    if (ok) {
        afficherDansTableau();
        document.getElementById("form-status").textContent = "Formulaire validé : votre réponse apparaît dans le tableau.";
        viderFormulaire();
    } else {
        document.getElementById("form-status").textContent = "Veuillez corriger les champs indiqués.";
    }
}
function afficherDansTableau() {
    const tableau = document.getElementById("resultats-body");
    const ligne = tableau.insertRow(-1);
    const genreChoisi = document.getElementsByName("genre");
    const interetsChoisis = document.getElementsByName("interets");
    let genre = "";
    let interets = [];
    for (let i = 0; i < genreChoisi.length; i++) if (genreChoisi[i].checked) genre = genreChoisi[i].value;
    for (let i = 0; i < interetsChoisis.length; i++) if (interetsChoisis[i].checked) interets.push(interetsChoisis[i].value);
    const valeurs = ["nom", "prenom", "email", "telephone", "dateNaissance"];
    for (let i = 0; i < valeurs.length; i++) ligne.insertCell(-1).textContent = document.getElementById(valeurs[i]).value.trim();
    ligne.insertCell(-1).textContent = genre;
    ligne.insertCell(-1).textContent = interets.join(", ");
    ligne.insertCell(-1).textContent = document.getElementById("satisfaction").value || "—";
    ligne.insertCell(-1).textContent = document.getElementById("sujet").value;
    ligne.insertCell(-1).textContent = document.getElementById("message").value.trim();
    const celluleAction = ligne.insertCell(-1);
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "delete-row";
    bouton.textContent = "Supprimer";
    bouton.addEventListener("click", supprimerLigne);
    celluleAction.appendChild(bouton);
}
function viderFormulaire() {
    formulaire.reset();
    const champs = ["nom", "prenom", "email", "telephone", "dateNaissance", "message"];
    for (let i = 0; i < champs.length; i++) document.getElementById(champs[i]).classList.remove("valid", "invalid");
    const erreurs = ["erreurNom", "erreurPrenom", "erreurEmail", "erreurTelephone", "erreurDate", "erreurGenre", "erreurInterets", "erreurMessage"];
    for (let i = 0; i < erreurs.length; i++) document.getElementById(erreurs[i]).textContent = "";
}
function supprimerLigne(event) {
    const ligne = event.currentTarget.parentNode.parentNode;
    ligne.parentNode.removeChild(ligne);
}
if (formulaire) formulaire.addEventListener("submit", validerFormulaire);

// 3. PAGE CHECKOUT : récapitulatif et confirmation fictive, sans paiement réel.
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutForm = document.getElementById("checkout-form");
function afficherCommande() {
    if (!checkoutItems) return;
    checkoutItems.innerHTML = "";
    let total = 0;
    if (cart.length === 0) checkoutItems.textContent = "Votre panier est vide.";
    cart.forEach(function(product) {
        const sousTotal = product.price * product.quantity;
        total += sousTotal;
        const ligne = document.createElement("p");
        ligne.className = "checkout-product";
        ligne.textContent = product.name + " × " + product.quantity + " — " + sousTotal + " TND";
        checkoutItems.appendChild(ligne);
    });
    checkoutTotal.textContent = total;
}
if (checkoutForm) checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (cart.length === 0) {
        document.getElementById("order-message").textContent = "Votre panier est vide. Ajoutez d'abord un produit.";
        return;
    }
    const nomClient = document.getElementById("customer-name").value.trim();
    document.getElementById("order-message").textContent = "Merci " + nomClient + " ! Votre commande de démonstration est confirmée.";
    cart = [];
    localStorage.removeItem("roseeCart");
    afficherCommande();
    updateCart();
    checkoutForm.reset();
});
afficherCommande();
