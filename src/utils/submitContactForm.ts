const DEFAULT_FORM_ENDPOINT = 'https://formsubmit.co/ajax/contact@lyranova.co';

type ContactFields = Record<string, string> & { email: string };

interface SubmitContactFormOptions {
  fields: ContactFields;
  subject: string;
  sourcePath: string;
}

export async function submitContactForm({
  fields,
  subject,
  sourcePath,
}: SubmitContactFormOptions): Promise<void> {
  const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || DEFAULT_FORM_ENDPOINT;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...fields,
      _subject: subject,
      _replyto: fields.email,
      _template: 'table',
      _honey: '',
      _url: `https://www.lyranova.co${sourcePath}`,
    }),
  });

  let result: { success?: boolean | string; message?: string } | undefined;
  try {
    result = await response.json();
  } catch {
    result = undefined;
  }

  if (!response.ok || result?.success === false || result?.success === 'false') {
    throw new Error(result?.message || 'The enquiry could not be sent.');
  }
}
