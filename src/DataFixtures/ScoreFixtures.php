<?php

namespace App\DataFixtures;

use App\Factory\ScoreFactory;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class ScoreFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
//        ScoreFactory::createMany(50); // Créer 50 scores aléatoires

//        ScoreFactory::createOne([
//            'player' => 'BOB',
//            'type' => 'solo',
//            'gain' => 9999,
//        ]); // Créer un score spécifique

//        ScoreFactory::new()
//            ->solo()
//            ->highScore()
//            ->createOne(['player' => 'TOP']); // Créer un score spécifique avec les méthodes

//        ScoreFactory::new()->duo()->createMany(10, function() {
//            return [
//                'gain' => fake()->numberBetween(7000, 10000),
//            ];
//        });

        ScoreFactory::new()->solo()->highScore()->createMany(12); // Top scores solo
        ScoreFactory::new()->duo()->highScore()->createMany(12); // Top scores duo
        ScoreFactory::new()->solo()->highScore()->recent()->createMany(12); // Top scores solo semaine
        ScoreFactory::new()->duo()->highScore()->recent()->createMany(12); // Top scores duo semaine
    }
}
