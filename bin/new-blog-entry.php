<?php
// Usage: php bin/new-blog-entry.php "07/11/25" "30H"

$date = $argv[1] ?? date('d/m/y');
$hours = $argv[2] ?? '0H';

// Convertir la date fournie au bon format : "07/11/25" en "2025-11-07"
if (isset($argv[1])) {
    // Parser la date au format "dd/mm/yy"
    $parts = explode('/', $date);
    if (count($parts) === 3) {
        $day = str_pad($parts[0], 2, '0', STR_PAD_LEFT);
        $month = str_pad($parts[1], 2, '0', STR_PAD_LEFT);
        $year = '20' . $parts[2]; // Ajouter "20" devant l'année
        $filename = "$year-$month-$day";
    } else {
        die("❌ Format de date invalide. Utilisez : dd/mm/yy (ex: 07/11/25)\n");
    }
} else {
    // Si pas de date fournie, utiliser aujourd'hui
    $filename = date('Y-m-d');
}

$template = <<<YAML
date: "$date"
hours: "$hours"

sections:
    dev:
        title: "Développement du jeu"
        items:
            - Ajoutez votre contenu ici
        images:
            -   path: "images/blog/date/fichier.png"
                alt: Image alternative

    web:
        title: "Site web"
        items:
            - Ajoutez votre contenu ici
        images:
            -   path: "images/blog/date/fichier.png
                alt: Image alternative

    art:
        title: "Graphisme"
        items:
            - Ajoutez votre contenu ici
        images:
            -   path: "images/blog/date/fichier.png"
                alt: Image alternative
YAML;

$filepath = "templates/blog/entries/$filename.yaml";

// Vérifier si le fichier existe déjà
if (file_exists($filepath)) {
    die("❌ Le fichier $filename.yaml existe déjà !\n");
}

file_put_contents($filepath, $template);

// Donner les bonnes permissions (lecture + écriture pour tous en dev)
chmod($filepath, 0644);

echo "✅ Nouvelle entrée créée : $filename.yaml\n";
