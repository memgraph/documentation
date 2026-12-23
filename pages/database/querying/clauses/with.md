---
title: WITH clause
description: Chain query parts with the WITH clause to filter aggregates, sort and limit intermediate results, and match again from them.
---

# WITH clause

The `WITH` is used to chain together parts of a query, piping the results from one to be used as starting points or criteria in the next.

1. [Filter on aggregate functions](#1-filter-on-aggregate-functions) <br />
2. [Sorting results](#2-sorting-results) <br />
3. [Limited path searches](#3-limited-path-searches) <br />
4. [Standalone ORDER BY, SKIP and LIMIT](#4-standalone-order-by-skip-and-limit)

## Dataset

The following examples are executed with this dataset. You can create this dataset
locally by executing the queries at the end of the page: [Dataset queries](#dataset-queries).

![Graph of three Country nodes and three Person nodes, John, Harry and Anna, connected by WORKING_IN, LIVING_IN and FRIENDS_WITH relationships](/pages/querying/clauses/data_set.png)

## 1. Filter on aggregate functions

Aggregated results have to pass through a `WITH` if you want to filter them:

```cypher
MATCH (p:Person {name: 'John'})--(person)-->()
WITH person, count(*) AS foaf
WHERE foaf > 1
RETURN person.name;
```

Output:

```plaintext copy=false
+-------------+
| person.name |
+-------------+
| "Harry"     |
| "Anna"      |
+-------------+
```

To count only unique values, use the `DISTINCT` operator in the aggregation function, and then filter the result:

```cypher
MATCH (p:Person {name: 'John'})--(person)-->(m)
WITH person, count(DISTINCT m) AS foaf
WHERE foaf > 1
RETURN person.name;
```

Output:

```plaintext copy=false
+-------------+
| person.name |
+-------------+
| "Anna"      |
+-------------+
```

## 2. Sorting results

The `WITH` clause can be used to order results before using `collect()` on them:

```cypher
MATCH (n)
WITH n
ORDER BY n.name ASC LIMIT 3
RETURN collect(n.name);
```

Output:

```plaintext copy=false
+-------------------------------+
| collect(n.name)               |
+-------------------------------+
| ["Anna", "France", "Germany"] |
+-------------------------------+
```

If you want to `collect()` only unique values:

```cypher
MATCH (n)
WITH n
ORDER BY n.name ASC LIMIT 3
RETURN collect(DISTINCT n.name) as unique_names;
```

Output:

```plaintext copy=false
+-------------------------------+
| unique_names                  |
+-------------------------------+
| ["Anna", "France", "Germany"] |
+-------------------------------+
```

## 3. Limited path searches

The `WITH` clause can be used to match paths, limit to a certain number,
and then match again using those paths as a base:

```cypher
MATCH (p1 {name: 'John'})--(p2)
WITH p2
ORDER BY p2.name ASC LIMIT 1
MATCH (p2)--(p3)
RETURN p3.name;
```

Output:

```plaintext copy=false
+------------------+
| p3.name          |
+------------------+
| "John"           |
| "Harry"          |
| "Germany"        |
| "United Kingdom" |
+------------------+
```

## 4. Standalone ORDER BY, SKIP and LIMIT

`ORDER BY`, `SKIP` and `LIMIT` can also stand on their own before another
clause, without a `WITH` in front of them. A standalone `ORDER BY`, `SKIP` or
`LIMIT` sorts or trims the rows and keeps every variable in scope, the same as
`WITH *` followed by them. Available since Memgraph 3.15.

The following query is the [limited path search](#3-limited-path-searches)
without the `WITH`, and returns the same results:

```cypher
MATCH (p1 {name: 'John'})--(p2)
ORDER BY p2.name ASC LIMIT 1
MATCH (p2)--(p3)
RETURN p3.name;
```

Output:

```plaintext copy=false
+------------------+
| p3.name          |
+------------------+
| "John"           |
| "Harry"          |
| "Germany"        |
| "United Kingdom" |
+------------------+
```

Before a write clause, a standalone clause decides which rows are written.
The following query marks only the first two people by name:

```cypher
MATCH (p:Person)
ORDER BY p.name LIMIT 2
SET p.shortlisted = true
RETURN p.name, p.shortlisted;
```

Output:

```plaintext copy=false
+---------------+---------------+
| p.name        | p.shortlisted |
+---------------+---------------+
| "Anna"        | true          |
| "Harry"       | true          |
+---------------+---------------+
```

Within one standalone clause, the keywords come in the order `ORDER BY`,
`SKIP`, `LIMIT`, and each one is optional. A keyword out of that order starts
a new clause, so `LIMIT 2 ORDER BY x` first keeps two rows and then sorts
them:

```cypher
UNWIND [3, 1, 4, 2] AS x
LIMIT 2 ORDER BY x
RETURN x;
```

Output:

```plaintext copy=false
+----+
| x  |
+----+
| 1  |
| 3  |
+----+
```

After a `WITH` that has a `WHERE`, a standalone clause sorts or trims the
filtered rows. It sees only the variables that the `WITH` projected:

```cypher
MATCH (p:Person)
WITH p.name AS name WHERE name <> 'John'
ORDER BY name DESC LIMIT 1
RETURN name;
```

Output:

```plaintext copy=false
+---------+
| name    |
+---------+
| "Harry" |
+---------+
```

Ordering by `p.name` in this query fails with the error `Unbound variable: p.`,
because the `WITH` didn't keep `p`.

A standalone clause must be followed by another clause. A query that ends with
one fails, also when the clause before it writes, such as `CREATE`:

```cypher invalid
MATCH (p:Person)
ORDER BY p.name;
```

```plaintext copy=false
A query cannot end with ORDER BY, SKIP or LIMIT; add a RETURN clause.
```

The body of an `EXISTS` or `COUNT` [subquery
expression](/database/querying/subquery-expressions) is the exception: it can end with
a standalone clause.

In the body of a `COUNT`, `EXISTS` or `COLLECT` subquery, a standalone clause
between two `MATCH` clauses returns wrong results: the second `MATCH` doesn't
see the variables the first one bound, and binds them again over the whole
graph. Until this is fixed, use `WITH` and name the variables instead, such as
`COUNT { MATCH (n)-->(m) WITH m LIMIT 5 MATCH (m)-->(x) RETURN x }`. For more
details, see [issue #5527](https://github.com/memgraph/memgraph/issues/5527).

A standalone clause can't follow `RETURN`, which takes its own `ORDER BY`,
`SKIP` and `LIMIT` once each, in that order. For example,
`RETURN n LIMIT 10 ORDER BY n.name` fails with the error
`RETURN takes ORDER BY, SKIP and LIMIT once each, in that order.`

A standalone clause takes no `WHERE`, so a `WHERE` right after one is a syntax
error. To filter the rows after sorting or trimming them, use `WITH *` with its
own `WHERE`, such as `WITH * ORDER BY p.name LIMIT 2 WHERE p.name <> 'Anna'`.

A standalone `ORDER BY` can't use aggregation functions such as `count()`, and
fails with the error `Aggregation functions are only allowed in WITH and
RETURN.` Aggregate in a `WITH` first, then order by its result.

## Dataset queries

Try out the examples by yourself.
You can get the dataset locally by executing the following query block.

```cypher
MATCH (n) DETACH DELETE n;

CREATE (c1:Country {name: 'Germany', language: 'German', continent: 'Europe', population: 83000000});
CREATE (c2:Country {name: 'France', language: 'French', continent: 'Europe', population: 67000000});
CREATE (c3:Country {name: 'United Kingdom', language: 'English', continent: 'Europe', population: 66000000});

MATCH (c1),(c2)
WHERE c1.name= 'Germany' AND c2.name = 'France'
CREATE (c2)<-[:WORKING_IN {date_of_start: 2014}]-(p:Person {name: 'John'})-[:LIVING_IN {date_of_start: 2014}]->(c1);

MATCH (c)
WHERE c.name= 'United Kingdom'
CREATE (c)<-[:WORKING_IN {date_of_start: 2014}]-(p:Person {name: 'Harry'})-[:LIVING_IN {date_of_start: 2013}]->(c);

MATCH (p1),(p2)
WHERE p1.name = 'John' AND p2.name = 'Harry'
CREATE (p1)-[:FRIENDS_WITH {date_of_start: 2011}]->(p2);

MATCH (p1),(p2)
WHERE p1.name = 'John' AND p2.name = 'Harry'
CREATE (p1)<-[:FRIENDS_WITH {date_of_start: 2012}]-(:Person {name: 'Anna'})-[:FRIENDS_WITH {date_of_start: 2014}]->(p2);

MATCH (p),(c1),(c2)
WHERE p.name = 'Anna' AND c1.name = 'United Kingdom' AND c2.name = 'Germany'
CREATE (c2)<-[:LIVING_IN {date_of_start: 2014}]-(p)-[:LIVING_IN {date_of_start: 2014}]->(c1);

MATCH (n)-[r]->(m) RETURN n,r,m;
```
