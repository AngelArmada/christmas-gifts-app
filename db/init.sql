CREATE TABLE gifts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    recipient VARCHAR(100),
    price DECIMAL(10,2),
    bought BOOLEAN,
    note TEXT
);

INSERT INTO gifts (name, recipient, price, bought, note) VALUES
('Libro de recetas', 'Mamá', 25.50, false, 'Le encanta cocinar'),
('Auriculares', 'Papá', 45.00, true, 'Para escuchar música'),
('Muñeco de nieve', 'Hermana', 15.00, false, 'Decoración de Navidad'),
('Juego de mesa', 'Hermano', 35.50, true, 'Para jugar en familia'),
('Bufanda', 'Abuela', 20.00, false, 'Que sea roja');
