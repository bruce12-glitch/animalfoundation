export interface ErrorEventLike {
  filename?: string;
  message?: string;
  error?: { stack?: string } | null;
}

const EXTENSION_SCHEME_PATTERN = /(?:chrome|moz|safari-web)-extension:\/\//i;

export function isThirdPartyExtensionError(event: ErrorEventLike): boolean {
  const filename = event.filename ?? '';
  const stack = event.error?.stack ?? '';
  const message = event.message ?? '';

  if (EXTENSION_SCHEME_PATTERN.test(filename) || EXTENSION_SCHEME_PATTERN.test(stack)) {
    return true;
  }

  if (
    message.includes('Cannot set property fetch of #<Window>') &&
    EXTENSION_SCHEME_PATTERN.test(stack || filename)
  ) {
    return true;
  }

  return false;
}

export function installExtensionErrorGuard(): () => void {
  const handleError = (event: ErrorEvent) => {
    if (isThirdPartyExtensionError(event)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  window.addEventListener('error', handleError, true);
  return () => {
    window.removeEventListener('error', handleError, true);
  };
}
