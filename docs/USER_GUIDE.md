# CampusFix User Guide

## 1. For Students (`user` role)

### Registering & Logging In
1. Open `http://localhost:5173`.
2. Click **Create an account** on the login card.
3. Enter your **Full Name**, **Email Address**, and **Password** (minimum 6 characters), then click **Register as Student**.
4. You will be automatically signed in and redirected to the **Student Dashboard**.

### Submitting a Complaint
1. Click **+ New Complaint** in the top bar or sidebar.
2. Fill in **Title**, **Location / Department**, **Description**, **Category**, and **Priority**.
3. Click **Submit Complaint**. The complaint starts with status **Pending**.

### Tracking, Editing & Deleting
- Use the **Search** bar and **Category / Status / Priority** filters to find your complaints.
- While a complaint is **Pending**, you can **Edit** or **Delete** it.
- Once an admin moves it to **In Progress** or **Resolved**, editing/deleting is locked, and any **Admin Note** appears directly under the complaint details.

---

## 2. For Administrators (`admin` role)

### Logging In
1. Open `http://localhost:5173`.
2. Sign in with the seeded admin credentials (`admin@campusfix.edu` / `Admin@123` by default).
3. You will be redirected to the **Admin Dashboard**.

### Managing Complaints
- **View All**: See every student's complaint along with their name and email.
- **Filter**: Search by keyword or filter by Category, Status, and Priority.
- **Quick Status Update**: Use the status dropdown in the table row to switch between `Pending`, `In Progress`, and `Resolved`.
- **Add Remarks / Edit**: Click **Edit** on any complaint to update its priority, status, or add **Admin Remarks** visible to the student.
- **Delete**: Click **Delete** and confirm to remove duplicate or invalid complaints.
