import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { Check, Cloud, Copy, Database, Info, LogIn, RotateCcw } from 'lucide-react';
import { InquiryFormData, InquiryFormErrors, Language } from '../types';
import { SiteContent } from '../i18n/content';
import { createProjectInquiry, signInWithGooglePopup } from '../lib/firebase';

interface ContactPageProps {
  content: SiteContent;
  language: Language;
  user: User | null;
  prefillProjectType?: string;
  prefillDomainFocus?: string;
  prefillSummary?: string;
  onOpenAuth: () => void;
}

const INITIAL_FORM: InquiryFormData = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  domainFocus: '',
  budgetRange: '',
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage({
  content,
  language,
  user,
  prefillProjectType,
  prefillDomainFocus,
  prefillSummary,
  onOpenAuth,
}: ContactPageProps) {
  const { contact } = content;
  const { form } = contact;

  const [formData, setFormData] = useState<InquiryFormData>(() => ({
    ...INITIAL_FORM,
    name: user?.displayName ?? '',
    email: user?.email ?? '',
    projectType: prefillProjectType ?? '',
    domainFocus: prefillDomainFocus ?? '',
    description: prefillSummary ?? '',
  }));
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<InquiryFormData | null>(null);
  const [copied, setCopied] = useState(false);
  const [savingToCloud, setSavingToCloud] = useState(false);
  const [savedDocId, setSavedDocId] = useState<string | null>(null);
  const [cloudError, setCloudError] = useState<string | null>(null);

  useEffect(() => {
    if (prefillProjectType || prefillDomainFocus || prefillSummary) {
      setSubmittedBrief(null);
      setFormData((prev) => ({
        ...prev,
        projectType: prefillProjectType ?? prev.projectType,
        domainFocus: prefillDomainFocus ?? prev.domainFocus,
        description: prefillSummary ?? prev.description,
      }));
    }
  }, [prefillProjectType, prefillDomainFocus, prefillSummary]);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  const validate = (data: InquiryFormData): InquiryFormErrors => {
    const nextErrors: InquiryFormErrors = {};
    const trimmedName = data.name.trim();
    const trimmedEmail = data.email.trim();
    const trimmedDesc = data.description.trim();

    if (!trimmedName) {
      nextErrors.name = form.errors.nameRequired;
    } else if (trimmedName.length < 2) {
      nextErrors.name = form.errors.nameShort;
    }

    if (!trimmedEmail) {
      nextErrors.email = form.errors.emailRequired;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = form.errors.emailInvalid;
    }

    if (!data.projectType) {
      nextErrors.projectType = form.errors.projectTypeRequired;
    }

    if (!trimmedDesc) {
      nextErrors.description = form.errors.descriptionRequired;
    } else if (trimmedDesc.length < 20) {
      nextErrors.description = form.errors.descriptionShort;
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof InquiryFormErrors];
        return next;
      });
    }
  };

  const persistBrief = async (activeUser: User, brief: InquiryFormData) => {
    setSavingToCloud(true);
    setCloudError(null);
    try {
      const id = await createProjectInquiry(activeUser, brief);
      setSavedDocId(id);
    } catch {
      setCloudError(
        language === 'ar'
          ? 'تعذر حفظ الطلب في قاعدة البيانات. تأكد من توثيق الحساب والمحاولة مجدداً.'
          : 'Unable to save inquiry to Firestore. Please ensure your session is active.'
      );
    } finally {
      setSavingToCloud(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const cleanBrief: InquiryFormData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      projectType: formData.projectType,
      domainFocus: (formData.domainFocus ?? '').trim(),
      budgetRange: formData.budgetRange,
      description: formData.description.trim(),
    };
    setSubmittedBrief(cleanBrief);
    setCopied(false);
    setSavedDocId(null);
    setCloudError(null);

    if (user) {
      await persistBrief(user, cleanBrief);
    }
  };

  const handleSignInAndSave = async () => {
    if (!submittedBrief) return;
    setSavingToCloud(true);
    setCloudError(null);
    try {
      const signedInUser = await signInWithGooglePopup();
      await persistBrief(signedInUser, submittedBrief);
    } catch {
      setCloudError(
        language === 'ar'
          ? 'لم يكتمل تسجيل الدخول عبر Google.'
          : 'Google sign-in did not complete.'
      );
      setSavingToCloud(false);
    }
  };

  const getLabelForValue = (
    list: { value: string; label: string }[],
    value: string
  ): string => {
    return list.find((item) => item.value === value)?.label ?? value;
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    const lines = [
      `${form.nameLabel}: ${submittedBrief.name}`,
      `${form.emailLabel}: ${submittedBrief.email}`,
      submittedBrief.company ? `${form.companyLabel}: ${submittedBrief.company}` : null,
      `${form.projectTypeLabel}: ${getLabelForValue(
        form.projectTypes,
        submittedBrief.projectType
      )}`,
      submittedBrief.domainFocus ? `Domain: ${submittedBrief.domainFocus}` : null,
      submittedBrief.budgetRange
        ? `${form.budgetLabel}: ${getLabelForValue(
            form.budgetRanges,
            submittedBrief.budgetRange
          )}`
        : null,
      `${form.descriptionLabel}: ${submittedBrief.description}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setSavedDocId(null);
    setCloudError(null);
    setFormData({
      ...INITIAL_FORM,
      name: user?.displayName ?? '',
      email: user?.email ?? '',
    });
    setErrors({});
    setCopied(false);
  };

  return (
    <div>
      {/* Header Section */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono-tech text-xs tracking-wide text-[#60A5FA]">
              {contact.kicker}
            </p>
            <h1 className="headline-balance text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#FFFFFF]">
              {contact.title}
            </h1>
            <p className="text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {contact.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Guidance Column */}
            <div className="space-y-8 lg:col-span-5">
              {/* Live Database & Login Sync Card */}
              <div className="rounded-[20px] border border-[var(--nv-border-accent)] bg-[#050810] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Database className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <h2 className="text-sm font-semibold text-[#FFFFFF]">
                      {user
                        ? language === 'ar'
                          ? 'مربوط ببوابة العملاء السحابية'
                          : 'Connected to Cloud Workspace'
                        : contact.demoBannerTitle}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                      {user
                        ? language === 'ar'
                          ? 'أنت مسجل الدخول الآن؛ سيتم حفظ طلبك مباشرة في قاعدة بيانات نيرافيم السحابية.'
                          : 'Signed in as ' +
                            (user.displayName || user.email) +
                            '. Submitted briefs persist directly to Firestore.'
                        : contact.demoBannerBody}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {user
                      ? language === 'ar'
                        ? 'عرض طلباتي المحفوظة'
                        : 'View Saved Project Briefs'
                      : language === 'ar'
                        ? 'تسجيل الدخول لحفظ الطلبات'
                        : 'Sign in with Google to Save'}
                  </span>
                </button>
              </div>

              <div className="space-y-5">
                <h2 className="text-xl font-semibold text-[#FFFFFF]">
                  {contact.guidanceTitle}
                </h2>
                <div className="divide-y divide-[var(--nv-border-subtle)] border-y border-[var(--nv-border-subtle)]">
                  {contact.guidanceItems.map((item) => (
                    <div key={item.index} className="space-y-1.5 py-5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-tech text-xs text-[#60A5FA]">
                          {item.index}
                        </span>
                        <h3 className="text-base font-semibold text-[#FFFFFF]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Form / Confirmation Column */}
            <div className="lg:col-span-7">
              {submittedBrief ? (
                <div
                  className="space-y-6 rounded-[20px] border border-[#3B82F6]/50 bg-[#050810] p-6 sm:p-10"
                  role="status"
                  aria-live="polite"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-[#10B981]">
                      <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <h2 className="text-xl font-semibold text-[#FFFFFF]">
                        {form.confirmation.title}
                      </h2>
                    </div>
                    <p className="text-sm leading-relaxed text-[#CBD5E1]">
                      {savedDocId
                        ? language === 'ar'
                          ? `تم حفظ الملف في قاعدة البيانات السحابية بنجاح (رقم المرجع: ${savedDocId}).`
                          : `Saved directly to Firestore Cloud Database (Reference ID: ${savedDocId}).`
                        : form.confirmation.notice}
                    </p>
                  </div>

                  {/* Cloud Persistence Status Banner */}
                  {savingToCloud && (
                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#090E1A] px-4 py-3 text-xs text-[#60A5FA]">
                      <Cloud className="h-4 w-4 animate-pulse" aria-hidden="true" />
                      <span>
                        {language === 'ar'
                          ? 'جارٍ الحفظ في قاعدة البيانات...'
                          : 'Saving brief to Firestore...'}
                      </span>
                    </div>
                  )}

                  {cloudError && (
                    <div className="flex items-center gap-2 rounded-xl border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-3 text-xs text-[#FB923C]">
                      <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{cloudError}</span>
                    </div>
                  )}

                  {!user && !savedDocId && !savingToCloud && (
                    <div className="flex flex-col gap-3 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs leading-relaxed text-[#FFFFFF]">
                        {language === 'ar'
                          ? 'سجّل الدخول بحساب Google لحفظ هذا الطلب في بوابة العملاء السحابية.'
                          : 'Sign in with Google to save this brief permanently to your Cloud Workspace.'}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleSignInAndSave()}
                        className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#10B981] bg-[#10B981] px-4 py-1.5 text-xs font-semibold text-[#000000] transition-colors hover:bg-[#34D399]"
                      >
                        <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {language === 'ar' ? 'تسجيل الدخول والحفظ' : 'Sign In & Save'}
                        </span>
                      </button>
                    </div>
                  )}

                  <div className="space-y-4 border-t border-white/10 pt-6">
                    <h3 className="font-mono-tech text-xs text-[#60A5FA]">
                      {form.confirmation.summaryHeading}
                    </h3>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#94A3B8]">{form.nameLabel}</dt>
                        <dd className="mt-1 text-sm font-medium text-[#FFFFFF]">
                          {submittedBrief.name}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#94A3B8]">{form.emailLabel}</dt>
                        <dd className="mt-1 text-sm font-medium text-[#FFFFFF]">
                          {submittedBrief.email}
                        </dd>
                      </div>
                      {submittedBrief.company && (
                        <div>
                          <dt className="text-xs text-[#94A3B8]">{form.companyLabel}</dt>
                          <dd className="mt-1 text-sm font-medium text-[#FFFFFF]">
                            {submittedBrief.company}
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-xs text-[#94A3B8]">{form.projectTypeLabel}</dt>
                        <dd className="mt-1 text-sm font-medium text-[#FFFFFF]">
                          {getLabelForValue(form.projectTypes, submittedBrief.projectType)}
                        </dd>
                      </div>
                      {submittedBrief.domainFocus && (
                        <div>
                          <dt className="text-xs text-[#94A3B8]">
                            {language === 'ar' ? 'القطاع المستهدف' : 'Target Sector'}
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-[#FB923C]">
                            {submittedBrief.domainFocus}
                          </dd>
                        </div>
                      )}
                      {submittedBrief.budgetRange && (
                        <div>
                          <dt className="text-xs text-[#94A3B8]">{form.budgetLabel}</dt>
                          <dd className="mt-1 text-sm font-medium text-[#FFFFFF]">
                            {getLabelForValue(form.budgetRanges, submittedBrief.budgetRange)}
                          </dd>
                        </div>
                      )}
                    </dl>
                    <div className="pt-2">
                      <dt className="text-xs text-[#94A3B8]">{form.descriptionLabel}</dt>
                      <dd className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-[#FFFFFF]">
                        {submittedBrief.description}
                      </dd>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="nv-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
                    >
                      {copied ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>
                        {copied ? form.confirmation.copiedButton : form.confirmation.copyButton}
                      </span>
                    </button>

                    {savedDocId && (
                      <button
                        type="button"
                        onClick={onOpenAuth}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#10B981]/60 px-6 py-2.5 text-sm font-semibold text-[#10B981] transition-all hover:bg-[#10B981]/15"
                      >
                        <Database className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {language === 'ar' ? 'فتح بوابة العملاء' : 'Open Workspace'}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-all hover:border-[#3B82F6]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{form.confirmation.resetButton}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => void handleSubmit(e)}
                  noValidate
                  className="space-y-6 rounded-[20px] border border-white/10 bg-[#050810] p-6 sm:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#94A3B8]">{form.requiredNote}</p>
                    {formData.domainFocus && (
                      <span className="rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-3 py-1 font-mono-tech text-[11px] text-[#60A5FA]">
                        {formData.domainFocus}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Name */}
                    <div className="space-y-2">
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        {form.nameLabel}{' '}
                        <span className="text-[#F97316]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder={form.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                        className={`min-h-[44px] w-full rounded-xl border bg-[#0F1626] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#94A3B8]/70 transition-colors focus:border-[#3B82F6] focus:outline-none ${
                          errors.name ? 'border-[#F97316]' : 'border-white/15'
                        }`}
                      />
                      {errors.name && (
                        <p id="inquiry-name-error" role="alert" className="text-xs text-[#FB923C]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        {form.emailLabel}{' '}
                        <span className="text-[#F97316]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        dir="ltr"
                        required
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder={form.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                        className={`min-h-[44px] w-full rounded-xl border bg-[#0F1626] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#94A3B8]/70 transition-colors focus:border-[#3B82F6] focus:outline-none ${
                          errors.email ? 'border-[#F97316]' : 'border-white/15'
                        }`}
                      />
                      {errors.email && (
                        <p id="inquiry-email-error" role="alert" className="text-xs text-[#FB923C]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Company (optional) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="inquiry-company"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        {form.companyLabel}
                      </label>
                      <span className="text-xs text-[#94A3B8]">{form.companyOptional}</span>
                    </div>
                    <input
                      id="inquiry-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      placeholder={form.companyPlaceholder}
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0F1626] px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#94A3B8]/70 transition-colors focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Project Type */}
                    <div className="space-y-2">
                      <label
                        htmlFor="inquiry-project-type"
                        className="block text-sm font-medium text-[#FFFFFF]"
                      >
                        {form.projectTypeLabel}{' '}
                        <span className="text-[#F97316]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <select
                        id="inquiry-project-type"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={(e) => handleFieldChange('projectType', e.target.value)}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={
                          errors.projectType ? 'inquiry-project-type-error' : undefined
                        }
                        className={`min-h-[44px] w-full rounded-xl border bg-[#0F1626] px-4 py-2.5 text-sm text-[#FFFFFF] transition-colors focus:border-[#3B82F6] focus:outline-none ${
                          errors.projectType ? 'border-[#F97316]' : 'border-white/15'
                        }`}
                      >
                        <option value="">{form.projectTypePlaceholder}</option>
                        {form.projectTypes.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p
                          id="inquiry-project-type-error"
                          role="alert"
                          className="text-xs text-[#FB923C]"
                        >
                          {errors.projectType}
                        </p>
                      )}
                    </div>

                    {/* Budget Range (optional) */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="inquiry-budget"
                          className="block text-sm font-medium text-[#FFFFFF]"
                        >
                          {form.budgetLabel}
                        </label>
                        <span className="text-xs text-[#94A3B8]">{form.budgetOptional}</span>
                      </div>
                      <select
                        id="inquiry-budget"
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={(e) => handleFieldChange('budgetRange', e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0F1626] px-4 py-2.5 text-sm text-[#FFFFFF] transition-colors focus:border-[#3B82F6] focus:outline-none"
                      >
                        <option value="">{form.budgetPlaceholder}</option>
                        {form.budgetRanges.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-2">
                    <label
                      htmlFor="inquiry-description"
                      className="block text-sm font-medium text-[#FFFFFF]"
                    >
                      {form.descriptionLabel}{' '}
                      <span className="text-[#F97316]" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <textarea
                      id="inquiry-description"
                      name="description"
                      rows={5}
                      required
                      value={formData.description}
                      onChange={(e) => handleFieldChange('description', e.target.value)}
                      placeholder={form.descriptionPlaceholder}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description ? 'inquiry-description-error' : undefined
                      }
                      className={`w-full rounded-xl border bg-[#0F1626] px-4 py-3 text-sm leading-relaxed text-[#FFFFFF] placeholder:text-[#94A3B8]/70 transition-colors focus:border-[#3B82F6] focus:outline-none ${
                        errors.description ? 'border-[#F97316]' : 'border-white/15'
                      }`}
                    />
                    {errors.description && (
                      <p
                        id="inquiry-description-error"
                        role="alert"
                        className="text-xs text-[#FB923C]"
                      >
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="nv-btn-primary inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-7 py-3 text-sm font-semibold sm:w-auto"
                    >
                      {form.submitLabel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
