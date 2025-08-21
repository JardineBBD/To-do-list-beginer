--- CREATE TABLE ---

CREATE TABLE item_list (
id SERIAL PRIMARY KEY,
item VARCHAR(100) NOT NULL
);

--- INSERT DATA ---

INSERT INTO item_list (item) VALUES ('Do home Work') , ('Go To bed');

