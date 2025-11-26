<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class CocktailCreatorController extends AbstractController
{
    #[Route('/cocktail-creator', name: 'app_cocktail_creator')]
    public function index(): Response
    {
        return $this->render('cocktail_creator/index.html.twig', [
            'controller_name' => 'CocktailCreatorController',
        ]);
    }
}
