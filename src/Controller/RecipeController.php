<?php

namespace App\Controller;

use App\Entity\Color;
use App\Entity\Recipe;
use App\Form\RecipeType;
use App\Repository\RecipeRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class RecipeController extends AbstractController
{
    #[Route('/cocktail', name: 'app_recipe_new')]
    public function index(Request $request, EntityManagerInterface $em): Response
    {
        $recipe = new Recipe(); // Créer une nouvelle instance
        $form = $this->createForm(RecipeType::class,$recipe); // Créer le formulaire
        $form->handleRequest($request); // Traiter la requête

        // Vérifier si le formulaire est soumis et valide
        if ($form->isSubmitted() && $form->isValid()) {

//            Calculer la difficulté

            dd($recipe);
//        $em->persist($recipe);
//        $em->flush();
        $this->addFlash('success', 'Cocktail crée avec succès !');
        }


        // Récupérer les données pour les selects
//        $toppings = $em->getRepository(Topping::class)->findAll();
//        $colors = $em->getRepository(Color::class)->findAll();


        return $this->render('cocktail_creator/index.html.twig', [
            'form' => $form,
        ]);
    }
}
