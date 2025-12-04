<?php
// Usage: php bin/new-blog-entry.php "07/11/25" "30H"

$date = $argv[1] ?? date('d/m/y');
$hours = $argv[2] ?? '0H';
$filename = str_replace('/', '-', date('Y-m-d'));

$template = <<<YAML
date: "$date"
hours: "$hours"

sections:
  dev:
    title: "Développement du jeu"
    items:
      - "Ajoutez votre contenu ici"

  web:
    title: "Site web"
    items:
      - "Ajoutez votre contenu ici"

  art:
    title: "Graphisme"
    items:
      - "Ajoutez votre contenu ici"
YAML;

file_put_contents("templates/blog/entries/$filename.yaml", $template);
echo "✅ Nouvelle entrée créée : $filename.yaml\n";
