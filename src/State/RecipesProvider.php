<?php

namespace App\State;

use ApiPlatform\State\ProviderInterface;
use ApiPlatform\Metadata\Operation;
use App\Repository\RecipeRepository;
use Symfony\Component\HttpFoundation\JsonResponse;

class RecipesProvider implements ProviderInterface
{

    public function __construct(
        private RecipeRepository $recipeRepository
    ) {}

    public function provide(Operation $operation, array $uriVariables = [], array $context = []): object|array
    {

        //récupère reponse json qui contient les recettes les + récentes :
        //       8 recettes niveau 1
        //       10 recettes niveau 2
        //       16 recettes niveau 3
        //       20 recettes niveau 4

        $recipesByLevel = [
            'level_1' => $this->recipeRepository->findBy(
                ['difficulty' => 1],
                ['createdAt' => 'DESC'],
                8
            ),
            'level_2' => $this->recipeRepository->findBy(
                ['difficulty' => 2],
                ['createdAt' => 'DESC'],
                10
            ),
            'level_3' => $this->recipeRepository->findBy(
                ['difficulty' => 3],
                ['createdAt' => 'DESC'],
                16
            ),
            'level_4' => $this->recipeRepository->findBy(
                ['difficulty' => 4],
                ['createdAt' => 'DESC'],
                20
            ),
        ];

        $allRecipes = array_merge(
            $recipesByLevel['level_1'],
            $recipesByLevel['level_2'],
            $recipesByLevel['level_3'],
            $recipesByLevel['level_4']
        );

        return $allRecipes;

//        return [
//            'level_1' => $this->recipeRepository->findBy(
//                ['difficulty' => 1],
//                ['createdAt' => 'DESC'],
//                8
//            ),
//            'level_2' => $this->recipeRepository->findBy(
//                ['difficulty' => 2],
//                ['createdAt' => 'DESC'],
//                10
//            ),
//            'level_3' => $this->recipeRepository->findBy(
//                ['difficulty' => 3],
//                ['createdAt' => 'DESC'],
//                16
//            ),
//            'level_4' => $this->recipeRepository->findBy(
//                ['difficulty' => 4],
//                ['createdAt' => 'DESC'],
//                20
//            ),
//        ];
    }
}
