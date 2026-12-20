const RECIPIENT = process.env.CONTACT_RECIPIENT || 'eyal.a@optix-online.com';
const FROM_ADDRESS = process.env.RESEND_FROM || 'Ophtalmic Compagnie <onboarding@resend.dev>';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request): Promise<Response> {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: 'Configuration e-mail manquante (RESEND_API_KEY).' },
        { status: 500 }
      );
    }

    const body = (await request.json()) as {
      profile?: string;
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
      honeypot?: string;
    };

    // Anti-spam honeypot check
    if (body.honeypot) {
      return Response.json({ ok: true });
    }

    const profile = (body.profile || 'Contact').trim();
    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const phone = (body.phone || '').trim();
    const message = (body.message || '').trim();

    if (!name || !email || !message) {
      return Response.json(
        { error: 'Veuillez renseigner votre nom, votre e-mail et votre message.' },
        { status: 400 }
      );
    }

    const subject = `Nouvelle demande de contact — ${profile} · ${name}`;

    const text = [
      'Nouvelle demande reçue depuis le site Ophtalmic Compagnie',
      '------------------------------------------------------------',
      `Profil       : ${profile}`,
      `Nom & Prénom : ${name}`,
      `Email        : ${email}`,
      `Téléphone    : ${phone || 'Non renseigné'}`,
      '',
      'Message :',
      message,
    ].join('\n');

    const html = `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:0;background-color:#f5f3ee;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#141418;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f5f3ee;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border:1px solid #e5e1d8;">
          <tr>
            <td style="background-color:#0b0b0f;padding:28px 32px;border-bottom:2px solid #bfa46c;">
              <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#d6c193;margin-bottom:6px;">
                OPHTALMIC COMPAGNIE · FORMULAIRE DE CONTACT
              </div>
              <div style="font-family:Georgia,serif;font-size:24px;color:#ffffff;font-weight:400;line-height:1.2;">
                Nouvelle demande de contact
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 12px 32px;font-size:14px;line-height:1.6;color:#3f3f46;">
              Vous avez reçu une nouvelle demande depuis le site web <strong>Ophtalmic Compagnie</strong>. Voici les informations transmises :
            </td>
          </tr>
          <tr>
            <td style="padding:8px 32px 24px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #ece9e1;color:#8c7648;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;width:150px;">Profil</td>
                  <td style="padding:10px 0;border-bottom:1px solid #ece9e1;color:#141418;font-weight:600;">${escapeHtml(profile)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #ece9e1;color:#8c7648;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;">Nom &amp; Prénom</td>
                  <td style="padding:10px 0;border-bottom:1px solid #ece9e1;color:#141418;">${escapeHtml(name)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #ece9e1;color:#8c7648;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;">E-mail</td>
                  <td style="padding:10px 0;border-bottom:1px solid #ece9e1;"><a href="mailto:${escapeHtml(email)}" style="color:#0b0b0f;text-decoration:underline;">${escapeHtml(email)}</a></td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #ece9e1;color:#8c7648;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;">Téléphone</td>
                  <td style="padding:10px 0;border-bottom:1px solid #ece9e1;color:#141418;">${escapeHtml(phone || 'Non renseigné')}</td>
                </tr>
              </table>

              <div style="margin-top:22px;padding:18px 20px;background-color:#f8f6f1;border-left:3px solid #bfa46c;">
                <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#8c7648;margin-bottom:8px;">
                  Message
                </div>
                <div style="font-size:14px;line-height:1.65;color:#141418;white-space:pre-wrap;">${escapeHtml(message)}</div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 32px 24px 32px;font-size:12px;color:#71717a;border-top:1px solid #ece9e1;">
              Répondez directement à cet e-mail pour contacter ${escapeHtml(name)} (${escapeHtml(email)}).
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [RECIPIENT],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    const resendData = await resendRes.json().catch(() => ({}));
    if (!resendRes.ok) {
      return Response.json(
        { error: resendData.message || 'Échec de l’envoi via Resend.' },
        { status: resendRes.status }
      );
    }

    return Response.json({ ok: true, id: resendData.id });
  } catch {
    return Response.json(
      { error: 'Erreur interne lors de l’envoi du message.' },
      { status: 500 }
    );
  }
}
