'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  Loader2,
  TerminalSquare,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { az } from '@/i18n/az';
import { ApiError } from '@/lib/api/http';
import { ROUTES } from '@/lib/constants/routes';
import { useSession } from '@/lib/hooks/useSession';
import { useOnboardingStore } from '@/lib/stores/onboarding-store';
import { useToastStore } from '@/lib/stores/toast-store';
import { cn } from '@/lib/utils/cn';

interface AuthFormValues {
  name?: string;
  email: string;
  password: string;
}

function createAuthSchema(isRegister: boolean) {
  return z
    .object({
      name: z.string().optional(),
      email: z
        .string()
        .trim()
        .min(1, az.auth.validation.emailRequired)
        .email(az.auth.validation.emailInvalid),
      password: z
        .string()
        .min(1, az.auth.validation.passwordRequired)
        .min(6, az.auth.validation.passwordMin),
    })
    .superRefine((data, ctx) => {
      if (isRegister && (!data.name || data.name.trim().length === 0)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['name'],
          message: az.auth.validation.nameRequired,
        });
      }
    });
}

interface AuthScreenProps {
  mode: 'login' | 'register';
}

export function AuthScreen({ mode }: AuthScreenProps) {
  const isRegister = mode === 'register';
  const router = useRouter();
  const { login, register: registerUser, isLoggingIn, isRegistering } =
    useSession();
  const pushToast = useToastStore((state) => state.pushToast);
  const resetOnboarding = useOnboardingStore((state) => state.resetOnboarding);

  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(createAuthSchema(isRegister)),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const isBusy =
    form.formState.isSubmitting || isLoggingIn || isRegistering;

  async function onSubmit(values: AuthFormValues) {
    setFormError(null);
    try {
      if (isRegister) {
        await registerUser({
          name: (values.name ?? '').trim(),
          email: values.email,
          password: values.password,
          preferredTrackId: 'track-csharp',
        });
        resetOnboarding();
        router.push(ROUTES.onboarding);
      } else {
        await login({
          email: values.email,
          password: values.password,
        });
        router.push(ROUTES.panel);
      }
    } catch (error) {
      if (error instanceof ApiError) {
        setFormError(error.message);
      } else {
        setFormError(az.errors.genericSubmit);
      }
    }
  }

  function handleGoogleClick() {
    pushToast(az.auth.googleUnavailable, 'info');
  }

  const inputBaseClass =
    'h-10 w-full rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-app)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]';

  return (
    <div className="grid min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)] lg:grid-cols-2">
      {/* Left column: Auth Form */}
      <div className="flex flex-col justify-between px-4 py-8 sm:px-8 lg:px-12">
        <div>
          <Link
            href={ROUTES.home}
            className="inline-flex items-center gap-2 rounded-[6px] text-[14px] font-semibold text-[var(--text-primary)]"
          >
            <TerminalSquare
              className="h-4 w-4 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{az.brand.name}</span>
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-[380px] py-10">
          <div className="mb-6 space-y-1">
            <h1 className="text-[24px] leading-tight font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {isRegister ? az.pages.register.title : az.pages.login.title}
            </h1>
            <p className="text-[14px] text-[var(--text-muted)]">
              {isRegister
                ? az.pages.register.subtitle
                : az.pages.login.subtitle}
            </p>
          </div>

          {formError ? (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2 rounded-[6px] border border-[var(--semantic-error)]/40 bg-[var(--semantic-error-muted)] px-3 py-2.5 text-[14px] text-[var(--semantic-error)]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{formError}</span>
            </div>
          ) : null}

          <form
            noValidate
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
          >
            {isRegister ? (
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-name"
                  className="block text-[14px] font-medium text-[var(--text-primary)]"
                >
                  {az.auth.nameLabel}
                </label>
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  placeholder={az.auth.namePlaceholder}
                  aria-invalid={Boolean(form.formState.errors.name)}
                  className={cn(
                    inputBaseClass,
                    form.formState.errors.name &&
                      'border-[var(--semantic-error)]'
                  )}
                  {...form.register('name')}
                />
                {form.formState.errors.name?.message ? (
                  <p
                    role="alert"
                    className="text-[12px] text-[var(--semantic-error)]"
                  >
                    {form.formState.errors.name.message}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="space-y-1.5">
              <label
                htmlFor="auth-email"
                className="block text-[14px] font-medium text-[var(--text-primary)]"
              >
                {az.auth.emailLabel}
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                placeholder={az.auth.emailPlaceholder}
                aria-invalid={Boolean(form.formState.errors.email)}
                className={cn(
                  inputBaseClass,
                  form.formState.errors.email &&
                    'border-[var(--semantic-error)]'
                )}
                {...form.register('email')}
              />
              {form.formState.errors.email?.message ? (
                <p
                  role="alert"
                  className="text-[12px] text-[var(--semantic-error)]"
                >
                  {form.formState.errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="auth-password"
                className="block text-[14px] font-medium text-[var(--text-primary)]"
              >
                {az.auth.passwordLabel}
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={
                    isRegister ? 'new-password' : 'current-password'
                  }
                  placeholder={az.auth.passwordPlaceholder}
                  aria-invalid={Boolean(form.formState.errors.password)}
                  className={cn(
                    inputBaseClass,
                    'pr-10',
                    form.formState.errors.password &&
                      'border-[var(--semantic-error)]'
                  )}
                  {...form.register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? az.auth.hidePassword : az.auth.showPassword
                  }
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-[6px] p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {form.formState.errors.password?.message ? (
                <p
                  role="alert"
                  className="text-[12px] text-[var(--semantic-error)]"
                >
                  {form.formState.errors.password.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              disabled={isBusy}
              className="h-10 w-full gap-2 rounded-[8px] bg-[var(--accent)] text-[14px] font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {isBusy ? (
                <Loader2
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
              ) : null}
              <span>
                {isRegister ? az.auth.registerSubmit : az.auth.loginSubmit}
              </span>
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span className="text-[12px] text-[var(--text-subtle)]">
              {az.auth.dividerOr}
            </span>
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleGoogleClick}
            className="h-10 w-full rounded-[8px] border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
          >
            {az.auth.googleCta}
          </Button>

          <p className="mt-6 text-center text-[14px] text-[var(--text-muted)]">
            {isRegister ? az.auth.hasAccount : az.auth.noAccount}{' '}
            <Link
              href={isRegister ? ROUTES.login : ROUTES.register}
              className="font-medium text-[var(--accent)] hover:underline"
            >
              {isRegister ? az.auth.goToLogin : az.auth.goToRegister}
            </Link>
          </p>
        </div>

        <div className="text-[12px] text-[var(--text-subtle)]">
          {az.brand.name} · {az.common.betaBadge}
        </div>
      </div>

      {/* Right column: Product summary on dark surface */}
      <aside className="hidden flex-col justify-center border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] px-12 py-16 lg:flex">
        <div className="mx-auto max-w-md space-y-6">
          <div className="space-y-2">
            <span className="inline-block rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-muted)]">
              {az.brand.name}
            </span>
            <h2 className="text-[24px] leading-snug font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {az.auth.asideTitle}
            </h2>
            <p className="prose-reading text-[var(--text-muted)]">
              {az.auth.asideDescription}
            </p>
          </div>

          <ul className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
            {az.auth.asidePoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[14px] text-[var(--text-primary)]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-[var(--accent-muted)] text-[var(--accent)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-[var(--text-muted)]">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
