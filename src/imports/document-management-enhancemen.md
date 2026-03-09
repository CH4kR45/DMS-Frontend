Extend the existing Document Monitoring and Tracking System with the following additional modules and screens. Maintain both Light and Dark mode using the approved brand colors:

Primary Green: #76BA1B
Primary Yellow: #FCE300

Keep the layout professional, structured, and optimized for desktop use.

📄 1. Document Template Auto-Fill Module

Design a feature that allows users to select a document template and automatically fill it with encoded data from the system.

Create the following UI:

Template Selection Screen

Dropdown or card-based selection of document templates

Preview thumbnail of each template

Search bar for template name

Button: “Generate Document”

Auto-Fill Form

Editable fields populated from database:

Reference Number

Account Name

Address

Amount

Date

Assigned Staff

Allow manual override before final generation

Button: “Generate Final Document”

Preview panel (right side) showing live filled template

Template Management (Admin Only)

Upload template file (DOCX or PDF placeholder)

Template name input

Field mapping configuration (map database fields to template placeholders)

Save template button

👤 2. Admin Account Creation & User Role Management

Design an Admin Management screen:

User List Table

Columns:

Full Name

Username

Role (Admin / Collection Staff)

Status (Active / Disabled)

Date Created

Actions (Edit / Disable)

Add New User Modal

Fields:

Full Name

Username

Password

Confirm Password

Role Dropdown

Status Toggle

Buttons:

Create Account (Green)

Cancel

Include role-based indicators in UI (Admin badge).

🔲 3. QR Code and Barcode Generation Per Document

Each document must automatically generate:

Unique QR Code

Unique Barcode

Internal Serial Number

Design in Document Details Page:

Identification Section

Display:

Serial Number (Auto-generated)

QR Code Preview

Barcode Preview

Download QR button

Download Barcode button

Print Label button

Use green highlight for verified documents.

🕒 4. Document Activity Log System

Each document must maintain a structured activity log.

Design a Log Panel:

Columns:

Serial Log Number

Action Performed

User

Time

Date

Format as:

Vertical timeline view

Or structured table view

Include filters:

Filter by user

Filter by date range

Filter by action type

Logs must appear inside Document Details screen.

📚 5. Document Archive Database Screen

Create a dedicated Archive Page with advanced search and sorting.

Include:

Advanced Search Section

Search bar (Reference Number / Name / Serial)

Filters:

Status

Date Range

Assigned Staff

Source

Sort options:

Date (Newest/Oldest)

Status

Reference Number

Alphabetical

Archive Table Columns

Serial Number

Reference Number

Source

Assigned Staff

Status

Date Archived

Actions (View / Restore)

Add pagination controls.

📷 6. QR / Barcode Scanner Module

Design a scanning interface that supports:

External barcode scanner input (keyboard emulation)

Camera scanning

Image upload scanning

Create Scanner Screen:

Scanner Interface

Camera preview area

Button: “Start Camera Scan”

Upload image button

Manual input field for code entry

Real-time scan result box

Status indicator (Valid / Not Found)

Add message feedback:

Green highlight if document found

Yellow alert if invalid

Include support note:
System must support USB barcode scanners and camera-based scanning.

📁 7. File Upload System with Manual File Naming

In Add/Edit Document Page include:

File Upload Section

Drag and drop upload area

Browse file button

Supported file types indicator

Manual file name input field

Auto-generated filename option

File size display

Replace file option

After upload:

Show preview icon

Show file name

Show upload timestamp

🔐 8. Security & Audit Indicators (UI Representation)

Add:

“Created By” label on documents

“Last Modified By”

Timestamp indicators

Locked status indicator (if archived)

📐 Design Rules for All New Modules

Maintain consistent spacing and grid system

Use reusable components

Use status badges with green and yellow

Avoid clutter

Keep tables readable and dense

Ensure accessibility contrast in both themes

Create reusable components for:

Tables

Log rows

Scanner interface

Template preview panel

Upload field

The final result should feel structured, secure, traceable, and built for long-term government records management.