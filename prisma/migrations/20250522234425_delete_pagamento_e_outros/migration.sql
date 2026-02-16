/*
  Warnings:

  - You are about to drop the `despesa` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `metodopagamento` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `pagamento` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `progressomembros` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `despesa` DROP FOREIGN KEY `Despesa_administradorId_fkey`;

-- DropForeignKey
ALTER TABLE `pagamento` DROP FOREIGN KEY `Pagamento_administradorId_fkey`;

-- DropForeignKey
ALTER TABLE `pagamento` DROP FOREIGN KEY `Pagamento_inscricoesPlanoTreinoId_fkey`;

-- DropForeignKey
ALTER TABLE `pagamento` DROP FOREIGN KEY `Pagamento_membroId_fkey`;

-- DropForeignKey
ALTER TABLE `pagamento` DROP FOREIGN KEY `Pagamento_metodoPagamentoId_fkey`;

-- DropForeignKey
ALTER TABLE `progressomembros` DROP FOREIGN KEY `ProgressoMembros_membroId_fkey`;

-- DropForeignKey
ALTER TABLE `progressomembros` DROP FOREIGN KEY `ProgressoMembros_planoTreinoId_fkey`;

-- DropForeignKey
ALTER TABLE `progressomembros` DROP FOREIGN KEY `ProgressoMembros_treinadorId_fkey`;

-- DropTable
DROP TABLE `despesa`;

-- DropTable
DROP TABLE `metodopagamento`;

-- DropTable
DROP TABLE `pagamento`;

-- DropTable
DROP TABLE `progressomembros`;
