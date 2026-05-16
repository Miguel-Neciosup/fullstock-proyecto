-- migrate:up
CREATE TABLE categories(
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    img_src TEXT NOT NULL,
    alt TEXT,
    description TEXT NOT NULL,
    create_at TIMESTAMP NOT NULL DEFAULT NOW(),
    update_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO categories(title, slug, img_src, alt, description)
VALUES
    ('Polos', 'polos', '/images/polos.jpg', 'Hombre luciendo polo azul', 'Polos exclusivos con diseños que todo desarrollador querrá lucir.'),
    ('Tazas', 'tazas', '/images/tazas.jpg', 'Tazas con diseño de código', 'Tazas que combinan con tu setup y pasión por el desarrollo.'),
    ('Stickers', 'stickers', '/images/stickers.jpg', 'Stickers de desarrollo web', 'Personaliza tu espacio de trabajo con nuestros stickers únicos.');
-- migrate:down

DROP TABLE categories;
