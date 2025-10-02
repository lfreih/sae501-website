<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class RecordsController extends AbstractController
{
    #[Route('/records', name: 'app_records')]
    public function index(): Response
    {
        return $this->render('records/index.html.twig', [
            'controller_name' => 'RecordsController',
        ]);
    }
}
