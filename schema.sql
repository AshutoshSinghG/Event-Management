-- ============================================
-- Event Booking System — Database Schema
-- ============================================

CREATE DATABASE IF NOT EXISTS event_booking_db;
USE event_booking_db;

-- -------------------------------------------
-- Users Table
-- -------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id          INT             AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100)    NOT NULL,
    email       VARCHAR(150)    NOT NULL UNIQUE,
    created_at  TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -------------------------------------------
-- Events Table
-- -------------------------------------------
CREATE TABLE IF NOT EXISTS events (
    id                  INT             AUTO_INCREMENT PRIMARY KEY,
    title               VARCHAR(200)    NOT NULL,
    description         TEXT,
    date                DATETIME        NOT NULL,
    total_capacity      INT             NOT NULL CHECK (total_capacity > 0),
    remaining_tickets   INT             NOT NULL CHECK (remaining_tickets >= 0),
    created_at          TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -------------------------------------------
-- Bookings Table
-- -------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
    id              INT             AUTO_INCREMENT PRIMARY KEY,
    user_id         INT             NOT NULL,
    event_id        INT             NOT NULL,
    booking_code    VARCHAR(36)     NOT NULL UNIQUE,
    booking_date    TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_bookings_user
        FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE,

    CONSTRAINT fk_bookings_event
        FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,

    CONSTRAINT uq_user_event
        UNIQUE (user_id, event_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -------------------------------------------
-- Event Attendance Table
-- -------------------------------------------
CREATE TABLE IF NOT EXISTS event_attendance (
    id          INT         AUTO_INCREMENT PRIMARY KEY,
    booking_id  INT         NOT NULL,
    entry_time  TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_attendance_booking
        FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,

    CONSTRAINT uq_attendance_booking
        UNIQUE (booking_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -------------------------------------------
-- Seed: sample users (optional convenience)
-- -------------------------------------------
INSERT INTO users (name, email) VALUES
    ('Alice Johnson', 'alice@example.com'),
    ('Bob Smith',     'bob@example.com'),
    ('Carol White',   'carol@example.com');
