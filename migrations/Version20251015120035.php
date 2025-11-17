<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20251015120035 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add recipe relations';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE recipe ADD glass_id INT NOT NULL, ADD topping_id INT NOT NULL, DROP glass, DROP topping');
        $this->addSql('ALTER TABLE recipe ADD CONSTRAINT FK_DA88B1376E4A05EA FOREIGN KEY (glass_id) REFERENCES glass (id)');
        $this->addSql('ALTER TABLE recipe ADD CONSTRAINT FK_DA88B137E9C2067C FOREIGN KEY (topping_id) REFERENCES topping (id)');
        $this->addSql('CREATE INDEX IDX_DA88B1376E4A05EA ON recipe (glass_id)');
        $this->addSql('CREATE INDEX IDX_DA88B137E9C2067C ON recipe (topping_id)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE recipe DROP FOREIGN KEY FK_DA88B1376E4A05EA');
        $this->addSql('ALTER TABLE recipe DROP FOREIGN KEY FK_DA88B137E9C2067C');
        $this->addSql('DROP INDEX IDX_DA88B1376E4A05EA ON recipe');
        $this->addSql('DROP INDEX IDX_DA88B137E9C2067C ON recipe');
        $this->addSql('ALTER TABLE recipe ADD glass VARCHAR(255) NOT NULL, ADD topping VARCHAR(255) NOT NULL, DROP glass_id, DROP topping_id');
    }
}
