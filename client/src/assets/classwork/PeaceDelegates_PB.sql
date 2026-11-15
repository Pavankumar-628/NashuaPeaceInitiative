-- ============================================================================
-- Student Name: Pavan Kumar Borra
-- Course: COMP-699-B CS Web Applications (Fall 2026)
-- Program Title: Nashua Peace Initiative - Delegate & Participant Registry
-- Creating a relational database table for registered peace conference
--           delegates, insert sample records, and run filtering queries.
-- ============================================================================

CREATE DATABASE IF NOT EXISTS nashua_peace_db;
USE nashua_peace_db;

DROP TABLE IF EXISTS peace_delegates;

CREATE TABLE peace_delegates (
    delegate_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    country_region VARCHAR(80) NOT NULL,
    organization VARCHAR(120) NOT NULL,
    committee_role ENUM('Keynote Speaker', 'Mediator', 'Youth Delegate', 'Observer') DEFAULT 'Observer',
    registration_date DATE NOT NULL,
    is_confirmed BOOLEAN DEFAULT TRUE
);

INSERT INTO peace_delegates (full_name, email, country_region, organization, committee_role, registration_date, is_confirmed)
VALUES 
('Elena Popescu', 'e.popescu@blackseapeace.org', 'Romania (Black Sea)', 'Bucharest Civic Forum', 'Mediator', '2026-10-02', TRUE),
('Dr. Marcus Vance', 'mvance@rivier.edu', 'United States (NH)', 'Rivier University Peace Guild', 'Keynote Speaker', '2026-10-05', TRUE),
('Taras Kovalenko', 'tkovalenko@odessadialogue.ua', 'Ukraine (Black Sea)', 'Odesa Maritime Youth Coalition', 'Youth Delegate', '2026-10-12', TRUE),
('Nino Beridze', 'nberidze@batumibridge.ge', 'Georgia (Black Sea)', 'Batumi Conflict Resolution Center', 'Mediator', '2026-10-18', TRUE),
('Sarah Jenkins', 'sjenkins@nashuacivic.org', 'United States (NH)', 'Greater Nashua Interfaith Council', 'Observer', '2026-10-25', FALSE);

-- Verification Queries
SELECT * FROM peace_delegates;
SELECT full_name, country_region, committee_role FROM peace_delegates WHERE is_confirmed = TRUE ORDER BY registration_date;