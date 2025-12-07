<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Yaml\Yaml;

final class BlogController extends AbstractController
{
    #[Route('/blog', name: 'app_blog')]
    public function index(): Response
    {
        $entriesPath = $this->getParameter('kernel.project_dir') . '/templates/blog/entries';
        $entries = [];

        // Lire tous les fichiers YAML du dossier entries
        $files = glob($entriesPath . '/*.yaml');

        // Trier par date décroissante (plus récent en premier)
        rsort($files);

        foreach ($files as $file) {
            $entries[] = Yaml::parseFile($file);
        }

        return $this->render('blog/index.html.twig', [
            'entries' => $entries,
        ]);
    }
}
