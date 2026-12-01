// Aide à la saisie : bloque les caractères et les longueurs incorrects.
// Les mêmes règles sont revérifiées côté serveur (app/Validation.php et app/PreAdmission.php).

function nettoyer(id, regle) {
    const champ = document.getElementById(id);
    if (champ.readOnly) return; // patient déjà inscrit : on ne touche pas à ses informations
    champ.addEventListener('input', () => {
        const propre = regle(champ.value);
        if (propre === champ.value) return;
        // On garde le curseur au bon endroit quand un caractère est retiré
        const position = regle(champ.value.slice(0, champ.selectionStart)).length;
        champ.value = propre;
        champ.setSelectionRange(position, position);
    });
}

// N° de sécu : 15 caractères (chiffres, ou A/B pour la Corse), sans les espaces
nettoyer('num_secu', v => v.toUpperCase().replace(/[^0-9AB]/g, '').slice(0, 15));

// Collage d'un n° avec espaces : on les retire avant que maxlength ne coupe le texte
document.getElementById('num_secu').addEventListener('paste', e => {
    e.preventDefault();
    const c = e.target;
    const colle = e.clipboardData.getData('text').toUpperCase().replace(/[^0-9AB]/g, '');
    c.setRangeText(colle, c.selectionStart, c.selectionEnd, 'end');
    c.value = c.value.slice(0, 15);
});

// Téléphone : 10 chiffres en France ; avec un + devant : numéro international, 15 chiffres max
function telephone(v) {
    const chiffres = v.replace(/\D/g, '');
    return v.trim().startsWith('+') ? '+' + chiffres.slice(0, 15) : chiffres.slice(0, 10);
}
nettoyer('telephone', telephone);
nettoyer('pc_telephone', telephone);

// Dates : JJ/MM/AAAA, 10 caractères
const date = v => v.replace(/[^0-9/]/g, '').slice(0, 10);
nettoyer('date_naissance', date);
nettoyer('date_entree', date);
