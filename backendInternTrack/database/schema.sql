CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,

    name VARCHAR(150) NOT NULL,

    email VARCHAR(255)
        UNIQUE
        NOT NULL,

    password VARCHAR(255)
        NOT NULL,

    role VARCHAR(30)
        NOT NULL
        CHECK (
            role IN (
                'student',
                'company',
                'coordinator',
                'admin'
            )
        ),

    status VARCHAR(30)
        NOT NULL
        DEFAULT 'active'
        CHECK (
            status IN (
                'active',
                'inactive'
            )
        ),

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students (
    id BIGSERIAL PRIMARY KEY,

    user_id BIGINT
        UNIQUE
        NOT NULL,

    student_no VARCHAR(50)
        UNIQUE
        NOT NULL,

    programme VARCHAR(150),

    faculty VARCHAR(150),

    phone VARCHAR(30),

    skills TEXT,

    resume_url TEXT,

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_students_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS companies (
    id BIGSERIAL PRIMARY KEY,

    user_id BIGINT
        UNIQUE
        NOT NULL,

    company_name VARCHAR(200)
        NOT NULL,

    industry VARCHAR(150),

    description TEXT,

    address TEXT,

    website TEXT,

    phone VARCHAR(30),

    status VARCHAR(30)
        NOT NULL
        DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'approved',
                'rejected'
            )
        ),

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_companies_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS coordinators (
    id BIGSERIAL PRIMARY KEY,

    user_id BIGINT
        UNIQUE
        NOT NULL,

    staff_no VARCHAR(50)
        UNIQUE
        NOT NULL,

    department VARCHAR(150),

    phone VARCHAR(30),

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_coordinators_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS internship_positions (
    id BIGSERIAL PRIMARY KEY,

    company_id BIGINT
        NOT NULL,

    title VARCHAR(200)
        NOT NULL,

    description TEXT
        NOT NULL,

    location VARCHAR(200),

    allowance NUMERIC(10, 2)
        CHECK (
            allowance IS NULL
            OR allowance >= 0
        ),

    duration_months INTEGER
        CHECK (
            duration_months IS NULL
            OR duration_months > 0
        ),

    positions_available INTEGER
        NOT NULL
        DEFAULT 1
        CHECK (
            positions_available > 0
        ),

    requirements TEXT,

    status VARCHAR(30)
        NOT NULL
        DEFAULT 'draft'
        CHECK (
            status IN (
                'draft',
                'open',
                'closed',
                'filled'
            )
        ),

    application_deadline DATE,

    start_date DATE,

    end_date DATE,

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_internship_company
        FOREIGN KEY (company_id)
        REFERENCES companies(id)
        ON DELETE CASCADE,

    CONSTRAINT valid_internship_dates
        CHECK (
            end_date IS NULL
            OR start_date IS NULL
            OR end_date > start_date
        )
);

CREATE TABLE IF NOT EXISTS applications (
    id BIGSERIAL PRIMARY KEY,

    student_id BIGINT
        NOT NULL,

    internship_position_id BIGINT
        NOT NULL,

    cover_letter TEXT,

    status VARCHAR(30)
        NOT NULL
        DEFAULT 'submitted'
        CHECK (
            status IN (
                'submitted',
                'under_review',
                'accepted',
                'rejected',
                'withdrawn'
            )
        ),

    applied_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    reviewed_at TIMESTAMP,

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_applications_student
        FOREIGN KEY (student_id)
        REFERENCES students(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_applications_position
        FOREIGN KEY (internship_position_id)
        REFERENCES internship_positions(id)
        ON DELETE CASCADE,

    CONSTRAINT unique_student_application
        UNIQUE (
            student_id,
            internship_position_id
        )
);

CREATE TABLE IF NOT EXISTS placements (
    id BIGSERIAL PRIMARY KEY,

    application_id BIGINT
        UNIQUE
        NOT NULL,

    coordinator_id BIGINT
        NOT NULL,

    status VARCHAR(30)
        NOT NULL
        DEFAULT 'approved'
        CHECK (
            status IN (
                'pending',
                'approved',
                'rejected',
                'completed'
            )
        ),

    approved_at TIMESTAMP,

    start_date DATE,

    end_date DATE,

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_placements_application
        FOREIGN KEY (application_id)
        REFERENCES applications(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_placements_coordinator
        FOREIGN KEY (coordinator_id)
        REFERENCES coordinators(id),

    CONSTRAINT valid_placement_dates
        CHECK (
            end_date IS NULL
            OR start_date IS NULL
            OR end_date > start_date
        )
);