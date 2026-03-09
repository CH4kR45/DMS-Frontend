-- Document Monitoring and Tracking System
-- PostgreSQL Database Schema
-- Version 1.0.0

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    email_verified_at TIMESTAMP NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'Collection Staff' CHECK (role IN ('Admin', 'Collection Staff', 'Viewer')),
    status VARCHAR(50) DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
    last_login_at TIMESTAMP NULL,
    remember_token VARCHAR(100) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- DOCUMENTS TABLE
-- ============================================
CREATE TABLE documents (
    id BIGSERIAL PRIMARY KEY,
    reference_number VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    type VARCHAR(100) NOT NULL CHECK (type IN ('Official Receipt', 'Memorandum', 'Letter', 'Report', 'Other')),
    status VARCHAR(50) DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Completed', 'Archived')),
    priority VARCHAR(50) DEFAULT 'Normal' CHECK (priority IN ('Low', 'Normal', 'High', 'Urgent')),
    received_date DATE NOT NULL,
    due_date DATE,
    sender VARCHAR(255),
    receiver VARCHAR(255),
    assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
    created_by BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    qr_code VARCHAR(500),
    barcode VARCHAR(500),
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL  -- Soft delete
);

-- ============================================
-- DOCUMENT ATTACHMENTS TABLE
-- ============================================
CREATE TABLE document_attachments (
    id BIGSERIAL PRIMARY KEY,
    document_id BIGINT NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    filename VARCHAR(500) NOT NULL,
    original_filename VARCHAR(500) NOT NULL,
    file_path VARCHAR(1000) NOT NULL,
    file_size BIGINT NOT NULL,  -- in bytes
    mime_type VARCHAR(100) NOT NULL,
    uploaded_by BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TEMPLATES TABLE
-- ============================================
CREATE TABLE templates (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    template_fields JSONB NOT NULL,  -- Store field definitions
    template_html TEXT,  -- HTML template
    is_active BOOLEAN DEFAULT TRUE,
    created_by BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- NOTIFICATIONS TABLE
-- ============================================
CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('info', 'success', 'warning', 'error')),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    actionable BOOLEAN DEFAULT FALSE,
    action_url VARCHAR(500),
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- ACTIVITY LOGS TABLE (Audit Trail)
-- ============================================
CREATE TABLE activity_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,  -- e.g., 'created', 'updated', 'deleted'
    entity_type VARCHAR(100) NOT NULL,  -- e.g., 'document', 'user', 'template'
    entity_id BIGINT,
    description TEXT,
    ip_address INET,
    user_agent TEXT,
    changes JSONB,  -- Store before/after values
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- REPORTS TABLE
-- ============================================
CREATE TABLE reports (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL,
    format VARCHAR(50) NOT NULL CHECK (format IN ('PDF', 'CSV', 'XLSX')),
    file_path VARCHAR(1000),
    parameters JSONB,  -- Store report parameters
    generated_by BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- PASSWORD RESETS TABLE
-- ============================================
CREATE TABLE password_resets (
    email VARCHAR(255) NOT NULL,
    token VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (email)
);

-- ============================================
-- SESSIONS TABLE
-- ============================================
CREATE TABLE sessions (
    id VARCHAR(255) PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    ip_address INET,
    user_agent TEXT,
    payload TEXT NOT NULL,
    last_activity INTEGER NOT NULL
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

-- Users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);

-- Documents
CREATE INDEX idx_documents_reference_number ON documents(reference_number);
CREATE INDEX idx_documents_status ON documents(status);
CREATE INDEX idx_documents_priority ON documents(priority);
CREATE INDEX idx_documents_type ON documents(type);
CREATE INDEX idx_documents_assigned_to ON documents(assigned_to);
CREATE INDEX idx_documents_created_by ON documents(created_by);
CREATE INDEX idx_documents_due_date ON documents(due_date);
CREATE INDEX idx_documents_received_date ON documents(received_date);
CREATE INDEX idx_documents_deleted_at ON documents(deleted_at);  -- For soft deletes

-- Document Attachments
CREATE INDEX idx_attachments_document_id ON document_attachments(document_id);
CREATE INDEX idx_attachments_uploaded_by ON document_attachments(uploaded_by);

-- Templates
CREATE INDEX idx_templates_category ON templates(category);
CREATE INDEX idx_templates_is_active ON templates(is_active);
CREATE INDEX idx_templates_created_by ON templates(created_by);

-- Notifications
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);

-- Activity Logs
CREATE INDEX idx_activity_user_id ON activity_logs(user_id);
CREATE INDEX idx_activity_entity_type ON activity_logs(entity_type);
CREATE INDEX idx_activity_entity_id ON activity_logs(entity_id);
CREATE INDEX idx_activity_action ON activity_logs(action);
CREATE INDEX idx_activity_created_at ON activity_logs(created_at);

-- Reports
CREATE INDEX idx_reports_generated_by ON reports(generated_by);
CREATE INDEX idx_reports_type ON reports(type);
CREATE INDEX idx_reports_created_at ON reports(created_at);

-- Sessions
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_last_activity ON sessions(last_activity);

-- ============================================
-- TRIGGERS FOR UPDATED_AT
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to users table
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to documents table
CREATE TRIGGER update_documents_updated_at
    BEFORE UPDATE ON documents
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to templates table
CREATE TRIGGER update_templates_updated_at
    BEFORE UPDATE ON templates
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SEED DATA (Optional - for testing)
-- ============================================

-- Insert default admin user
-- Password: 'admin123' (hashed with bcrypt, you should use Laravel's hash)
INSERT INTO users (name, username, email, password, role, status) 
VALUES (
    'System Administrator',
    'admin',
    'admin@agency.gov',
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',  -- This is 'password'
    'Admin',
    'Active'
);

-- Insert sample staff user
INSERT INTO users (name, username, email, password, role, status) 
VALUES (
    'Collection Staff',
    'staff',
    'staff@agency.gov',
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',  -- This is 'password'
    'Collection Staff',
    'Active'
);

-- ============================================
-- VIEWS FOR COMMON QUERIES
-- ============================================

-- View for active documents with user details
CREATE VIEW active_documents_view AS
SELECT 
    d.id,
    d.reference_number,
    d.title,
    d.type,
    d.status,
    d.priority,
    d.received_date,
    d.due_date,
    u1.name AS created_by_name,
    u2.name AS assigned_to_name,
    d.created_at,
    d.updated_at
FROM documents d
LEFT JOIN users u1 ON d.created_by = u1.id
LEFT JOIN users u2 ON d.assigned_to = u2.id
WHERE d.deleted_at IS NULL;

-- View for overdue documents
CREATE VIEW overdue_documents_view AS
SELECT 
    d.id,
    d.reference_number,
    d.title,
    d.due_date,
    d.status,
    u.name AS assigned_to_name,
    (CURRENT_DATE - d.due_date) AS days_overdue
FROM documents d
LEFT JOIN users u ON d.assigned_to = u.id
WHERE d.due_date < CURRENT_DATE
    AND d.status NOT IN ('Completed', 'Archived')
    AND d.deleted_at IS NULL
ORDER BY d.due_date ASC;

-- View for document statistics by status
CREATE VIEW document_statistics_view AS
SELECT 
    status,
    COUNT(*) AS count,
    ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 2) AS percentage
FROM documents
WHERE deleted_at IS NULL
GROUP BY status;

-- ============================================
-- GRANT PERMISSIONS (Adjust as needed)
-- ============================================

-- Grant permissions to application user
-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app_user;
-- GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO app_user;

-- ============================================
-- BACKUP AND MAINTENANCE
-- ============================================

-- Regular backup command (run from terminal):
-- pg_dump -h localhost -U postgres -d document_tracking > backup_$(date +%Y%m%d).sql

-- Restore command:
-- psql -h localhost -U postgres -d document_tracking < backup_20240306.sql

-- ============================================
-- NOTES
-- ============================================

/*
1. Remember to hash passwords using Laravel's bcrypt before storing
2. Adjust VARCHAR lengths based on your requirements
3. Add more indexes if you notice slow queries
4. Consider partitioning large tables (documents, activity_logs) for better performance
5. Set up regular backups (daily recommended)
6. Monitor table sizes and vacuum regularly
7. Use JSONB for flexible schema fields
8. Implement row-level security if needed
9. Set up connection pooling for production
10. Monitor slow queries and optimize as needed
*/
