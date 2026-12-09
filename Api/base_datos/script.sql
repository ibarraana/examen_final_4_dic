DROP DATABASE IF EXISTS examen_final;
CREATE DATABASE IF NOT EXISTS examen_final;

USE examen_final;

SELECT * FROM eventos;
SELECT * FROM clientes;

UPDATE eventos
SET cupoTotal = 0
WHERE id = 2;

