/*
  Warnings:

  - You are about to drop the column `pedidoSuplementoId` on the `pagamento` table. All the data in the column will be lost.
  - You are about to drop the `itempedidosuplemento` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `notificacao` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `pedidosuplemento` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `itempedidosuplemento` DROP FOREIGN KEY `ItemPedidoSuplemento_pedidoSuplementoId_fkey`;

-- DropForeignKey
ALTER TABLE `itempedidosuplemento` DROP FOREIGN KEY `ItemPedidoSuplemento_suplementoId_fkey`;

-- DropForeignKey
ALTER TABLE `notificacao` DROP FOREIGN KEY `Notificacao_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `pagamento` DROP FOREIGN KEY `Pagamento_pedidoSuplementoId_fkey`;

-- DropForeignKey
ALTER TABLE `pedidosuplemento` DROP FOREIGN KEY `PedidoSuplemento_membroId_fkey`;

-- DropIndex
DROP INDEX `Pagamento_pedidoSuplementoId_fkey` ON `pagamento`;

-- AlterTable
ALTER TABLE `inscricoesplanotreino` MODIFY `data_inscricao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `pagamento` DROP COLUMN `pedidoSuplementoId`;

-- DropTable
DROP TABLE `itempedidosuplemento`;

-- DropTable
DROP TABLE `notificacao`;

-- DropTable
DROP TABLE `pedidosuplemento`;
