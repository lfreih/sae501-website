<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20251013161829 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create color and recipe tables';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE color (id INT AUTO_INCREMENT NOT NULL, name VARCHAR(255) NOT NULL, hexadecimal VARCHAR(7) NOT NULL, created_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\', PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE recipe (id INT AUTO_INCREMENT NOT NULL, color1_id INT NOT NULL, color2_id INT DEFAULT NULL, color3_id INT DEFAULT NULL, color4_id INT DEFAULT NULL, glass VARCHAR(255) NOT NULL, topping VARCHAR(255) NOT NULL, difficulty INT NOT NULL, created_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\', INDEX IDX_DA88B1376D1DB08F (color1_id), INDEX IDX_DA88B1377FA81F61 (color2_id), INDEX IDX_DA88B137C7147804 (color3_id), INDEX IDX_DA88B1375AC340BD (color4_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('ALTER TABLE recipe ADD CONSTRAINT FK_DA88B1376D1DB08F FOREIGN KEY (color1_id) REFERENCES color (id)');
        $this->addSql('ALTER TABLE recipe ADD CONSTRAINT FK_DA88B1377FA81F61 FOREIGN KEY (color2_id) REFERENCES color (id)');
        $this->addSql('ALTER TABLE recipe ADD CONSTRAINT FK_DA88B137C7147804 FOREIGN KEY (color3_id) REFERENCES color (id)');
        $this->addSql('ALTER TABLE recipe ADD CONSTRAINT FK_DA88B1375AC340BD FOREIGN KEY (color4_id) REFERENCES color (id)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE recipe DROP FOREIGN KEY FK_DA88B1376D1DB08F');
        $this->addSql('ALTER TABLE recipe DROP FOREIGN KEY FK_DA88B1377FA81F61');
        $this->addSql('ALTER TABLE recipe DROP FOREIGN KEY FK_DA88B137C7147804');
        $this->addSql('ALTER TABLE recipe DROP FOREIGN KEY FK_DA88B1375AC340BD');
        $this->addSql('DROP TABLE color');
        $this->addSql('DROP TABLE recipe');
    }
}
