export const WEB3FORMS_ACCESS_KEY = 'f755e7b7-aaa0-4a8e-bbe9-21fa728a5f54';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export interface Web3FormResult {
  ok: boolean;
  viaFallback: boolean;
}

function submitViaHiddenIframe(fields: Record<string, string>): void {
  const iframeName = `web3forms_frame_${Date.now()}`;
  const iframe = document.createElement('iframe');
  iframe.name = iframeName;
  iframe.style.display = 'none';
  document.body.appendChild(iframe);

  const form = document.createElement('form');
  form.method = 'POST';
  form.action = WEB3FORMS_ENDPOINT;
  form.target = iframeName;
  form.style.display = 'none';

  const redirectUrl = `${window.location.origin}/form-received`;
  const payload: Record<string, string> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    redirect: redirectUrl,
    ...fields,
  };

  for (const [key, value] of Object.entries(payload)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = key;
    input.value = value;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();

  window.setTimeout(() => {
    form.remove();
    iframe.remove();
  }, 8000);
}

export async function submitWeb3Form(
  fields: Record<string, string>
): Promise<Web3FormResult> {
  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    ...fields,
  };

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const json = (await response.json()) as { success?: boolean };
      if (json.success) {
        return { ok: true, viaFallback: false };
      }
    }

    // Fallback to native HTML form POST into hidden iframe with /form-received redirect
    submitViaHiddenIframe(fields);
    return { ok: true, viaFallback: true };
  } catch {
    // CORS or network block fallback
    submitViaHiddenIframe(fields);
    return { ok: true, viaFallback: true };
  }
}
