// Dirty Dozen Verification Matrix for NERAVEM Firestore Rules
// Covers all 12 adversarial payloads mapped against firestore.rules invariants:
// 1. Unauthenticated read/list on /projectInquiries -> DENIED (isSignedIn() false)
// 2. Self-assigning role: 'admin' in /users/{uid} -> DENIED (data.role == 'client')
// 3. Reading /users/{otherUid}/private/profile -> DENIED (isOwner(userId) false)
// 4. Spoofing ownerId on /projectInquiries create -> DENIED (incoming().ownerId == request.auth.uid)
// 5. Creating inquiry with status: 'in_review' -> DENIED (incoming().status == 'submitted')
// 6. Shadow field isApproved: true on create -> DENIED (keys().hasOnly(...))
// 7. Client-forged timestamp on create -> DENIED (incoming().createdAt == request.time)
// 8. Cross-user inquiry update -> DENIED (existing().ownerId == request.auth.uid)
// 9. Non-admin modifying status to 'in_review' -> DENIED (affectedKeys().hasOnly(...))
// 10. Modifying inquiry after status == 'archived' -> DENIED (existing().status != 'archived')
// 11. Oversized ID or >2500 char summary -> DENIED (isValidId + .size() <= 2500)
// 12. Admin email spoofing with email_verified == false -> DENIED (token.email_verified == true)

export const DIRTY_DOZEN_AUDIT = [
  { id: 1, vector: 'Unauthenticated inquiry read', expected: 'PERMISSION_DENIED' },
  { id: 2, vector: 'Privilege escalation role=admin', expected: 'PERMISSION_DENIED' },
  { id: 3, vector: 'Cross-user PII private read', expected: 'PERMISSION_DENIED' },
  { id: 4, vector: 'Inquiry ownerId spoofing', expected: 'PERMISSION_DENIED' },
  { id: 5, vector: 'Inquiry status shortcutting on create', expected: 'PERMISSION_DENIED' },
  { id: 6, vector: 'Shadow field injection on create', expected: 'PERMISSION_DENIED' },
  { id: 7, vector: 'Forged server timestamp', expected: 'PERMISSION_DENIED' },
  { id: 8, vector: 'Cross-user inquiry mutation', expected: 'PERMISSION_DENIED' },
  { id: 9, vector: 'Non-admin status promotion', expected: 'PERMISSION_DENIED' },
  { id: 10, vector: 'Post-archived state tamper', expected: 'PERMISSION_DENIED' },
  { id: 11, vector: 'Resource & ID length poisoning', expected: 'PERMISSION_DENIED' },
  { id: 12, vector: 'Unverified admin email spoof', expected: 'PERMISSION_DENIED' },
] as const;
