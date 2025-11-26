<?php

namespace App\Controller;

use App\Repository\ScoreRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class RecordsController extends AbstractController
{
    #[Route('/records', name: 'app_records')]
    public function index(ScoreRepository $scoreRepository): Response
    {
        $weekStart = new \DateTimeImmutable('-7 days');
        $weekStart = $weekStart->setTime(0, 0, 0); // Minuit


        $globalRecordsSolo = $scoreRepository->findBy(
            ['type' => 'solo'],
            ['gain' => 'DESC'],
            10
        );

        $globalRecordsDuo = $scoreRepository->findBy(
            ['type' => 'duo'],
            ['gain' => 'DESC'],
            10
        );

        $weeklyRecordsSolo = $scoreRepository->createQueryBuilder('s')
            ->where('s.type = :mode')
            ->andWhere('s.madeAt >= :weekStart')
            ->setParameter('mode', 'solo')
            ->setParameter('weekStart', $weekStart)
            ->orderBy('s.gain', 'DESC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult();

        $weeklyRecordsDuo = $scoreRepository->createQueryBuilder('s')
            ->where('s.type = :mode')
            ->andWhere('s.madeAt >= :weekStart')
            ->setParameter('mode', 'duo')
            ->setParameter('weekStart', $weekStart)
            ->orderBy('s.gain', 'DESC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult();


        return $this->render('records/index.html.twig', [
            'globalRecordsSolo' => $globalRecordsSolo,
            'globalRecordsDuo' => $globalRecordsDuo,
            'weeklyRecordsSolo' => $weeklyRecordsSolo,
            'weeklyRecordsDuo' => $weeklyRecordsDuo,
        ]);
    }



}
