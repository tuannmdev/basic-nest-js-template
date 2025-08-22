-- Create database if not exists
CREATE DATABASE IF NOT EXISTS todoapp;

-- Create user if not exists
DO
$do$
BEGIN
   IF NOT EXISTS (
      SELECT FROM pg_catalog.pg_roles
      WHERE  rolname = 'todoapp_user') THEN

      CREATE ROLE todoapp_user LOGIN PASSWORD 'todoapp_password';
   END IF;
END
$do$;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE todoapp TO todoapp_user;
