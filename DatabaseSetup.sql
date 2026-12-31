-- Create MinesweeperDB database if it does not already exist
IF DB_ID(N'MinesweeperDB') IS NULL
BEGIN
    CREATE DATABASE MinesweeperDB;
END
GO

USE MinesweeperDB;
GO

-- Users table: stores players by unique username (no password required)
IF OBJECT_ID(N'dbo.Users', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Users (
        UserId INT IDENTITY(1,1) PRIMARY KEY,
        Username NVARCHAR(50) NOT NULL UNIQUE,
        CreatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

-- GameHistories table: stores match results linked to Users
IF OBJECT_ID(N'dbo.GameHistories', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.GameHistories (
        HistoryId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL FOREIGN KEY REFERENCES dbo.Users(UserId),
        Difficulty NVARCHAR(20) NOT NULL,
        Rows INT NOT NULL,
        Cols INT NOT NULL,
        Mines INT NOT NULL,
        ElapsedSeconds INT NOT NULL,
        Result NVARCHAR(10) NOT NULL,
        PlayedAt DATETIME DEFAULT GETDATE()
    );
END
GO
