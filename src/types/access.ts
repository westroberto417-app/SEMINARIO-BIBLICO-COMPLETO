import type { Timestamp } from 'firebase/firestore';

export type AccessStatus =
  | 'loading'
  | 'unauthenticated'
  | 'unverified'
  | 'checking'
  | 'authorized'
  | 'paused'
  | 'unauthorized';

export type AccessRequestStatus = 'pending' | 'approved' | 'rejected';

export interface AllowedEmailDoc {
  id: string;
  email: string;
  name?: string;
  notes?: string;
  active: boolean;
  addedBy: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface AccessRequestDoc {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  message: string;
  status: AccessRequestStatus;
  reviewedBy?: string;
  reviewedAt?: Timestamp | null;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface UserSessionDoc {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  loginCount: number;
  firstLoginAt?: Timestamp | null;
  lastLoginAt?: Timestamp | null;
  userAgent: string;
}
