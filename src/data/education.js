export const educationQueries = [
  {
    label: 'SELECT * FROM education',
    query: 'SELECT * FROM education;',
    result: `> SELECT * FROM education;
Executing query ...

+--------------------------+-----------------------+-------------+--------------+
| Degree                   | Institution           | Period      | Score/CGPA   |
+--------------------------+-----------------------+-------------+--------------+
| B.Tech, AI & Data Sci    | Karunya Institute KITS| 2023 - 2027 | CGPA 8.01/10 |
| CBSE Class XII (Science) | Rajagiri Public School| 2021 - 2023 | 80.00% Score |
| CBSE Class X             | Rajagiri Public School| 2019 - 2021 | 83.00% Score |
+--------------------------+-----------------------+-------------+--------------+
(3 rows returned)`,
  },
  {
    label: 'Filter school files (CBSE)',
    query: "SELECT degree, score FROM education WHERE type='CBSE';",
    result: `> SELECT degree, score FROM education WHERE type='CBSE';
Executing query ...

+--------------------------+--------------+
| Degree                   | Score/CGPA   |
+--------------------------+--------------+
| CBSE Class XII (Science) | 80.00% Score |
| CBSE Class X             | 83.00% Score |
+--------------------------+--------------+
(2 rows returned)`,
  },
  {
    label: 'Filter high scores',
    query: 'SELECT degree, institution FROM education WHERE score > 8.0;',
    result: `> SELECT degree, institution FROM education WHERE score > 8.0;
Executing query ...

+--------------------------+---------------------------------+
| Degree                   | Institution                     |
+--------------------------+---------------------------------+
| B.Tech, AI & Data Sci    | Karunya Institute of Tech (KITS)|
+--------------------------+---------------------------------+
(1 row returned)`,
  },
]
