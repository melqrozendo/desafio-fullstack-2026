-- MySQL dump 10.13  Distrib 8.0.45, for Linux (x86_64)
--
-- Host: localhost    Database: db_parvi_test
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `lojas`
--

DROP TABLE IF EXISTS `lojas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `lojas` (
  `codigo` bigint NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  `data_cadastro` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `data_update` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lojas`
--

LOCK TABLES `lojas` WRITE;
/*!40000 ALTER TABLE `lojas` DISABLE KEYS */;
INSERT INTO `lojas` VALUES (1,'BYD Recife','2026-04-14 04:34:17.422300','2026-04-14 04:34:17.422300'),(2,'BYD Salvador','2026-04-14 12:43:28.449105','2026-04-14 12:43:28.449105'),(3,'Pateo Afogados','2026-04-14 12:44:58.134254','2026-04-14 12:44:58.134254'),(4,'Pateo São Luis','2026-04-14 12:45:15.730303','2026-04-14 12:45:15.730303'),(5,'Toyolex Ibiribeira','2026-04-14 12:45:29.894724','2026-04-14 12:45:29.894724'),(6,'Toyolex Natal','2026-04-14 12:45:42.762347','2026-04-14 12:45:42.762347'),(7,'Bremen Recife','2026-04-14 12:45:55.665778','2026-04-14 12:45:55.665778'),(8,'Bremen João Pessoa','2026-04-14 12:46:09.486619','2026-04-14 12:46:09.486619');
/*!40000 ALTER TABLE `lojas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `marca_loja`
--

DROP TABLE IF EXISTS `marca_loja`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `marca_loja` (
  `codigo` bigint NOT NULL AUTO_INCREMENT,
  `data_cadastro` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `fk_marca` bigint DEFAULT NULL,
  `fk_loja` bigint DEFAULT NULL,
  PRIMARY KEY (`codigo`),
  KEY `FK_31e24c143b17e4f8533d70b2151` (`fk_marca`),
  KEY `FK_00b0772955a417403fabebd9034` (`fk_loja`),
  CONSTRAINT `FK_00b0772955a417403fabebd9034` FOREIGN KEY (`fk_loja`) REFERENCES `lojas` (`codigo`),
  CONSTRAINT `FK_31e24c143b17e4f8533d70b2151` FOREIGN KEY (`fk_marca`) REFERENCES `marcas` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `marca_loja`
--

LOCK TABLES `marca_loja` WRITE;
/*!40000 ALTER TABLE `marca_loja` DISABLE KEYS */;
INSERT INTO `marca_loja` VALUES (1,'2026-04-14 12:48:59.000386',1,1),(2,'2026-04-14 12:49:46.988455',1,2),(3,'2026-04-14 12:50:59.627044',2,3),(4,'2026-04-14 12:54:14.599543',2,4),(5,'2026-04-14 12:54:24.749286',3,5),(6,'2026-04-14 12:54:32.815998',3,6),(7,'2026-04-14 12:54:54.088854',4,7),(8,'2026-04-14 12:55:00.543924',4,8);
/*!40000 ALTER TABLE `marca_loja` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `marcas`
--

DROP TABLE IF EXISTS `marcas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `marcas` (
  `codigo` bigint NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  `data_cadastro` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `data_update` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `marcas`
--

LOCK TABLES `marcas` WRITE;
/*!40000 ALTER TABLE `marcas` DISABLE KEYS */;
INSERT INTO `marcas` VALUES (1,'BYD','2026-04-14 04:23:45.021537','2026-04-14 04:23:45.021537'),(2,'Hyundai','2026-04-14 12:46:29.892134','2026-04-14 12:46:29.892134'),(3,'Toyota','2026-04-14 12:46:40.847909','2026-04-14 12:46:40.847909'),(4,'Volkswagen','2026-04-14 12:46:53.278563','2026-04-14 12:46:53.278563');
/*!40000 ALTER TABLE `marcas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produtos`
--

DROP TABLE IF EXISTS `produtos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produtos` (
  `codigo` bigint NOT NULL AUTO_INCREMENT,
  `modelo` varchar(255) NOT NULL,
  `versao` varchar(255) NOT NULL,
  `ano` varchar(255) NOT NULL,
  `quilometragem` int NOT NULL DEFAULT '0',
  `valor` decimal(10,2) NOT NULL DEFAULT '0.00',
  `descricao` text,
  `data_cadastro` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `data_update` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `fk_marca` bigint DEFAULT NULL,
  `fk_loja` bigint DEFAULT NULL,
  PRIMARY KEY (`codigo`),
  KEY `FK_3bbb5f3dbb4241df9602727f4cc` (`fk_marca`),
  KEY `FK_cb692b6bae61b346e0c68d7407c` (`fk_loja`),
  CONSTRAINT `FK_3bbb5f3dbb4241df9602727f4cc` FOREIGN KEY (`fk_marca`) REFERENCES `marcas` (`codigo`),
  CONSTRAINT `FK_cb692b6bae61b346e0c68d7407c` FOREIGN KEY (`fk_loja`) REFERENCES `lojas` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produtos`
--

LOCK TABLES `produtos` WRITE;
/*!40000 ALTER TABLE `produtos` DISABLE KEYS */;
INSERT INTO `produtos` VALUES (6,'Corolla','Altis Hybrid Premium','2024/2024',0,198890.00,'Sedan híbrido líder de mercado, garantia de 8 anos na bateria. Pronta entrega na Toyolex.','2026-04-17 01:26:46.669090','2026-04-17 01:26:46.669090',3,5),(7,'HB20','Platinum Plus Turbo','2023/2024',15000,105900.00,'Completo, revisões em dia na Hyundai HMB Coreal. Único dono, impecável.','2026-04-17 01:28:09.138690','2026-04-17 01:28:09.138690',2,3),(8,'Dolphin Plus','60.48 kWh GS','2024/2025',2500,179800.00,'100% Elétrico, autonomia de 330km (PBEV). Acompanha carregador portátil e Wallbox.','2026-04-17 01:29:20.454488','2026-04-17 01:29:20.454488',1,1),(9,'Nivus','Highline 200 TSI','2024/2025',0,118990.00,'Hatch premium com painel digital Active Info Display e motor turbo eficiente. Disponível na Bremen.','2026-04-17 01:31:27.385751','2026-04-17 10:37:56.000000',4,7),(10,'DolphinX','60.48 kWh GS','2024/2024',0,179800.00,'','2026-04-17 04:14:09.960570','2026-04-17 05:06:39.000000',1,1);
/*!40000 ALTER TABLE `produtos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produtos_img`
--

DROP TABLE IF EXISTS `produtos_img`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produtos_img` (
  `codigo` bigint NOT NULL AUTO_INCREMENT,
  `path` varchar(255) NOT NULL,
  `data_upload` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `fk_produto` bigint DEFAULT NULL,
  PRIMARY KEY (`codigo`),
  KEY `FK_f4b4c3548ccb435973f37794757` (`fk_produto`),
  CONSTRAINT `FK_f4b4c3548ccb435973f37794757` FOREIGN KEY (`fk_produto`) REFERENCES `produtos` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produtos_img`
--

LOCK TABLES `produtos_img` WRITE;
/*!40000 ALTER TABLE `produtos_img` DISABLE KEYS */;
INSERT INTO `produtos_img` VALUES (15,'/upload/507b5836-162d-46e1-800c-571deb48876d.png','2026-04-17 01:26:46.721939',6),(16,'/upload/8576b0c8-434b-4917-8f03-7577386d0eb4.png','2026-04-17 01:28:09.251440',7),(17,'/upload/8f78ed10-89eb-4275-8d5a-eea92c8d079b.png','2026-04-17 01:29:20.503851',8),(22,'/upload/82dcbdba-5f4a-4036-87a3-a09b6bfd730e.png','2026-04-17 05:06:03.559148',10),(23,'/upload/e3ef9968-27b2-4761-b435-c7e6a97e9975.png','2026-04-17 10:37:32.671277',9);
/*!40000 ALTER TABLE `produtos_img` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-17 14:32:08
