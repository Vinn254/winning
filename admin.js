(function () {
    'use strict';

    const status = document.getElementById('admin-status');
    const loginForm = document.getElementById('admin-login');
    const editor = document.getElementById('admin-editor');
    const fields = document.getElementById('content-fields');
    const enquiriesStatus = document.getElementById('enquiries-status');
    const enquiryList = document.getElementById('enquiry-list');
    const client = window.WinningSiteContent.getClient();
    let activeClient = client;
    let editableContent;

    function showError(message) {
        status.textContent = message;
        status.classList.add('is-error');
    }

    function showMessage(message) {
        status.textContent = message;
        status.classList.remove('is-error');
    }

    function formatError(error) {
        return error && error.message ? error.message : 'An unexpected error occurred.';
    }

    function clone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function humanize(value) {
        return String(value).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]/g, ' ')
            .replace(/\b\w/g, function (letter) { return letter.toUpperCase(); });
    }

    function fieldLabel(path) {
        return path.map(function (part, index) {
            if (typeof part !== 'number') return humanize(part);
            const collection = path[index - 1];
            const name = collection === 'projects' ? 'Project' :
                collection === 'members' ? 'Team member' :
                    collection === 'items' ? 'Testimonial' : 'Item';
            return name + ' ' + (part + 1);
        }).join(' / ');
    }

    function addTextField(path, value, isList, parent) {
        const wrapper = document.createElement('div');
        wrapper.className = 'admin-field';
        const label = document.createElement('label');
        const control = isList || value.length > 120 ? document.createElement('textarea') : document.createElement('input');
        const controlId = 'field-' + fields.querySelectorAll('.admin-field').length;
        label.htmlFor = controlId;
        label.textContent = fieldLabel(path);
        control.id = controlId;
        control.dataset.contentPath = JSON.stringify(path);
        if (isList) {
            control.dataset.contentType = 'string-list';
            control.value = value.join('\n');
            control.rows = Math.max(3, Math.min(7, value.length + 2));
        } else {
            control.value = value;
            if (path[path.length - 1] === 'slug') control.readOnly = true;
        }
        wrapper.append(label, control);
        parent.appendChild(wrapper);
    }

    function renderFields(value, parent, path) {
        Object.keys(value).forEach(function (key) {
            const fieldValue = value[key];
            const fieldPath = path.concat(key);
            if (typeof fieldValue === 'string') {
                addTextField(fieldPath, fieldValue, false, parent);
            } else if (Array.isArray(fieldValue)) {
                if (fieldValue.every(function (item) { return typeof item === 'string'; })) {
                    addTextField(fieldPath, fieldValue, true, parent);
                } else {
                    fieldValue.forEach(function (item, index) {
                        if (!item || typeof item !== 'object' || Array.isArray(item)) return;
                        const itemGroup = document.createElement('fieldset');
                        itemGroup.className = 'admin-item-group';
                        const itemLegend = document.createElement('legend');
                        const itemName = item.title || item.name || item.slug || ('Item ' + (index + 1));
                        itemLegend.textContent = String(itemName);
                        itemGroup.appendChild(itemLegend);
                        renderFields(item, itemGroup, fieldPath.concat(index));
                        parent.appendChild(itemGroup);
                    });
                }
            } else if (fieldValue && typeof fieldValue === 'object') {
                const nestedGroup = document.createElement('fieldset');
                nestedGroup.className = 'admin-nested-group';
                const legend = document.createElement('legend');
                legend.textContent = humanize(key);
                nestedGroup.appendChild(legend);
                renderFields(fieldValue, nestedGroup, fieldPath);
                parent.appendChild(nestedGroup);
            }
        });
    }

    function renderContentFields(content) {
        fields.replaceChildren();
        Object.keys(content).forEach(function (key) {
            const group = document.createElement('fieldset');
            group.className = 'admin-content-group';
            const legend = document.createElement('legend');
            legend.textContent = humanize(key);
            group.appendChild(legend);
            const value = content[key];
            if (Array.isArray(value)) {
                value.forEach(function (item, index) {
                    if (!item || typeof item !== 'object' || Array.isArray(item)) return;
                    const itemGroup = document.createElement('fieldset');
                    itemGroup.className = 'admin-item-group';
                    const itemLegend = document.createElement('legend');
                    itemLegend.textContent = String(item.title || item.name || item.slug || ('Item ' + (index + 1)));
                    itemGroup.appendChild(itemLegend);
                    renderFields(item, itemGroup, [key, index]);
                    group.appendChild(itemGroup);
                });
            } else if (value && typeof value === 'object') {
                renderFields(value, group, [key]);
            }
            fields.appendChild(group);
        });
    }

    function collectImageTargets(value, path, targets) {
        if (!value || typeof value !== 'object') return;
        Object.keys(value).forEach(function (key) {
            const nextPath = path.concat(Array.isArray(value) ? Number(key) : key);
            const entry = value[key];
            if (typeof entry === 'string' && /image/i.test(key)) {
                targets.push({ path: nextPath, label: fieldLabel(nextPath) });
            } else if (entry && typeof entry === 'object') {
                collectImageTargets(entry, nextPath, targets);
            }
        });
    }

    function renderImageTargets(content) {
        const select = document.getElementById('image-target');
        const targets = [];
        collectImageTargets(content, [], targets);
        select.replaceChildren();
        targets.forEach(function (target) {
            const option = document.createElement('option');
            option.value = JSON.stringify(target.path);
            option.textContent = target.label;
            select.appendChild(option);
        });
        if (!targets.length) showError('No image fields are available in the website content.');
    }

    function setPath(object, path, value) {
        const parent = path.slice(0, -1).reduce(function (current, part) {
            return current[part];
        }, object);
        parent[path[path.length - 1]] = value;
    }

    function contentFromFields() {
        const content = clone(editableContent);
        fields.querySelectorAll('[data-content-path]').forEach(function (control) {
            const path = JSON.parse(control.dataset.contentPath);
            const value = control.dataset.contentType === 'string-list' ?
                control.value.split(/\r?\n/).filter(function (entry) { return entry.length > 0; }) : control.value;
            setPath(content, path, value);
        });
        return content;
    }

    async function readPublishedContent() {
        const result = await activeClient.from('site_content').select('content').eq('id', 'main').maybeSingle();
        if (result.error) throw result.error;
        return result.data ? window.WinningSiteContent.merge(result.data.content) : window.WinningSiteContent.defaults;
    }

    async function checkAdmin(user) {
        const result = await activeClient.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle();
        if (result.error) throw result.error;
        if (!result.data) {
            await activeClient.auth.signOut();
            throw new Error('This account is not authorized to manage the website.');
        }
    }

    function renderEnquiries(enquiries) {
        enquiryList.replaceChildren();
        if (!enquiries.length) {
            const empty = document.createElement('p');
            empty.className = 'enquiry-empty';
            empty.textContent = 'No enquiries have been received yet.';
            enquiryList.appendChild(empty);
            return;
        }

        enquiries.forEach(function (enquiry) {
            const card = document.createElement('article');
            card.className = 'enquiry-card';
            const heading = document.createElement('div');
            heading.className = 'enquiry-card-heading';
            const title = document.createElement('h3');
            title.textContent = enquiry.name;
            const date = document.createElement('time');
            date.dateTime = enquiry.created_at;
            date.textContent = new Date(enquiry.created_at).toLocaleString();
            heading.append(title, date);

            const details = document.createElement('p');
            details.className = 'enquiry-contact';
            const emailLink = document.createElement('a');
            emailLink.href = 'mailto:' + enquiry.email;
            emailLink.textContent = enquiry.email;
            details.appendChild(emailLink);
            if (enquiry.phone) {
                const phoneLink = document.createElement('a');
                phoneLink.href = 'tel:' + enquiry.phone.replace(/[^\d+]/g, '');
                phoneLink.textContent = enquiry.phone;
                details.append(' · ', phoneLink);
            }

            const service = document.createElement('p');
            service.className = 'enquiry-service';
            service.textContent = 'Service: ' + enquiry.service;
            const message = document.createElement('p');
            message.className = 'enquiry-message';
            message.textContent = enquiry.message;
            const delivery = document.createElement('p');
            delivery.className = 'enquiry-delivery';
            delivery.textContent = 'Email notification: ' + enquiry.email_status;

            card.append(heading, details, service, message, delivery);
            enquiryList.appendChild(card);
        });
    }

    async function loadEnquiries() {
        enquiriesStatus.textContent = 'Loading enquiries…';
        enquiriesStatus.classList.remove('is-error');
        try {
            const result = await activeClient.from('contact_enquiries')
                .select('id, name, email, phone, service, message, email_status, created_at')
                .order('created_at', { ascending: false })
                .limit(100);
            if (result.error) throw result.error;
            renderEnquiries(result.data || []);
            enquiriesStatus.textContent = (result.data || []).length === 100 ?
                'Showing the 100 most recent enquiries.' : '';
        } catch (error) {
            enquiriesStatus.textContent = 'Unable to load enquiries: ' + formatError(error);
            enquiriesStatus.classList.add('is-error');
        }
    }

    async function openEditor(user) {
        try {
            showMessage('Verifying admin access…');
            await checkAdmin(user);
            editableContent = clone(await readPublishedContent());
            renderContentFields(editableContent);
            renderImageTargets(editableContent);
            loginForm.hidden = true;
            editor.hidden = false;
            showMessage('Signed in as ' + user.email + '.');
            await loadEnquiries();
        } catch (error) {
            editor.hidden = true;
            loginForm.hidden = false;
            showError(formatError(error));
        }
    }

    function validateContent(content) {
        if (!content || typeof content !== 'object' || Array.isArray(content)) {
            throw new Error('Website content is invalid.');
        }
        if (!Array.isArray(content.projects)) throw new Error('Project content is missing.');
        ['sky-beach', 'selam', 'home2home'].forEach(function (slug) {
            const project = content.projects.find(function (item) { return item && item.slug === slug; });
            if (!project || typeof project.title !== 'string' || typeof project.description !== 'string') {
                throw new Error('The details for the ' + slug + ' project are incomplete.');
            }
        });
        return content;
    }

    if (!activeClient) {
        showError('Supabase is not configured. Add your project URL and publishable key in supabase-config.js, then complete the setup steps in README.md.');
        return;
    }

    loginForm.hidden = false;
    showMessage('Sign in to manage website content.');

    document.getElementById('refresh-enquiries').addEventListener('click', async function () {
        try {
            await loadEnquiries();
        } catch (error) {
            enquiriesStatus.textContent = 'Unable to load enquiries: ' + formatError(error);
            enquiriesStatus.classList.add('is-error');
        }
    });

    activeClient.auth.getSession().then(function (result) {
        if (result.error) throw result.error;
        if (result.data.session) return openEditor(result.data.session.user);
    }).catch(function (error) {
        showError('Unable to check your sign-in session: ' + formatError(error));
    });

    loginForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        try {
            const formData = new FormData(loginForm);
            const result = await activeClient.auth.signInWithPassword({
                email: formData.get('email'),
                password: formData.get('password')
            });
            if (result.error) throw result.error;
            await openEditor(result.data.user);
        } catch (error) {
            showError('Sign-in failed: ' + formatError(error));
        }
    });

    document.getElementById('admin-signout').addEventListener('click', async function () {
        const result = await activeClient.auth.signOut();
        if (result.error) {
            showError('Unable to sign out: ' + formatError(result.error));
            return;
        }
        editor.hidden = true;
        loginForm.reset();
        loginForm.hidden = false;
        showMessage('You have signed out.');
    });

    document.getElementById('save-content').addEventListener('click', async function () {
        let content;
        try {
            content = validateContent(contentFromFields());
        } catch (error) {
            showError('Content was not saved: ' + formatError(error));
            return;
        }
        const result = await activeClient.from('site_content').upsert({
            id: 'main',
            content: content,
            updated_at: new Date().toISOString()
        });
        if (result.error) {
            showError('Unable to publish content: ' + formatError(result.error));
            return;
        }
        editableContent = content;
        showMessage('Website content saved and published.');
    });

    function getFileType(file) {
        if (file.type.startsWith('image/')) return 'image';
        if (file.type.startsWith('video/')) return 'video';
        return null;
    }

    function validateFile(file) {
        const type = getFileType(file);
        if (!type) {
            showError('Choose an image or video file.');
            return false;
        }
        if (type === 'image') {
            if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type) || file.size > 10 * 1024 * 1024) {
                showError('Choose a JPG, PNG, WEBP or GIF image under 10 MB.');
                return false;
            }
        } else if (type === 'video') {
            if (!/^video\/(mp4|webm|quicktime)$/.test(file.type) || file.size > 50 * 1024 * 1024) {
                showError('Choose an MP4, WebM or MOV video under 50 MB.');
                return false;
            }
        }
        return true;
    }

    document.getElementById('upload-image').addEventListener('click', async function () {
        const fileInput = document.getElementById('image-upload');
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
            showError('Choose a file before uploading.');
            return;
        }
        if (!validateFile(file)) return;
        const extension = file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '');
        const identifier = window.crypto.randomUUID ? window.crypto.randomUUID() :
            Array.from(window.crypto.getRandomValues(new Uint8Array(16))).map(function (value) {
                return value.toString(16).padStart(2, '0');
            }).join('');
        const path = 'uploads/' + identifier + (extension ? '.' + extension : '');
        const upload = await activeClient.storage.from('site-media').upload(path, file, {
            cacheControl: '3600',
            contentType: file.type,
            upsert: false
        });
        if (upload.error) {
            showError('Upload failed: ' + formatError(upload.error));
            return;
        }
        const publicUrl = activeClient.storage.from('site-media').getPublicUrl(upload.data.path).data.publicUrl;
        const target = JSON.parse(document.getElementById('image-target').value);
        editableContent = contentFromFields();
        setPath(editableContent, target, publicUrl);
        renderContentFields(editableContent);
        renderImageTargets(editableContent);
        document.getElementById('image-target').value = JSON.stringify(target);
        document.getElementById('uploaded-image-url').value = publicUrl;
        document.getElementById('upload-result').hidden = false;
        const fileType = getFileType(file);
        showMessage(fileType === 'video' ? 'Video uploaded and assigned. Save and publish to make the change live.' : 'Image uploaded and assigned. Save and publish to make the change live.');
    });
}());
