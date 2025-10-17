<?php

namespace App\Form;

use App\Entity\Color;
use App\Entity\Glass;
use App\Entity\Recipe;
use App\Entity\Topping;
use Symfony\Bridge\Doctrine\Form\Type\EntityType;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\SubmitType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;

class RecipeType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('glass', EntityType::class, [
                'class' => Glass::class,
                'choice_label' => 'name',
                'label' => false,
                'expanded' => true, // Pour avoir des radio buttons
                'multiple' => false,
                'required' => true,
            ])
            ->add('topping', EntityType::class, [
                'class' => Topping::class,
                'choice_label' => function(Topping $topping) {
                    return ucfirst($topping->getName());
                },
                'label' => false,
                'placeholder' => 'Choisir un topping',
                'attr' => [
                    'class' => 'form-select',
                    'aria-label' => 'Sélection du topping'
                ],
                'required' => true,
                'empty_data' => null
            ])
            ->add('color1', EntityType::class, [
                'class' => Color::class,
                'choice_label' => function(Color $color) {
                    return ucfirst($color->getName());
                },
                'label' => false,
                'placeholder' => 'Choisir une couche de couleur',
                'attr' => [
                    'class' => 'form-select',
                    'aria-label' => 'Sélection de couleur'
                ],
                'required' => true,
                'empty_data' => null
            ])
            ->add('color2', EntityType::class, [
                'class' => Color::class,
                'choice_label' => function(Color $color) {
                    return ucfirst($color->getName());
                },
                'label' => false,
                'placeholder' => 'Choisir une couche de couleur',
                'attr' => [
                    'class' => 'form-select',
                    'aria-label' => 'Sélection de couleur'
                ],
                'required' => false,
                'empty_data' => null
            ])
            ->add('color3', EntityType::class, [
                'class' => Color::class,
                'choice_label' => function(Color $color) {
                    return ucfirst($color->getName());
                },
                'label' => false,
                'placeholder' => 'Choisir une couche de couleur',
                'attr' => [
                    'class' => 'form-select',
                    'aria-label' => 'Sélection de couleur'
                ],
                'required' => false,
                'empty_data' => null
            ])
            ->add('color4', EntityType::class, [
                'class' => Color::class,
                'choice_label' => function(Color $color) {
                    return ucfirst($color->getName());
                },
                'label' => false,
                'placeholder' => 'Choisir une couche de couleur',
                'attr' => [
                    'class' => 'form-select',
                    'aria-label' => 'Sélection de couleur'
                ],
                'required' => false,
                'empty_data' => null
            ])
            ->add('submit', SubmitType::class, [
                'label' => 'Créer un cocktail unique',
                'attr' => ['class' => 'btn btn-primary px-4']
            ])
        ;
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'data_class' => Recipe::class,
        ]);
    }
}
