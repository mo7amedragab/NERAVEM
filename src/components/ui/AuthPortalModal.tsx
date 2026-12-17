import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Archive,
  CheckCircle2,
  Database,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Language, ProjectInquiryRecord } from '../../types';

const ADMIN_EMAIL = 'mohamedragabjh@gmail.com';

function checkIsAdmin(user: User | null): boolean {
  return Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );
}

interface AuthPortalModalProps {
  isOpen: boolean;
  language: Language;
  user: User | null;
  authReady: boolean;
  onClose: () => void;
  onNewInquiry: () => void;
}

const PORTAL_COPY = {
  en: {
    kicker: 'Client Cloud Workspace',
    titleGuest: 'Sign in to NERAVEM',
    titleAuthed: 'Your NERAVEM Workspace',
    guestLead:
      'Sign in with your Google account to save project architecture briefs to our cloud database, track submission status, and manage your requests securely.',
    googleBtn: 'Continue with Google',
    signingIn: 'Connecting...',
    signOut: 'Sign Out',
    verifiedBadge: 'Verified Session',
    adminBadge: 'Admin Console Access',
    inquiriesTitle: 'Saved Project Briefs',
    adminInquiriesTitle: 'All Client Project Briefs',
    empty: 'No saved project briefs yet. Start a project inquiry to persist your scope in Firestore.',
    createBtn: 'Create New Project Brief',
    archiveBtn: 'Archive',
    markReviewBtn: 'Mark In Review',
    loading: 'Loading workspace records...',
    errorAuth: 'Sign-in did not complete. Please allow popups and try again.',
    statusLabels: {
      submitted: 'Submitted',
      in_review: 'In Review',
      archived: 'Archived',
    },
    closeAria: 'Close workspace dialog',
  },
  ar: {
    kicker: 'بوابة العملاء السحابية',
    titleGuest: 'تسجيل الدخول إلى نيرافيم',
    titleAuthed: 'مساحة عملك في نيرافيم',
    guestLead:
      'سجّل الدخول بحساب Google لحفظ ملفات مشاريعك في قاعدة البيانات السحابية، ومتابعة حالة كل طلب، وإدارة استفساراتك بأمان.',
    googleBtn: 'المتابعة عبر Google',
    signingIn: 'جارٍ الاتصال...',
    signOut: 'تسجيل الخروج',
    verifiedBadge: 'جلسة موثّقة',
    adminBadge: 'صلاحية المشرف',
    inquiriesTitle: 'ملفات المشاريع المحفوظة',
    adminInquiriesTitle: 'جميع طلبات المشاريع',
    empty: 'لا توجد طلبات محفوظة بعد. أنشئ طلب مشروع جديداً لحفظه مباشرة في قاعدة البيانات.',
    createBtn: 'إنشاء طلب مشروع جديد',
    archiveBtn: 'أرشفة',
    markReviewBtn: 'قيد المراجعة',
    loading: 'جارٍ تحميل البيانات من قاعدة البيانات...',
    errorAuth: 'لم يكتمل تسجيل الدخول. يرجى السماح بالنوافذ المنبثقة والمحاولة مرة أخرى.',
    statusLabels: {
      submitted: 'مُرسل',
      in_review: 'قيد المراجعة',
      archived: 'مؤرشف',
    },
    closeAria: 'إغلاق نافذة الحساب',
  },
};

export function AuthPortalModal({
  isOpen,
  language,
  user,
  authReady,
  onClose,
  onNewInquiry,
}: AuthPortalModalProps) {
  const t = PORTAL_COPY[language];
  const isAdmin = checkIsAdmin(user);

  const [inquiries, setInquiries] = useState<ProjectInquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const loadRecords = async (currentUser: User) => {
    setLoading(true);
    setActionError(null);
    try {
      const { fetchMyInquiries, isAdminUser } = await import('../../lib/firebase');
      const list = await fetchMyInquiries(currentUser, isAdminUser(currentUser));
      setInquiries(list);
    } catch {
      setActionError('Unable to load records right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && authReady && user) {
      void loadRecords(user);
    } else if (!user) {
      setInquiries([]);
    }
  }, [isOpen, authReady, user]);

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    setAuthBusy(true);
    setActionError(null);
    try {
      const { signInWithGooglePopup } = await import('../../lib/firebase');
      await signInWithGooglePopup();
    } catch {
      setActionError(t.errorAuth);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    const { signOutAccount } = await import('../../lib/firebase');
    await signOutAccount();
  };

  const handleStatusUpdate = async (id: string, status: 'submitted' | 'in_review' | 'archived') => {
    if (!user) return;
    try {
      const { updateInquiryStatus } = await import('../../lib/firebase');
      await updateInquiryStatus(id, status);
      await loadRecords(user);
    } catch {
      setActionError('Permission or update error.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-portal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="nv-page-enter relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#FFFFFF]/15 bg-[#090E1A] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.9)] sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#FFFFFF]/10 pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--accent)]">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.kicker}</span>
            </div>
            <h2 id="auth-portal-title" className="text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
              {user ? t.titleAuthed : t.titleGuest}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#CBD5E1] transition-colors hover:border-[var(--accent)] hover:text-[#FFFFFF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {!user ? (
          <div className="mt-6 space-y-6">
            <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">{t.guestLead}</p>

            {actionError && (
              <p className="rounded-xl border border-[#F97316]/45 bg-[#F97316]/12 px-4 py-3 text-xs text-[#F97316]">
                {actionError}
              </p>
            )}

            <button
              type="button"
              disabled={authBusy}
              onClick={handleGoogleLogin}
              className="nv-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>{authBusy ? t.signingIn : t.googleBtn}</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {/* User Account Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] border border-[#FFFFFF]/10 bg-[#0F1626] p-4">
              <div className="flex items-center gap-3.5">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Account avatar'}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-full border border-[#10B981]/55 object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#10B981]/55 bg-[#10B981]/15 font-semibold text-[#10B981]">
                    {(user.displayName || user.email || 'N')[0].toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-[#FFFFFF]">
                    {user.displayName || user.email}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1 text-[#10B981]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {isAdmin ? t.adminBadge : t.verifiedBadge}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span dir="ltr">{user.email}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#FFFFFF]/20 px-4 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.signOut}</span>
              </button>
            </div>

            {actionError && (
              <p className="rounded-xl border border-[#F97316]/45 bg-[#F97316]/12 px-4 py-3 text-xs text-[#F97316]">
                {actionError}
              </p>
            )}

            {/* Saved Inquiries Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-[#FFFFFF]">
                {isAdmin ? t.adminInquiriesTitle : t.inquiriesTitle}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void loadRecords(user)}
                  disabled={loading}
                  aria-label="Refresh"
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[#FFFFFF]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNewInquiry();
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#3B82F6]/60 bg-[#3B82F6]/15 px-4 py-1.5 text-xs font-semibold text-[#60A5FA] transition-colors hover:bg-[#3B82F6] hover:text-[#FFFFFF]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.createBtn}</span>
                </button>
              </div>
            </div>

            {loading ? (
              <p className="py-6 text-center text-sm text-[#94A3B8]">{t.loading}</p>
            ) : inquiries.length === 0 ? (
              <div className="rounded-[18px] border border-[#FFFFFF]/10 bg-[#0F1626] p-6 text-center text-sm text-[#94A3B8]">
                {t.empty}
              </div>
            ) : (
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="space-y-3 rounded-[18px] border border-[#FFFFFF]/10 bg-[#0F1626] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[#FFFFFF]">
                          {inq.projectType}
                        </span>
                        {inq.domainFocus && (
                          <span className="font-mono-tech text-xs text-[#60A5FA]">
                            · {inq.domainFocus}
                          </span>
                        )}
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-medium ${
                          inq.status === 'archived'
                            ? 'bg-[#FFFFFF]/10 text-[#94A3B8]'
                            : 'bg-[#10B981]/20 text-[#10B981]'
                        }`}
                      >
                        {t.statusLabels[inq.status]}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-[#CBD5E1]">{inq.summary}</p>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#FFFFFF]/10 pt-3 text-xs text-[#94A3B8]">
                      <span>
                        {inq.contactName}
                        {inq.companyName ? ` · ${inq.companyName}` : ''}
                        {inq.createdAtLabel ? ` · ${inq.createdAtLabel}` : ''}
                      </span>

                      <div className="flex items-center gap-2">
                        {isAdmin && inq.status === 'submitted' && (
                          <button
                            type="button"
                            onClick={() => void handleStatusUpdate(inq.id, 'in_review')}
                            className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/40 px-3 py-1 text-[11px] font-medium text-[#10B981] hover:bg-[#10B981]/15"
                          >
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            <span>{t.markReviewBtn}</span>
                          </button>
                        )}
                        {inq.status !== 'archived' && (inq.status === 'submitted' || isAdmin) && (
                          <button
                            type="button"
                            onClick={() => void handleStatusUpdate(inq.id, 'archived')}
                            className="inline-flex items-center gap-1 rounded-full border border-[#FFFFFF]/15 px-3 py-1 text-[11px] font-medium text-[#CBD5E1] hover:border-[#FFFFFF]/40 hover:text-[#FFFFFF]"
                          >
                            <Archive className="h-3 w-3" aria-hidden="true" />
                            <span>{t.archiveBtn}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
