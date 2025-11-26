<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\GetCollection;
use ApiPlatform\Metadata\Post;
use App\Repository\ScoreRepository;
use App\State\ScoresProvider;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: ScoreRepository::class)]
#[ApiResource(
    operations: [
        new GetCollection(
            uriTemplate: '/scores/{type}',
            uriVariables: ['type'],
            requirements: ['type' => 'solo|duo'],
            provider: ScoresProvider::class
        )
    ]
)]
#[Post]
class Score
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    public ?int $id = null;

    #[ORM\Column(length: 3)]
    public ?string $player = null;

    #[ORM\Column(length: 4)]
    #[Assert\Choice(choices: ['solo', 'duo'], message: 'Le type doit être "solo" ou "duo".')]
    public ?string $type = null;

    #[ORM\Column]
    public ?int $gain = null;

    #[ORM\Column]
    public ?\DateTimeImmutable $madeAt = null;

}
