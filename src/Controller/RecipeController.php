<?php

namespace App\Controller;

use App\Entity\Recipe;
use App\Form\RecipeType;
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

            // Nettoyer les couleurs : si color2 est vide, vider aussi color3 et color4
            if (!$recipe->getColor2()) {
                $recipe->setColor2(null);
                $recipe->setColor3(null);
                $recipe->setColor4(null);
            } elseif (!$recipe->getColor3()) {
                $recipe->setColor3(null);
                $recipe->setColor4(null);
            } elseif (!$recipe->getColor4()) {
                $recipe->setColor4(null);
            }

            $recipe->calculateDifficulty(); // Calculer la difficulté
            $recipe->setCreatedAt(new \DateTimeImmutable()); // Définir la date de création

//            dump($form);
//            dd($recipe);

            // Persister et enregistrer en base
            $em->persist($recipe);
            $em->flush();

            $this->addFlash('success', 'Cocktail créé avec succès !');

            // Redirection après succès
            return $this->redirectToRoute('app_recipe_new', ['created' => 1]);
        }

        return $this->render('cocktail_creator/index.html.twig', [
            'form' => $form,
        ]);
    }
}
