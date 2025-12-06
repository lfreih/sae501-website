<?php

namespace App\Security;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Exception\AuthenticationException;
use Symfony\Component\Security\Http\Authenticator\AbstractAuthenticator;
use Symfony\Component\Security\Http\Authenticator\Passport\Passport;
use Symfony\Component\Security\Http\Authenticator\Passport\SelfValidatingPassport;
use Symfony\Component\Security\Http\Authenticator\Passport\Badge\UserBadge;
use Twig\Environment;

class ApiKeyAuthenticator extends AbstractAuthenticator
{
    public function __construct(
        private string $apiKey,
        private Environment $twig
    ) {}

    public function supports(Request $request): ?bool
    {
        return str_starts_with($request->getPathInfo(), '/api');
    }

    public function authenticate(Request $request): Passport
    {
        $apiKey = $request->headers->get('X-API-KEY');

        if (!$apiKey) {
            throw new AuthenticationException('Missing API Key');
        }

        if ($apiKey !== $this->apiKey) {
            throw new AuthenticationException('Invalid API Key');
        }

        return new SelfValidatingPassport(
            new UserBadge('api_user', function() {
                return new \Symfony\Component\Security\Core\User\InMemoryUser(
                    'api_user',
                    null,
                    ['ROLE_API_USER']
                );
            })
        );
    }

    public function onAuthenticationFailure(Request $request, AuthenticationException $exception): Response
    {
        $html = $this->twig->render('error/index.html.twig', [
            'status_code' => 401,
            'status_text' => 'Unauthorized',
            'message' => $exception->getMessage(),
        ]);

        return new Response($html, 401);
    }

    public function onAuthenticationSuccess(Request $request, $token, $firewallName): ?JsonResponse
    {
        return null;
    }
}
