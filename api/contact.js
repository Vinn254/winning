const DEFAULT_TO_EMAIL = 'winningugckenya@gmail.com';
const MAX_BODY_BYTES = 12 * 1024;

function respond(res, status, body) {
    res.status(status).json(body);
}

function readBody(req) {
    if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) return req.body;
    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body);
        } catch (error) {
            return null;
        }
    }
    return null;
}

function text(value, maxLength) {
    return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

async function responseDetails(response) {
    const body = await response.text();
    return body.slice(0, 1000);
}

async function updateEmailStatus(supabaseUrl, secretKey, enquiryId, emailStatus) {
    const response = await fetch(
        supabaseUrl + '/rest/v1/contact_enquiries?id=eq.' + encodeURIComponent(enquiryId),
        {
            method: 'PATCH',
            headers: {
                apikey: secretKey,
                'Content-Type': 'application/json',
                Prefer: 'return=minimal'
            },
            body: JSON.stringify({ email_status: emailStatus })
        }
    );
    if (!response.ok) throw new Error('Supabase status update returned HTTP ' + response.status);
}

module.exports = async function contact(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return respond(res, 405, { error: 'Method not allowed.' });
    }

    const origin = req.headers.origin;
    const host = req.headers.host;
    if (!origin || !host) return respond(res, 403, { error: 'Submit this form from the website.' });
    try {
        if (new URL(origin).host.toLowerCase() !== host.toLowerCase()) {
            return respond(res, 403, { error: 'Submit this form from the website.' });
        }
    } catch (error) {
        return respond(res, 403, { error: 'Submit this form from the website.' });
    }

    const contentLength = Number(req.headers['content-length'] || 0);
    if (contentLength > MAX_BODY_BYTES) return respond(res, 413, { error: 'Your message is too large.' });
    const body = readBody(req);
    if (!body) return respond(res, 400, { error: 'Please submit a valid enquiry.' });
    if (Buffer.byteLength(JSON.stringify(body), 'utf8') > MAX_BODY_BYTES) {
        return respond(res, 413, { error: 'Your message is too large.' });
    }
    if (text(body.website, 200)) return respond(res, 202, { ok: true });

    const enquiry = {
        name: text(body.name, 100),
        email: text(body.email, 254).toLowerCase(),
        phone: text(body.phone, 40),
        service: text(body.service, 120),
        message: text(body.message, 5000)
    };
    if (!enquiry.name || !enquiry.email || !enquiry.service || !enquiry.message) {
        return respond(res, 400, { error: 'Please complete your name, email, service and message.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
        return respond(res, 400, { error: 'Please provide a valid email address.' });
    }
    if (enquiry.phone && !/^[0-9+().\-\s]+$/.test(enquiry.phone)) {
        return respond(res, 400, { error: 'Please provide a valid phone number.' });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY;
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;
    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
    if (!supabaseUrl || !secretKey) {
        console.error('Supabase contact service configuration is incomplete.');
        return respond(res, 503, { error: 'The enquiry service is not configured yet. Please email winningugckenya@gmail.com or call 0758 413 152.' });
    }

    let supabaseBase;
    try {
        supabaseBase = new URL(supabaseUrl);
        if (supabaseBase.protocol !== 'https:') throw new Error('SUPABASE_URL must use HTTPS.');
    } catch (error) {
        console.error('Invalid Supabase URL configuration:', error.message);
        return respond(res, 503, { error: 'The enquiry service is temporarily unavailable. Please email or call us.' });
    }

    let insertResponse;
    try {
        insertResponse = await fetch(supabaseBase.origin + '/rest/v1/contact_enquiries', {
            method: 'POST',
            headers: {
                apikey: secretKey,
                'Content-Type': 'application/json',
                Prefer: 'return=representation'
            },
            body: JSON.stringify(enquiry)
        });
    } catch (error) {
        console.error('Unable to save contact enquiry:', error.message);
        return respond(res, 502, { error: 'We could not save your enquiry. Please email winningugckenya@gmail.com or call 0758 413 152.' });
    }
    if (!insertResponse.ok) {
        console.error('Supabase enquiry insert failed:', insertResponse.status, await responseDetails(insertResponse));
        return respond(res, 502, { error: 'We could not save your enquiry. Please email winningugckenya@gmail.com or call 0758 413 152.' });
    }

    let insertedRows;
    try {
        insertedRows = await insertResponse.json();
    } catch (error) {
        console.error('Supabase returned an invalid enquiry insert response.');
        return respond(res, 502, { error: 'We could not confirm that your enquiry was saved. Please email or call us.' });
    }
    const enquiryId = Array.isArray(insertedRows) && insertedRows[0] && insertedRows[0].id;
    if (!enquiryId) {
        console.error('Supabase did not return the saved enquiry ID.');
        return respond(res, 502, { error: 'We could not confirm that your enquiry was saved. Please email or call us.' });
    }

    if (!resendKey || !fromEmail) {
        console.error('Resend contact email configuration is incomplete.');
        try {
            await updateEmailStatus(supabaseBase.origin, secretKey, enquiryId, 'failed');
        } catch (error) {
            console.error('Unable to update unconfigured email status:', error.message);
        }
        return respond(res, 502, { error: 'Your enquiry was saved for our team, but email notifications are not configured yet. Please call 0758 413 152 if your request is urgent.' });
    }

    let emailResponse;
    try {
        emailResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: 'Bearer ' + resendKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: fromEmail,
                to: [toEmail],
                reply_to: enquiry.email,
                subject: 'New website enquiry',
                text: [
                    'Name: ' + enquiry.name,
                    'Email: ' + enquiry.email,
                    'Phone: ' + (enquiry.phone || 'Not provided'),
                    'Service: ' + enquiry.service,
                    '',
                    enquiry.message
                ].join('\n')
            })
        });
    } catch (error) {
        console.error('Email notification request failed:', error.message);
    }

    if (!emailResponse || !emailResponse.ok) {
        if (emailResponse) {
            console.error('Email notification failed:', emailResponse.status, await responseDetails(emailResponse));
        }
        try {
            await updateEmailStatus(supabaseBase.origin, secretKey, enquiryId, 'failed');
        } catch (error) {
            console.error('Unable to update failed email status:', error.message);
        }
        return respond(res, 502, { error: 'Your enquiry was saved for our team, but its email notification could not be sent. Please call 0758 413 152 if your request is urgent.' });
    }

    try {
        await updateEmailStatus(supabaseBase.origin, secretKey, enquiryId, 'sent');
    } catch (error) {
        console.error('Unable to update sent email status:', error.message);
    }
    return respond(res, 200, { ok: true });
};
