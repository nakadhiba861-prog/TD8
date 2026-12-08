<?php
// Récupère le nom envoyé par le formulaire et le passe en MAJUSCULES
// (mb_strtoupper gère aussi les accents : "éloïse" -> "ÉLOÏSE").
$nom = mb_strtoupper(trim($_POST['nom'] ?? ''), 'UTF-8');
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Résultat</title>
</head>
<body>
    <h1>Bonjour</h1>
    <p id="resultat"><?= htmlspecialchars($nom, ENT_QUOTES, 'UTF-8') ?></p>
    <a href="index.php">Retour</a>
</body>
</html>
