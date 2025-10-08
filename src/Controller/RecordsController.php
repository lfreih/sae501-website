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
        $globalRecordsSolo = $scoreRepository->findAll();
        $globalRecordsDuo = $scoreRepository->findAll();
        $weeklyRecordsSolo = $scoreRepository->findAll();
        $weeklyRecordsDuo = $scoreRepository->findAll();

//        dump($scores);

        return $this->render('records/index.html.twig', [
            'globalRecordsSolo' => $globalRecordsSolo,
            'globalRecordsDuo' => $globalRecordsDuo,
            'weeklyRecordsSolo' => $weeklyRecordsSolo,
            'weeklyRecordsDuo' => $weeklyRecordsDuo,
        ]);
    }

}
