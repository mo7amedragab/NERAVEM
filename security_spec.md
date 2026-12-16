# NERAVEM Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Owner-Only Profile & PII Isolation**:
   - `/users/{userId}` can only be read, created, or updated by `request.auth.uid == userId` with verified email (`email_verified == true`), and `role` is locked to `'client'` (no self-assigned privilege escalation).
   - Email PII is isolated in `/users/{userId}/private/{docId}` and strictly accessible only to the verified owner (`isOwner(userId)`).
2. **Project Inquiry Ownership & Immutability**:
   - Every `/projectInquiries/{inquiryId}` document MUST set `ownerId == request.auth.uid`, `status == 'submitted'`, and `createdAt == updatedAt == request.time` upon creation.
   - `ownerId` and `createdAt` are strictly immutable after creation.
   - Once `status` reaches `'archived'` (terminal state), regular users cannot modify the record.
3. **No Unchecked Strings or Ghost Fields**:
   - All writes enforce `data.keys().hasAll(...)` and `data.keys().hasOnly(...)` along with explicit min/max `.size()` guards matching `firebase-blueprint.json`.

## 2. Dirty Dozen Adversarial Payloads (Must All Return `PERMISSION_DENIED`)
1. Unauthenticated read/list of `/projectInquiries`.
2. Creating `/users/{uid}` with `role: "admin"` (privilege escalation).
3. Reading another user's PII document `/users/{otherUid}/private/profile`.
4. Creating `/projectInquiries/{id}` with `ownerId: "victim_uid"` (identity spoofing).
5. Creating `/projectInquiries/{id}` with `status: "in_review"` (state shortcutting).
6. Creating `/projectInquiries/{id}` with an extra ghost field `isApproved: true` (shadow field injection).
7. Creating `/projectInquiries/{id}` with client-faked timestamp `createdAt: "2020-01-01T00:00:00Z"`.
8. Updating another user's `/projectInquiries/{id}` summary.
9. Non-admin updating `/projectInquiries/{id}` `status` to `"in_review"`.
10. Updating an `'archived'` inquiry by non-admin (terminal lock bypass).
11. Injecting a 2,000-character document ID (`isValidId` poisoning) or 10KB summary string.
12. Email spoofing with `request.auth.token.email == 'mohamedragabjh@gmail.com'` when `email_verified == false`.
