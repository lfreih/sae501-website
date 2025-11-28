<?php

namespace App\Controller;

use App\Repository\ScoreRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class ScoresController extends AbstractController
{
    #[Route('/scores', name: 'app_records')]
    public function index(ScoreRepository $scoreRepository): Response
    {
        $weekStart = new \DateTimeImmutable('-7 days');
        $weekStart = $weekStart->setTime(0, 0, 0); // Minuit


        $allScoresSolo = $scoreRepository->findBy(
            ['type' => 'solo'],
            ['gain' => 'DESC'],
            10
        );

        $allScoresDuo = $scoreRepository->findBy(
            ['type' => 'duo'],
            ['gain' => 'DESC'],
            10
        );

        $weeklyScoresSolo = $scoreRepository->createQueryBuilder('s')
            ->where('s.type = :mode')
            ->andWhere('s.madeAt >= :weekStart')
            ->setParameter('mode', 'solo')
            ->setParameter('weekStart', $weekStart)
            ->orderBy('s.gain', 'DESC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult();

        $weeklyScoresDuo = $scoreRepository->createQueryBuilder('s')
            ->where('s.type = :mode')
            ->andWhere('s.madeAt >= :weekStart')
            ->setParameter('mode', 'duo')
            ->setParameter('weekStart', $weekStart)
            ->orderBy('s.gain', 'DESC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult();


        return $this->render('scores/index.html.twig', [
            'allSolo' => $allScoresSolo,
            'allDuo' => $allScoresDuo,
            'weeklySolo' => $weeklyScoresSolo,
            'weeklyDuo' => $weeklyScoresDuo,
        ]);
    }



}
