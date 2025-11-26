<?php

namespace App\Factory;

use App\Entity\Score;
use Zenstruck\Foundry\Persistence\PersistentProxyObjectFactory;

/**
 * @extends PersistentProxyObjectFactory<Score>
 */
final class ScoreFactory extends PersistentProxyObjectFactory
{
    public static function class(): string
    {
        return Score::class;
    }

    protected function defaults(): array
    {
        return [
            'player' => self::faker()->lexify('???'), // 3 lettres aléatoires
            'type' => self::faker()->randomElement(['solo', 'duo']),
            'gain' => self::faker()->numberBetween(0, 10000),
            'madeAt' => \DateTimeImmutable::createFromMutable(
                self::faker()->dateTimeBetween('-28 days', 'now')
            ),
        ];
    }

    // Créer un score de type solo
    public function solo(): self
    {
        return $this->with(['type' => 'solo']);
    }

    // Créer un score de type duo
    public function duo(): self
    {
        return $this->with(['type' => 'duo']);
    }

    // Créer un score élevé
    public function highScore(): self
    {
        return $this->with([
            'gain' => self::faker()->numberBetween(8000, 10000)
        ]);
    }

    // Créer un score récent
    public function recent(): self
    {
        $now = new \DateTimeImmutable();
        $weekStart = (new \DateTimeImmutable('-7 days'))->setTime(0, 0, 0);

        return $this->with([
            'madeAt' => \DateTimeImmutable::createFromMutable(
                self::faker()->dateTimeBetween($weekStart, $now)
            )
        ]);
    }

    protected function initialize(): static
    {
        return $this
            // ->afterInstantiate(function(Score $score): void {})
            ;
    }
}
