# TravelViet — Authentication and Admin Rules

## Demo login accounts
### Admin
Username/email:
`admin@travel.com`

Password:
`Admin123!`

Role:
`admin`

### User
Username/email:
`user@travel.com`

Password:
`User123!`

## Login behavior
On successful login:
- Store only a demo session identifier/role in browser storage.
- Redirect admin to `admin/index.html`.
- Redirect normal user to `index.html`.
- Show the logged-in user's name in the header.

On logout:
- Remove session state.
- Redirect to home.

## Authorization
Create a central function:
`requireAuth()`

And:
`requireAdmin()`

Admin pages must call `requireAdmin()` before rendering protected content.

This is UI-level authorization only. Explain in code comments that real authorization must happen on a server.

## Validation
Username:
- 5–15 characters.
- Alphanumeric only.
- Regex: `^[A-Za-z0-9]{5,15}$`

Because the provided demo login usernames are email addresses, the login field should support either:
- demo email identifier, or
- username.

Do not reject the supplied demo accounts.

Password:
- 5–15 characters.

Email:
Use normal browser/email validation.

## Register
Prevent duplicate usernames/emails in the local database.
Show inline validation messages.

## Forgot password
Since there is no backend/email server:
- Validate identifier.
- Show a demo success message.
- Do not claim a real reset email was sent.
- Add a clearly marked future integration point.

## Admin CRUD
Tours:
- Create.
- Read.
- Update.
- Delete.

Flights:
- Create.
- Read.
- Update.
- Delete.

Before delete:
- Show confirmation modal.
- Explain consequences.

## Profile
Admin can update:
- Full name.
- Email.
- Phone.
- Country.
- Avatar URL.

Do not allow the frontend demo to change role through the profile form.
