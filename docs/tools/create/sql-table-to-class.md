# T-SQL to Java and C# Converter: SQL Table to Class

**Names in other languages**  
Français: Convertisseur SQL vers Java, C#, TypeScript, Go et Rust  
Español: Conversor de SQL a Java, C#, TypeScript, Go y Rust  
Deutsch: SQL zu Java, C# und TypeScript Konverter (CREATE TABLE)  
Português: Conversor de SQL para Java, C#, TypeScript, Go e Rust  
Italiano: Convertitore SQL in Java, C#, TypeScript, Go e Rust

## What it does

Paste a MySQL, PostgreSQL or T-SQL CREATE TABLE and get the model as Java, C#, TypeScript, Go or Rust code.

The tool reads a CREATE TABLE statement, extracts the table name and each column (name, type, NOT NULL), then writes the matching model: a C# or Java class, a TypeScript interface, a Go or Rust struct, or a sample record in JSON or XML. Names are converted to PascalCase or camelCase and columns without NOT NULL become optional.

## How to use it

1. Open the tool: [T-SQL to Java and C# Converter: SQL Table to Class](https://kristools.com/calculator/sql-table-to-class). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

The sample Users table (user_id INT PRIMARY KEY, username VARCHAR(50) NOT NULL, email VARCHAR(100), is_active BOOLEAN, created_at DATETIME, balance DECIMAL(10, 2), bio TEXT) gives in C#:public int UserId { get; set; }public string Username { get; set; }public bool? IsActive { get; set; }public DateTime? CreatedAt { get; set; }public decimal? Balance { get; set; }and in TypeScript userId: number; email?: string; createdAt?: Date; balance?: number;.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/sql-table-to-class
- Français: https://kristools.com/fr/calculator/convertisseur-sql-vers-java
- Español: https://kristools.com/es/calculator/conversor-de-sql-a-java
- Deutsch: https://kristools.com/de/calculator/sql-zu-java
- Português: https://kristools.com/pt/calculator/conversor-de-sql-para-java
- Italiano: https://kristools.com/it/calculator/convertitore-sql-in-java

[Back to the catalog](../../../catalog/create.md)
