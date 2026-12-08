import { Selector } from 'testcafe';

fixture('Use case : saisie du nom et affichage en majuscules')
    .page('http://localhost:8000/index.php');

const champNom   = Selector('#nom');
const boutonSave = Selector('#enregistrer');
const resultat   = Selector('#resultat');

test('Le nom saisi est affiché en majuscules sur la page suivante', async t => {
    await t
        .typeText(champNom, 'enzo')
        .click(boutonSave)
        // on est bien sur la deuxième page
        .expect(Selector('h1').innerText).eql('Bonjour')
        // le nom est affiché en MAJUSCULES
        .expect(resultat.innerText).eql('ENZO');
});

test('Un nom avec majuscules, minuscules et espaces', async t => {
    await t
        .typeText(champNom, '  Jean Dupont ')
        .click(boutonSave)
        .expect(resultat.innerText).eql('JEAN DUPONT');
});

test('Les accents sont aussi mis en majuscules', async t => {
    await t
        .typeText(champNom, 'éloïse')
        .click(boutonSave)
        .expect(resultat.innerText).eql('ÉLOÏSE');
});

test('Le formulaire ne s\'envoie pas si le champ est vide', async t => {
    await t
        .click(boutonSave)
        // on reste sur la page du formulaire
        .expect(champNom.exists).ok()
        .expect(resultat.exists).notOk();
});
