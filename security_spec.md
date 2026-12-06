# Security Specification — Private Access Control (`Capacitación Cristiana Bíblica`)

## 1. Data Invariants
1. **Primary Admin Bootstrapping**: Only `westesteban@gmail.com` (case-insensitive via `.lower()`) with `request.auth.token.email_verified == true` has admin privileges (`isAdmin()`).
2. **Default Deny**: Every unmatched path in Firestore is denied for both reads and writes (`match /{document=**} { allow read, write: if false; }`).
3. **Email Verification Gate**: All authenticated reads and writes require `request.auth.token.email_verified == true`.
4. **PII Isolation**:
   - `allowed_emails/{emailId}`: Non-admin users may ONLY `get` their own document (`emailId == authEmail()`). `list`, `create`, `update`, and `delete` are strictly admin-only.
   - `access_requests/{requestId}`: Non-admin users may ONLY `get` their own document (`requestId == request.auth.uid`). `list` and `delete` are strictly admin-only.
   - `user_sessions/{sessionId}`: Non-admin users may ONLY `get` their own document (`sessionId == request.auth.uid`). `list` and `delete` are strictly admin-only.
5. **Instant Revocation**: `user_sessions` writes require `isAuthorizedUser()`, which verifies `isAdmin()` OR `allowed_emails/{authEmail()}.active == true`.
6. **Temporal Integrity**: All `createdAt`, `updatedAt`, `firstLoginAt`, `lastLoginAt`, and `reviewedAt` writes must equal `request.time`.
7. **Immutability**: `createdAt`, `firstLoginAt`, `uid`, and `email` cannot be altered after document creation.
8. **Strict Key & Size Enforcement**: Every entity uses a standalone `isValid[Entity](data)` helper enforcing `hasAll` + `hasOnly` and explicit `.size()` bounds on every string.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated read** of `/allowed_emails/user@example.com`.
2. **Email spoofing (unverified token)**: `email: "westesteban@gmail.com"`, `email_verified: false` attempting to list `/allowed_emails`.
3. **Self-authorization**: Regular user attempting `create` on `/allowed_emails/attacker@example.com` with `active: true`.
4. **Cross-user PII read**: User A attempting `get` on `/allowed_emails/userb@example.com`.
5. **Blanket list scraping**: Regular user attempting `list` on `/access_requests` or `/user_sessions`.
6. **Auto-approved request**: User creating `/access_requests/{uid}` with `status: "approved"`.
7. **Identity spoofing on request**: User A creating `/access_requests/{uidB}` or setting `email: "other@example.com"`.
8. **Shadow field injection**: User creating `/access_requests/{uid}` with extra field `isAdmin: true`.
9. **Client-forged timestamp**: User creating `/access_requests/{uid}` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
10. **Paused user writing session**: User with `allowed_emails/{email}.active == false` attempting to update `/user_sessions/{uid}`.
11. **Session counter tampering**: Authorized user updating `/user_sessions/{uid}` with `loginCount: 9999` instead of `existing().loginCount + 1`.
12. **Resource poisoning (oversized string / invalid ID)**: User submitting a 5,000-character `message` or a malformed document ID.
