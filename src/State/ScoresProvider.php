<?php

namespace App\State;

use ApiPlatform\State\ProviderInterface;
use ApiPlatform\Metadata\Operation;
use App\Repository\ScoreRepository;

class ScoresProvider implements ProviderInterface
{

    public function __construct(
        private ScoreRepository $scoreRepository
    ) {}

    public function provide(Operation $operation, array $uriVariables = [], array $context = []): object|array
    {
        $type = $uriVariables['type'] ?? null;

        return $this->scoreRepository->findBy(
            ['type' =>  $type],
            ['gain' => 'DESC'],
            10
        );
    }
}
