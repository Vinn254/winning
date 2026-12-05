const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '12kb' }));
app.use(express.static(path.join(__dirname)));

const ENQUIRIES_FILE = path.join(__dirname, 'local-enquiries.json');

function loadEnquiries() {
    try {
        if (fs.existsSync(ENQUIRIES_FILE)) {
            return JSON.parse(fs.readFileSync(ENQUIRIES_FILE, 'utf8'));
        }
    } catch (e) {
        console.error('Error loading enquiries:', e);
    }
    return [];
}

function saveEnquiries(enquiries) {
    try {
        fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2));
    } catch (e) {
        console.error('Error saving enquiries:', e);
    }
}

function text(value, maxLength) {
    return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

app.post('/api/contact', (req, res) => {
    const origin = req.headers.origin;
    const host = req.headers.host;
    if (!origin || !host) {
        return res.status(403).json({ error: 'Submit this form from the website.' });
    }
    try {
        if (new URL(origin).host.toLowerCase() !== host.toLowerCase()) {
            return res.status(403).json({ error: 'Submit this form from the website.' });
        }
    } catch (e) {
        return res.status(403).json({ error: 'Submit this form from the website.' });
    }

    const body = req.body;
    if (!body) return res.status(400).json({ error: 'Please submit a valid enquiry.' });

    if (text(body.website, 200)) return res.status(202).json({ ok: true });

    const enquiry = {
        id: crypto.randomUUID(),
        name: text(body.name, 100),
        email: text(body.email, 254).toLowerCase(),
        phone: text(body.phone, 40),
        service: text(body.service, 120),
        message: text(body.message, 5000),
        email_status: 'pending',
        read_at: null,
        replied_at: null,
        reply_subject: null,
        reply_message: null,
        created_at: new Date().toISOString()
    };

    if (!enquiry.name || !enquiry.email || !enquiry.service || !enquiry.message) {
        return res.status(400).json({ error: 'Please complete your name, email, service and message.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (enquiry.phone && !/^[0-9+().\-\s]+$/.test(enquiry.phone)) {
        return res.status(400).json({ error: 'Please provide a valid phone number.' });
    }

    const enquiries = loadEnquiries();
    enquiries.unshift(enquiry);
    saveEnquiries(enquiries);

    console.log('New enquiry saved:', enquiry.name, enquiry.email);
    return res.status(200).json({ ok: true });
});

app.get('/api/enquiries', (req, res) => {
    const enquiries = loadEnquiries();
    res.json(enquiries.slice(0, 100));
});

app.patch('/api/enquiries/:id', (req, res) => {
    const enquiries = loadEnquiries();
    const index = enquiries.findIndex(e => e.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Enquiry not found' });
    }
    enquiries[index] = { ...enquiries[index], ...req.body };
    saveEnquiries(enquiries);
    res.json(enquiries[index]);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Admin panel: http://localhost:${PORT}/admin.html`);
});