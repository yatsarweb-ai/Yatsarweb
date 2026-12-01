'use client';

import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, X } from 'lucide-react';
import OfficialLogo from './official-logo';
import headerStyles from './landing-hero.module.css';
import styles from './navigation-menu.module.css';

const links = [
  ['Inicio', 'inicio'],
  ['Proyectos', 'proyectos'],
  ['Servicios', 'servicios'],
  ['Reseñas', 'resenas'],
  ['Detrás de Yatsar', 'sobre-mi'],
  ['Contacto', 'contacto'],
];

export default function NavigationMenu({ home = false }: { home?: boolean }) {
  const router = useRouter();
  const dialogId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frame = useRef<number | null>(null);
  const previousOverflow = useRef<string | null>(null);
  const previousGutter = useRef<string | null>(null);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [notice, setNotice] = useState('');
  const [keyboardFocus, setKeyboardFocus] = useState(false);

  const restoreScroll = () => {
    if (previousOverflow.current !== null) {
      document.documentElement.style.overflow = previousOverflow.current;
      document.documentElement.style.scrollbarGutter =
        previousGutter.current || '';
      previousOverflow.current = null;
      previousGutter.current = null;
    }
  };

  useEffect(
    () => () => {
      if (closing.current) clearTimeout(closing.current);
      if (frame.current) cancelAnimationFrame(frame.current);
      if (previousOverflow.current !== null) {
        document.documentElement.style.overflow = previousOverflow.current;
        document.documentElement.style.scrollbarGutter =
          previousGutter.current || '';
      }
    },
    [],
  );

  function show(event: MouseEvent<HTMLButtonElement>) {
    setKeyboardFocus(event.detail === 0);
    setExiting(false);
    if (closing.current) clearTimeout(closing.current);
    previousOverflow.current ??= document.documentElement.style.overflow;
    previousGutter.current ??= document.documentElement.style.scrollbarGutter;
    if (window.innerWidth > document.documentElement.clientWidth)
      document.documentElement.style.scrollbarGutter = 'stable';
    document.documentElement.style.overflow = 'hidden';
    dialog.current?.showModal();
    setOpen(true);
    frame.current = requestAnimationFrame(() => {
      frame.current = requestAnimationFrame(() => setVisible(true));
    });
  }

  function hide(afterClose?: () => void) {
    if (frame.current) cancelAnimationFrame(frame.current);
    setExiting(true);
    setVisible(false);
    if (closing.current) clearTimeout(closing.current);
    closing.current = setTimeout(
      () => {
        dialog.current?.close();
        restoreScroll();
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
        afterClose?.();
      },
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 440,
    );
  }

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    const href = event.currentTarget.getAttribute('href')!;
    // Let the scroll lock and Lenis settle before following a section anchor.
    hide(() => router.push(href));
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={headerStyles.menuButton}
        aria-label="Abrir menú"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-expanded={open}
        onClick={show}
      >
        MENÚ
        <span className={headerStyles.menuDots} aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      <dialog
        id={dialogId}
        ref={dialog}
        className={styles.dialog}
        data-visible={visible}
        data-exiting={exiting}
        data-keyboard={keyboardFocus}
        data-lenis-prevent
        aria-label="Menú de Yatsar"
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          setKeyboardFocus(true);
          const controls = event.currentTarget.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled])',
          );
          const current = Array.from(controls).findIndex(
            (control) => control === document.activeElement,
          );
          event.preventDefault();
          const next =
            (current + (event.shiftKey ? -1 : 1) + controls.length) %
            controls.length;
          controls[next]?.focus();
        }}
        onCancel={(event) => {
          event.preventDefault();
          hide();
        }}
        onPointerDown={() => setKeyboardFocus(false)}
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            (event.target as HTMLElement).hasAttribute('data-menu-scrim')
          )
            hide();
        }}
      >
        <div className={styles.scrim} data-menu-scrim aria-hidden="true" />
        <button
          type="button"
          className={styles.close}
          onClick={() => hide()}
          aria-label="Cerrar menú"
          autoFocus
        >
          <span>CERRAR</span>
          <X size={18} aria-hidden="true" />
        </button>
        <div className={styles.stack}>
          <nav
            className={`${styles.card} ${styles.navigation}`}
            aria-label="Navegación principal"
          >
            {links.map(([label, id], index) => (
              <Link
                key={id}
                href={
                  id === 'proyectos' ? '/proyectos' : `${home ? '' : '/'}#${id}`
                }
                className={styles.option}
                style={{
                  transitionDelay: visible ? `${60 + index * 30}ms` : '0ms',
                }}
                onClick={navigate}
              >
                {label}
              </Link>
            ))}
          </nav>
          <section
            className={`${styles.card} ${styles.emailCard}`}
            aria-labelledby="menu-email-title"
          >
            <h2 id="menu-email-title">Dejanos tu correo</h2>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                // No endpoint is configured yet. Never report an unrecorded subscription.
                setNotice('El envío todavía no está disponible.');
              }}
            >
              <label className={styles.srOnly} htmlFor="menu-email">
                Tu correo electrónico
              </label>
              <div className={styles.field}>
                <input
                  id="menu-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nombre@correo.com"
                  required
                  aria-describedby="menu-email-status"
                />
                <button type="submit" aria-label="Enviar correo">
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
              <p id="menu-email-status" className={styles.notice} role="status">
                {notice || 'Próximamente disponible.'}
              </p>
            </form>
          </section>
          <Link
            href={home ? '#inicio' : '/#inicio'}
            onClick={navigate}
            className={`${styles.card} ${styles.logoCard}`}
            aria-label="Yatsar, volver al inicio"
          >
            <OfficialLogo className={styles.logo} />
          </Link>
        </div>
      </dialog>
    </>
  );
}
