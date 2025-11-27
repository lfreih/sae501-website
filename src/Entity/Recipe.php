<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\GetCollection;
use App\Repository\RecipeRepository;
use App\State\RecipesProvider;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: RecipeRepository::class)]
#[ApiResource(
    operations: [
        new GetCollection(
            uriTemplate: '/recipes',
            provider: RecipesProvider::class
        )
    ]
)]
class Recipe
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?Glass $glass = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?Topping $topping = null;

    #[ORM\Column]
    private ?int $difficulty = null;

    #[ORM\Column]
    private ?\DateTimeImmutable $createdAt = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?Color $color1 = null;

    #[ORM\ManyToOne]
    private ?Color $color2 = null;

    #[ORM\ManyToOne]
    private ?Color $color3 = null;

    #[ORM\ManyToOne]
    private ?Color $color4 = null;

    public function calculateDifficulty(): void
    {
//        $count = 1;
//        if ($this->color2) $count++;
//        if ($this->color3) $count++;
//        if ($this->color4) $count++;
//
//        $this->difficulty = $count;

        $colors = array_filter([$this->color1, $this->color2, $this->color3, $this->color4]);
        $colors = array_values($colors); // réindexe le tableau

        $alternances = 1; // la première couleur compte
        for ($i = 1; $i < count($colors); $i++) {
            if ($colors[$i] !== $colors[$i - 1]) {
                $alternances++;
            }
        }

        $this->difficulty = $alternances;
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getGlass(): ?Glass
    {
        return $this->glass;
    }

    public function setGlass(?Glass $glass): static
    {
        $this->glass = $glass;

        return $this;
    }

    public function getTopping(): ?Topping
    {
        return $this->topping;
    }

    public function setTopping(?Topping $topping): static
    {
        $this->topping = $topping;

        return $this;
    }

    public function getDifficulty(): ?int
    {
        return $this->difficulty;
    }

    public function setDifficulty(int $difficulty): static
    {
        $this->difficulty = $difficulty;

        return $this;
    }

    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTimeImmutable $createdAt): static
    {
        $this->createdAt = $createdAt;

        return $this;
    }

    public function getColor1(): ?Color
    {
        return $this->color1;
    }

    public function setColor1(?Color $color1): static
    {
        $this->color1 = $color1;

        return $this;
    }

    public function getColor2(): ?Color
    {
        return $this->color2;
    }

    public function setColor2(?Color $color2): static
    {
        $this->color2 = $color2;

        return $this;
    }

    public function getColor3(): ?Color
    {
        return $this->color3;
    }

    public function setColor3(?Color $color3): static
    {
        $this->color3 = $color3;

        return $this;
    }

    public function getColor4(): ?Color
    {
        return $this->color4;
    }

    public function setColor4(?Color $color4): static
    {
        $this->color4 = $color4;

        return $this;
    }
}
