# Specification

## Summary
**Goal:** Add a visible admin button in the header that allows users to access the admin panel by entering their admin token through a modal dialog.

**Planned changes:**
- Add an admin button to the header that is visible to all users
- Create a modal dialog with an input field for entering the admin token
- Implement token validation that checks the entered token and stores it in sessionStorage upon success
- Update the useAdminAuth hook to check both URL parameters and sessionStorage for admin authentication
- Display error messages for invalid token attempts
- Maintain backward compatibility with existing URL-based admin authentication

**User-visible outcome:** Users can click an admin button in the header, enter their admin token in a modal dialog, and gain access to the admin panel without needing to manually add URL parameters.
