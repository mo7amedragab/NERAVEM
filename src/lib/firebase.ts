import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  User,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Timestamp,
  addDoc,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { InquiryFormData, InquiryStatus, ProjectInquiryRecord } from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const ADMIN_EMAIL = 'mohamedragabjh@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Required startup connection validation check
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export function isAdminUser(user: User | null): boolean {
  return Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );
}

export function subscribeToAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

async function syncUserRecords(user: User) {
  if (!user.emailVerified) return;

  const userPath = `users/${user.uid}`;
  const privatePath = `users/${user.uid}/private/profile`;
  const displayName = (user.displayName || user.email?.split('@')[0] || 'NERAVEM Client').slice(
    0,
    100
  );
  const photoUrl = user.photoURL ? user.photoURL.slice(0, 500) : undefined;

  try {
    const userRef = doc(db, 'users', user.uid);
    const existingSnap = await getDoc(userRef);
    if (!existingSnap.exists()) {
      const payload: Record<string, unknown> = {
        uid: user.uid,
        displayName,
        role: 'client',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (photoUrl) payload.photoUrl = photoUrl;
      await setDoc(userRef, payload);
    } else {
      const updatePayload: Record<string, unknown> = {
        displayName,
        updatedAt: serverTimestamp(),
      };
      if (photoUrl) updatePayload.photoUrl = photoUrl;
      await updateDoc(userRef, updatePayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }

  if (user.email) {
    const email = user.email.slice(0, 160);
    try {
      const privateRef = doc(db, 'users', user.uid, 'private', 'profile');
      const existingPrivate = await getDoc(privateRef);
      if (!existingPrivate.exists()) {
        await setDoc(privateRef, {
          uid: user.uid,
          email,
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(privateRef, {
          email,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, privatePath);
    }
  }
}

export async function signInWithGooglePopup(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  await syncUserRecords(result.user);
  return result.user;
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

function clampString(val: string | undefined, max: number): string {
  return (val ?? '').trim().slice(0, max);
}

export async function createProjectInquiry(
  user: User,
  data: InquiryFormData
): Promise<string> {
  const path = 'projectInquiries';
  if (!user.emailVerified) {
    throw new Error('Verified account email is required to store project briefs.');
  }

  const contactName = clampString(data.name, 120);
  const contactEmail = clampString(data.email, 160);
  const projectType = clampString(data.projectType, 100);
  const summary = clampString(data.description, 2500);
  const companyName = clampString(data.company, 140);
  const domainFocus = clampString(data.domainFocus, 100);
  const budgetRange = clampString(data.budgetRange, 80);

  if (contactName.length < 2 || contactEmail.length < 5 || projectType.length < 2 || summary.length < 10) {
    throw new Error('Please complete all required inquiry fields before saving.');
  }

  const payload: Record<string, unknown> = {
    ownerId: user.uid,
    contactName,
    contactEmail,
    projectType,
    summary,
    status: 'submitted',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (companyName) payload.companyName = companyName;
  if (domainFocus) payload.domainFocus = domainFocus;
  if (budgetRange) payload.budgetRange = budgetRange;

  try {
    const docRef = await addDoc(collection(db, path), payload);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchMyInquiries(
  user: User,
  isAdmin: boolean
): Promise<ProjectInquiryRecord[]> {
  const path = 'projectInquiries';
  try {
    const q = isAdmin
      ? query(collection(db, path), orderBy('createdAt', 'desc'), limit(30))
      : query(
          collection(db, path),
          where('ownerId', '==', user.uid),
          limit(30)
        );
    const snapshot = await getDocs(q);
    const records: ProjectInquiryRecord[] = snapshot.docs.map((snap) => {
      const d = snap.data();
      const createdAt = d.createdAt instanceof Timestamp ? d.createdAt.toDate() : null;
      return {
        id: snap.id,
        ownerId: String(d.ownerId ?? ''),
        contactName: String(d.contactName ?? ''),
        contactEmail: String(d.contactEmail ?? ''),
        companyName: typeof d.companyName === 'string' ? d.companyName : undefined,
        projectType: String(d.projectType ?? ''),
        domainFocus: typeof d.domainFocus === 'string' ? d.domainFocus : undefined,
        budgetRange: typeof d.budgetRange === 'string' ? d.budgetRange : undefined,
        summary: String(d.summary ?? ''),
        status: (d.status as InquiryStatus) || 'submitted',
        createdAtLabel: createdAt ? createdAt.toISOString().slice(0, 10) : undefined,
      };
    });

    records.sort((a, b) => (b.createdAtLabel ?? '').localeCompare(a.createdAtLabel ?? ''));
    return records;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: InquiryStatus
): Promise<void> {
  const path = `projectInquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'projectInquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
