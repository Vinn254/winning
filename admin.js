(function () {
    'use strict';

    // DOM Elements
    const statusBar = document.getElementById('adminStatusBar');
    const loginSection = document.getElementById('adminLoginSection');
    const contentSection = document.getElementById('adminContentSection');
    const loginForm = document.getElementById('adminLoginForm');
    const loginNotice = document.getElementById('loginNotice');
    const sidebar = document.getElementById('adminSidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const signoutBtn = document.getElementById('adminSignout');
    const userAvatar = document.getElementById('adminUserAvatar');
    const userEmail = document.getElementById('adminUserEmail');
    const pageTitle = document.getElementById('pageTitle');
    const pageSubtitle = document.getElementById('pageSubtitle');
    const enquiryCountBadge = document.getElementById('enquiry-count-badge');
    const notificationBell = document.getElementById('notificationBell');
    const viewSiteBtn = document.querySelector('.topbar-actions .btn[target="_blank"]');
    const adminTopbar = document.getElementById('adminTopbar');
    
    const client = window.WinningSiteContent.getClient();
    let activeClient = client;
    let editableContent = {};
    let currentPage = 'home';
    let enquiriesData = [];

    // Session timeout configuration (30 minutes)
    const SESSION_TIMEOUT = 30 * 60 * 1000;
    let sessionTimeoutId = null;
    let sessionWarningId = null;
    const WARNING_TIME = 5 * 60 * 1000; // 5 minutes before timeout

    // Page configurations
    const pageConfigs = {
        home: { title: 'Home Page', subtitle: 'Manage hero section, badge, CTAs, and background image', section: 'home', fieldsId: 'homeFields', saveBtnId: 'saveHome' },
        about: { title: 'About Page', subtitle: 'Manage company story, mission, vision, values, process, industries, and founder info', section: 'about', fieldsId: 'aboutFields', saveBtnId: 'saveAbout' },
        services: { title: 'Services Page', subtitle: 'Manage service departments and service cards', section: 'services', fieldsId: 'servicesFields', saveBtnId: 'saveServices' },
        projects: { title: 'Projects', subtitle: 'Manage project listings and individual project details', section: 'projects', fieldsId: 'projectsFields', saveBtnId: 'saveProjects' },
        team: { title: 'Team', subtitle: 'Manage team members and their profiles', section: 'team', fieldsId: 'teamFields', saveBtnId: 'saveTeam' },
        testimonials: { title: 'Testimonials', subtitle: 'Manage client testimonials and their details', section: 'testimonials', fieldsId: 'testimonialsFields', saveBtnId: 'saveTestimonials' },
        updates: { title: 'Updates', subtitle: 'Manage upcoming events, classes, or announcements', section: 'updates', fieldsId: 'updatesFields', saveBtnId: 'saveUpdates' },
        contact: { title: 'Contact Page', subtitle: 'Manage contact information, location, email, phone, and social links', section: 'contact', fieldsId: 'contactFields', saveBtnId: 'saveContact' }
    };

    // Show/hide authenticated UI elements
    function showAuthenticatedUI() {
        sidebar.classList.add('auth-visible');
        sidebarOverlay.classList.add('auth-visible');
        sidebarToggle.classList.add('auth-visible');
        if (notificationBell) notificationBell.classList.add('auth-visible');
        if (viewSiteBtn) viewSiteBtn.classList.add('auth-visible');
        if (adminTopbar) adminTopbar.hidden = false;
    }

    function hideAuthenticatedUI() {
        sidebar.classList.remove('auth-visible');
        sidebarOverlay.classList.remove('auth-visible');
        sidebarToggle.classList.remove('auth-visible');
        if (notificationBell) notificationBell.classList.remove('auth-visible');
        if (viewSiteBtn) viewSiteBtn.classList.remove('auth-visible');
        if (adminTopbar) adminTopbar.hidden = true;
    }

    // Utility Functions
    function showError(message) {
        statusBar.textContent = message;
        statusBar.className = 'admin-status-bar is-error';
    }

    function showMessage(message) {
        statusBar.textContent = message;
        statusBar.className = 'admin-status-bar';
        // Also update topbar subtitle for general messages
        if (pageSubtitle && !message.includes('Error') && !message.includes('Failed') && !message.includes('saved') && !message.includes('published') && !message.includes('uploaded')) {
            pageSubtitle.textContent = message;
        }
    }

    function clearStatus() {
        statusBar.textContent = '';
        statusBar.className = 'admin-status-bar';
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

    function addField(path, value, isList, parent, type) {
        const wrapper = document.createElement('div');
        wrapper.className = 'admin-field';
        const label = document.createElement('label');
        let control;
        
        if (type === 'image' || type === 'video') {
            control = document.createElement('input');
            control.type = 'text';
            control.readOnly = true;
        } else if (isList || (typeof value === 'string' && value.length > 120)) {
            control = document.createElement('textarea');
        } else {
            control = document.createElement('input');
        }
        
        const controlId = 'field-' + Math.random().toString(36).substr(2, 9);
        label.htmlFor = controlId;
        label.textContent = fieldLabel(path);
        control.id = controlId;
        control.dataset.contentPath = JSON.stringify(path);
        
        if (isList) {
            control.dataset.contentType = 'string-list';
            control.value = Array.isArray(value) ? value.join('\n') : '';
            control.rows = Math.max(3, Math.min(7, (Array.isArray(value) ? value.length : 1) + 2));
        } else {
            control.value = value !== undefined && value !== null ? String(value) : '';
            if (path[path.length - 1] === 'slug') control.readOnly = true;
        }
        
        if (type === 'image' || type === 'video') {
            wrapper.classList.add('media-field');
            const btnWrapper = document.createElement('div');
            btnWrapper.className = 'media-field-actions';
            const selectBtn = document.createElement('button');
            selectBtn.type = 'button';
            selectBtn.className = 'btn btn-secondary btn-sm';
            selectBtn.textContent = type === 'image' ? 'Select Image' : 'Select Video';
            selectBtn.dataset.targetPath = JSON.stringify(path);
            selectBtn.dataset.mediaType = type;
            selectBtn.addEventListener('click', function() {
                document.getElementById('mediaTarget').value = JSON.stringify(path);
                document.getElementById('mediaTarget').dispatchEvent(new Event('change'));
                showPanel('media');
                setActiveNav('media');
            });
            btnWrapper.appendChild(selectBtn);
            wrapper.append(label, control, btnWrapper);
        } else {
            wrapper.append(label, control);
        }
        parent.appendChild(wrapper);
    }

    function createSectionCard(title, icon, description) {
        const card = document.createElement('div');
        card.className = 'content-section-card';
        card.innerHTML = `
            <div class="section-card-header">
                <div class="section-card-icon">
                    <i class="${icon}"></i>
                </div>
                <div class="section-card-title">
                    <h4>${title}</h4>
                    ${description ? `<p>${description}</p>` : ''}
                </div>
            </div>
            <div class="section-card-fields"></div>
        `;
        return card;
    }

    function renderFields(value, parent, path) {
        // Group fields by type for better organization
        const stringFields = {};
        const arrayFields = {};
        const objectFields = {};
        
        Object.keys(value).forEach(function (key) {
            const fieldValue = value[key];
            const fieldPath = path.concat(key);
            if (typeof fieldValue === 'string') {
                stringFields[key] = { value: fieldValue, path: fieldPath };
            } else if (Array.isArray(fieldValue)) {
                arrayFields[key] = { value: fieldValue, path: fieldPath };
            } else if (fieldValue && typeof fieldValue === 'object') {
                objectFields[key] = { value: fieldValue, path: fieldPath };
            }
        });
        
        // Render string fields in a card
        const stringKeys = Object.keys(stringFields);
        if (stringKeys.length > 0) {
            const card = createSectionCard(
                humanize(path[path.length - 1]) + ' Details',
                'fas fa-edit',
                stringKeys.length + ' field' + (stringKeys.length !== 1 ? 's' : '')
            );
            const fieldsContainer = card.querySelector('.section-card-fields');
            stringKeys.forEach(function(key) {
                const { value, path: fieldPath } = stringFields[key];
                const isImage = /image|photo|picture|background|logo|avatar/i.test(key);
                const isVideo = /video|media/i.test(key);
                addField(fieldPath, value, false, fieldsContainer, isImage ? 'image' : (isVideo ? 'video' : null));
            });
            parent.appendChild(card);
        }
        
        // Render array fields
        Object.keys(arrayFields).forEach(function(key) {
            const { value: fieldValue, path: fieldPath } = arrayFields[key];
            if (fieldValue.every(function (item) { return typeof item === 'string'; })) {
                const card = createSectionCard(
                    humanize(key),
                    'fas fa-list',
                    fieldValue.length + ' item' + (fieldValue.length !== 1 ? 's' : '')
                );
                const fieldsContainer = card.querySelector('.section-card-fields');
                addField(fieldPath, fieldValue, true, fieldsContainer);
                parent.appendChild(card);
            } else {
                fieldValue.forEach(function (item, index) {
                    if (!item || typeof item !== 'object' || Array.isArray(item)) return;
                    const card = createSectionCard(
                        String(item.title || item.name || item.slug || (humanize(key) + ' ' + (index + 1))),
                        'fas fa-cube',
                        ''
                    );
                    const fieldsContainer = card.querySelector('.section-card-fields');
                    renderFields(item, fieldsContainer, fieldPath.concat(index));
                    parent.appendChild(card);
                });
            }
        });
        
        // Render nested object fields
        Object.keys(objectFields).forEach(function(key) {
            const { value: fieldValue, path: fieldPath } = objectFields[key];
            const card = createSectionCard(
                humanize(key),
                'fas fa-folder',
                ''
            );
            const fieldsContainer = card.querySelector('.section-card-fields');
            renderFields(fieldValue, fieldsContainer, fieldPath);
            parent.appendChild(card);
        });
    }

    function renderContentFields(content, section) {
        const container = document.getElementById(pageConfigs[section].fieldsId);
        if (!container) return;
        container.replaceChildren();
        
        const sectionContent = content[section];
        if (!sectionContent) return;
        
        if (Array.isArray(sectionContent)) {
            sectionContent.forEach(function (item, index) {
                if (!item || typeof item !== 'object' || Array.isArray(item)) return;
                const itemGroup = document.createElement('fieldset');
                itemGroup.className = 'admin-item-group';
                const itemLegend = document.createElement('legend');
                itemLegend.textContent = String(item.title || item.name || item.slug || ('Item ' + (index + 1)));
                itemGroup.appendChild(itemLegend);
                renderFields(item, itemGroup, [section, index]);
                container.appendChild(itemGroup);
            });
        } else if (sectionContent && typeof sectionContent === 'object') {
            renderFields(sectionContent, container, [section]);
        }
    }

    function collectMediaTargets(value, path, targets) {
        if (!value || typeof value !== 'object') return;
        Object.keys(value).forEach(function (key) {
            const nextPath = path.concat(Array.isArray(value) ? Number(key) : key);
            const entry = value[key];
            const isImage = /image|photo|picture|background|logo|avatar/i.test(key);
            const isVideo = /video|media/i.test(key);
            if (typeof entry === 'string' && (isImage || isVideo)) {
                targets.push({ path: nextPath, label: fieldLabel(nextPath), type: isVideo ? 'video' : 'image' });
            } else if (entry && typeof entry === 'object') {
                collectMediaTargets(entry, nextPath, targets);
            }
        });
    }

    function renderMediaTargets(content) {
        const select = document.getElementById('mediaTarget');
        const targets = [];
        collectMediaTargets(content, [], targets);
        select.replaceChildren();
        targets.forEach(function (target) {
            const option = document.createElement('option');
            option.value = JSON.stringify({ path: target.path, type: target.type });
            option.textContent = target.label + ' (' + target.type + ')';
            select.appendChild(option);
        });
    }

    function setPath(object, path, value) {
        const parent = path.slice(0, -1).reduce(function (current, part) {
            return current[part];
        }, object);
        parent[path[path.length - 1]] = value;
    }

    function contentFromFields(section) {
        const content = clone(editableContent);
        const container = document.getElementById(pageConfigs[section].fieldsId);
        if (!container) return content;
        
        container.querySelectorAll('[data-content-path]').forEach(function (control) {
            const path = JSON.parse(control.dataset.contentPath);
            const value = control.dataset.contentType === 'string-list' ?
                control.value.split(/\r?\n/).filter(function (entry) { return entry.length > 0; }) : control.value;
            setPath(content, path, value);
        });
        return content;
    }

    // Sidebar Navigation
    function setActiveNav(page) {
        document.querySelectorAll('.nav-item').forEach(function(item) {
            item.classList.toggle('active', item.dataset.page === page);
        });
    }

    function showPanel(page) {
        document.querySelectorAll('.content-panel').forEach(function(panel) {
            panel.hidden = true;
        });
        
        const panel = document.getElementById('panel-' + page);
        if (panel) {
            panel.hidden = false;
        }
        
        const config = pageConfigs[page];
        if (config) {
            pageTitle.textContent = config.title;
            pageSubtitle.textContent = config.subtitle;
        } else if (page === 'enquiries') {
            pageTitle.textContent = 'Enquiries Inbox';
            pageSubtitle.textContent = 'View and manage messages submitted through the contact form';
        } else if (page === 'media') {
            pageTitle.textContent = 'Media Library';
            pageSubtitle.textContent = 'Manage uploaded images and videos';
        }
        
        currentPage = page;
        setActiveNav(page);
        
        // Close sidebar on mobile
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('open');
        sidebarToggle.setAttribute('aria-expanded', 'false');
    }

    // Load published content
    async function readPublishedContent() {
        const result = await activeClient.from('site_content').select('content').eq('id', 'main').maybeSingle();
        if (result.error) throw result.error;
        return result.data ? window.WinningSiteContent.merge(result.data.content) : window.WinningSiteContent.defaults;
    }

    // Admin check
    async function checkAdmin(user) {
        const result = await activeClient.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle();
        if (result.error) throw result.error;
        if (!result.data) {
            await activeClient.auth.signOut();
            throw new Error('This account is not authorized to manage the website.');
        }
    }

    // Load content and initialize editors
    async function loadContentAndInit() {
        try {
            showMessage('Loading content...');
            editableContent = clone(await readPublishedContent());
            
            // Render fields for each page
            Object.keys(pageConfigs).forEach(function(section) {
                renderContentFields(editableContent, section);
            });
            
            // Render media targets
            renderMediaTargets(editableContent);
            
            // Set default subtitle in topbar
            if (pageSubtitle) {
                pageSubtitle.textContent = 'Content loaded. Select a page to edit.';
            }
            // Clear status bar for default message
            clearStatus();
            
        } catch (error) {
            showError('Failed to load content: ' + formatError(error));
        }
    }

    // Open editor after auth
    async function openEditor(user) {
        try {
            loginNotice.textContent = 'Verifying admin access...';
            await checkAdmin(user);
            
            // Show authenticated UI
            showAuthenticatedUI();
            
            // Update user info
            userEmail.textContent = user.email;
            userAvatar.textContent = user.email.charAt(0).toUpperCase();
            
            // Show content section
            loginSection.hidden = true;
            contentSection.hidden = false;
            
            await loadContentAndInit();
            await loadEnquiries();
            
            // Show home by default
            showPanel('home');
            
            // Start session timeout timer
            startSessionTimer();
            
            // Subscribe to real-time enquiries
            subscribeToEnquiries();
            
        } catch (error) {
            loginSection.hidden = false;
            contentSection.hidden = true;
            loginNotice.textContent = 'Error: ' + formatError(error);
            loginNotice.classList.add('is-error');
        }
    }

    // Validation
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

    // Save content
    async function saveContent(section) {
        let content;
        try {
            content = validateContent(contentFromFields(section));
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
        renderMediaTargets(editableContent);
        showMessage('Content saved and published successfully.');
    }

    // Enquiries
    function renderEnquiries(enquiries, filter) {
        const list = document.getElementById('enquiriesList');
        const detail = document.getElementById('enquiryDetail');
        list.replaceChildren();
        detail.hidden = true;
        
        let filtered = enquiries;
        if (filter === 'unread') filtered = enquiries.filter(e => !e.read_at);
        else if (filter === 'read') filtered = enquiries.filter(e => e.read_at && !e.replied_at);
        else if (filter === 'replied') filtered = enquiries.filter(e => e.replied_at);
        
        const search = document.getElementById('enquirySearch').value.toLowerCase();
        if (search) {
            filtered = filtered.filter(e => 
                e.name.toLowerCase().includes(search) ||
                e.email.toLowerCase().includes(search) ||
                e.message.toLowerCase().includes(search) ||
                e.service.toLowerCase().includes(search)
            );
        }
        
        if (!filtered.length) {
            const empty = document.createElement('p');
            empty.className = 'enquiry-empty';
            empty.textContent = 'No enquiries found.';
            list.appendChild(empty);
            return;
        }
        
        filtered.forEach(function (enquiry) {
            const card = document.createElement('article');
            card.className = 'enquiry-card' + (enquiry.read_at ? '' : ' unread');
            card.dataset.id = enquiry.id;
            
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
                phoneLink.textContent = ' · ' + enquiry.phone;
                details.appendChild(phoneLink);
            }
            
            const service = document.createElement('p');
            service.className = 'enquiry-service';
            service.textContent = 'Service: ' + enquiry.service;
            
            const message = document.createElement('p');
            message.className = 'enquiry-message-preview';
            message.textContent = enquiry.message.length > 150 ? enquiry.message.substring(0, 150) + '...' : enquiry.message;
            
            const actions = document.createElement('div');
            actions.className = 'enquiry-actions';
            const viewBtn = document.createElement('button');
            viewBtn.className = 'btn btn-secondary btn-sm';
            viewBtn.textContent = 'View';
            viewBtn.addEventListener('click', function() { showEnquiryDetail(enquiry); });
            const replyBtn = document.createElement('button');
            replyBtn.className = 'btn btn-primary btn-sm';
            replyBtn.textContent = enquiry.replied_at ? 'Replied' : 'Reply';
            replyBtn.disabled = !!enquiry.replied_at;
            replyBtn.addEventListener('click', function() { openReplyModal(enquiry); });
            actions.append(viewBtn, replyBtn);
            
            card.append(heading, details, service, message, actions);
            list.appendChild(card);
        });
        
        // Update badge
        const unreadCount = enquiries.filter(e => !e.read_at).length;
        if (enquiryCountBadge) {
            enquiryCountBadge.textContent = unreadCount;
            enquiryCountBadge.hidden = unreadCount === 0;
        }
    }

    function showEnquiryDetail(enquiry) {
        const detail = document.getElementById('enquiryDetail');
        detail.hidden = false;
        
        // Mark as read
        if (!enquiry.read_at) {
            markEnquiryRead(enquiry.id);
            enquiry.read_at = new Date().toISOString();
            renderEnquiries(enquiriesData, document.getElementById('enquiryFilter').value);
        }
        
        detail.innerHTML = `
            <div class="detail-header">
                <h3>Enquiry Details</h3>
                <button class="btn btn-secondary btn-sm" id="closeDetail">Close</button>
            </div>
            <div class="detail-body">
                <div class="detail-field">
                    <label>Name</label>
                    <span>${enquiry.name}</span>
                </div>
                <div class="detail-field">
                    <label>Email</label>
                    <a href="mailto:${enquiry.email}">${enquiry.email}</a>
                </div>
                <div class="detail-field">
                    <label>Phone</label>
                    <span>${enquiry.phone || 'Not provided'}</span>
                </div>
                <div class="detail-field">
                    <label>Service</label>
                    <span>${enquiry.service}</span>
                </div>
                <div class="detail-field">
                    <label>Received</label>
                    <span>${new Date(enquiry.created_at).toLocaleString()}</span>
                </div>
                <div class="detail-field">
                    <label>Status</label>
                    <span class="status-badge ${enquiry.replied_at ? 'replied' : (enquiry.read_at ? 'read' : 'unread')}">
                        ${enquiry.replied_at ? 'Replied' : (enquiry.read_at ? 'Read' : 'Unread')}
                    </span>
                </div>
                <div class="detail-field full-width">
                    <label>Message</label>
                    <pre>${enquiry.message}</pre>
                </div>
                ${enquiry.replied_at ? `
                <div class="detail-field full-width">
                    <label>Reply Sent</label>
                    <span>${new Date(enquiry.replied_at).toLocaleString()}</span>
                </div>
                ` : ''}
                ${enquiry.reply_message ? `
                <div class="detail-field full-width">
                    <label>Your Reply</label>
                    <pre>${enquiry.reply_message}</pre>
                </div>
                ` : ''}
            </div>
        `;
        
        document.getElementById('closeDetail').addEventListener('click', function() {
            detail.hidden = true;
        });
    }

    async function loadEnquiries() {
        try {
            const result = await activeClient.from('contact_enquiries')
                .select('id, name, email, phone, service, message, email_status, created_at, read_at, replied_at, reply_message')
                .order('created_at', { ascending: false })
                .limit(100);
            
            if (result.error) throw result.error;
            
            enquiriesData = result.data || [];
            
            // Set initial unread count
            unreadCount = enquiriesData.filter(e => !e.read_at).length;
            updateNotificationBadge(unreadCount);
            
            renderEnquiries(enquiriesData, 'all');
        } catch (error) {
            showError('Unable to load enquiries: ' + formatError(error));
        }
    }

    async function markEnquiryRead(enquiryId) {
        try {
            await activeClient.from('contact_enquiries')
                .update({ read_at: new Date().toISOString() })
                .eq('id', enquiryId);
            
            // Decrement unread count
            if (unreadCount > 0) {
                unreadCount--;
                updateNotificationBadge(unreadCount);
            }
        } catch (error) {
            console.error('Failed to mark as read:', error);
        }
    }

    // Real-time subscription for new enquiries
    let enquirySubscription = null;
    let unreadCount = 0;

    function subscribeToEnquiries() {
        if (enquirySubscription) {
            enquirySubscription.unsubscribe();
        }
        
        enquirySubscription = activeClient
            .channel('enquiries_changes')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'contact_enquiries'
                },
                function(payload) {
                    const newEnquiry = payload.new;
                    handleNewEnquiry(newEnquiry);
                }
            )
            .subscribe();
    }

    function handleNewEnquiry(enquiry) {
        // Add to enquiries data
        enquiriesData.unshift(enquiry);
        
        // Update badge count
        unreadCount++;
        updateNotificationBadge(unreadCount);
        
        // Show notification toast
        showNotificationToast(enquiry);
        
        // If enquiries panel is open, re-render
        if (currentPage === 'enquiries') {
            renderEnquiries(enquiriesData, document.getElementById('enquiryFilter').value);
        }
        
        // Play notification sound
        playNotificationSound();
    }

    function updateNotificationBadge(count) {
        const badge = document.getElementById('notificationBadge');
        const sidebarBadge = document.getElementById('enquiry-count-badge');
        
        if (badge) {
            badge.textContent = count;
            badge.hidden = count === 0;
        }
        if (sidebarBadge) {
            sidebarBadge.textContent = count;
            sidebarBadge.hidden = count === 0;
        }
    }

    function showNotificationToast(enquiry) {
        // Remove existing toast
        const existing = document.getElementById('notificationToast');
        if (existing) existing.remove();
        
        const toast = document.createElement('div');
        toast.id = 'notificationToast';
        toast.className = 'notification-toast';
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas fa-envelope"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">New Enquiry Received</div>
                <div class="toast-message">${enquiry.name} - ${enquiry.service}</div>
            </div>
            <button class="toast-action" onclick="goToEnquiry('${enquiry.id}')">View & Reply</button>
            <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
        `;
        
        document.body.appendChild(toast);
        
        // Auto-remove after 10 seconds
        setTimeout(function() {
            if (toast.parentElement) {
                toast.classList.add('hiding');
                setTimeout(function() { toast.remove(); }, 300);
            }
        }, 10000);
    }

    function playNotificationSound() {
        // Create a subtle notification sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            // Ignore audio errors
        }
    }

    // Make goToEnquiry globally accessible
    window.goToEnquiry = function(enquiryId) {
        const toast = document.getElementById('notificationToast');
        if (toast) toast.remove();
        
        showPanel('enquiries');
        setActiveNav('enquiries');
        
        // Find and show the enquiry detail
        setTimeout(function() {
            const enquiry = enquiriesData.find(e => e.id === enquiryId);
            if (enquiry) {
                showEnquiryDetail(enquiry);
            }
        }, 100);
    };

    function unsubscribeFromEnquiries() {
        if (enquirySubscription) {
            enquirySubscription.unsubscribe();
            enquirySubscription = null;
        }
    }

    // Reply Modal
    function openReplyModal(enquiry) {
        const modal = document.getElementById('replyModal');
        document.getElementById('replyEnquiryId').value = enquiry.id;
        document.getElementById('replyToEmail').value = enquiry.email;
        document.getElementById('replySubject').value = 'Re: Website Enquiry - ' + enquiry.service;
        document.getElementById('replyMessage').value = '';
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeReplyModal() {
        const modal = document.getElementById('replyModal');
        modal.hidden = true;
        document.body.style.overflow = '';
    }

    async function sendReply(event) {
        event.preventDefault();
        const enquiryId = document.getElementById('replyEnquiryId').value;
        const subject = document.getElementById('replySubject').value;
        const message = document.getElementById('replyMessage').value;
        
        if (!message.trim()) {
            showError('Please enter a message');
            return;
        }
        
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        try {
            // For now, save reply to database (email sending would need backend)
            await activeClient.from('contact_enquiries')
                .update({ 
                    replied_at: new Date().toISOString(),
                    reply_message: message,
                    reply_subject: subject
                })
                .eq('id', enquiryId);
            
            closeReplyModal();
            await loadEnquiries();
            showMessage('Reply saved. Note: Email sending requires backend configuration.');
        } catch (error) {
            showError('Failed to send reply: ' + formatError(error));
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Reply';
        }
    }

    // Media Upload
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

    async function uploadMedia() {
        const fileInput = document.getElementById('mediaUpload');
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
            showError('Choose a file before uploading.');
            return;
        }
        if (!validateFile(file)) return;
        
        const targetData = JSON.parse(document.getElementById('mediaTarget').value);
        const targetPath = targetData.path;
        const mediaType = targetData.type;
        
        const extension = file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '');
        const identifier = window.crypto.randomUUID ? window.crypto.randomUUID() :
            Array.from(window.crypto.getRandomValues(new Uint8Array(16))).map(function (value) {
                return value.toString(16).padStart(2, '0');
            }).join('');
        const path = 'uploads/' + identifier + (extension ? '.' + extension : '');
        
        showMessage('Uploading...');
        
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
        
        // Update content
        editableContent = contentFromFields(currentPage);
        setPath(editableContent, targetPath, publicUrl);
        renderContentFields(editableContent, currentPage);
        renderMediaTargets(editableContent);
        
        document.getElementById('uploadedMediaUrl').value = publicUrl;
        document.getElementById('uploadResult').hidden = false;
        
        showMessage(mediaType === 'video' ? 'Video uploaded. Save the page to publish.' : 'Image uploaded. Save the page to publish.');
    }

    // Session Timeout Functions
    function resetSessionTimer() {
        clearTimeout(sessionTimeoutId);
        clearTimeout(sessionWarningId);
        
        // Warning at 5 minutes before timeout
        sessionWarningId = setTimeout(function() {
            showWarning('Your session will expire in 5 minutes due to inactivity. Click anywhere to continue.');
        }, SESSION_TIMEOUT - WARNING_TIME);
        
        // Actual timeout
        sessionTimeoutId = setTimeout(function() {
            handleSessionTimeout();
        }, SESSION_TIMEOUT);
    }

    function showWarning(message) {
        // Create or update warning banner
        let warning = document.getElementById('sessionWarning');
        if (!warning) {
            warning = document.createElement('div');
            warning.id = 'sessionWarning';
            warning.className = 'session-warning';
            warning.innerHTML = `
                <span class="warning-text"></span>
                <button class="btn btn-secondary btn-sm" id="extendSession">Stay Signed In</button>
            `;
            document.body.appendChild(warning);
            
            document.getElementById('extendSession').addEventListener('click', function() {
                resetSessionTimer();
                hideWarning();
            });
        }
        warning.querySelector('.warning-text').textContent = message;
        warning.classList.add('show');
    }

    function hideWarning() {
        const warning = document.getElementById('sessionWarning');
        if (warning) {
            warning.classList.remove('show');
        }
    }

    function handleSessionTimeout() {
        hideWarning();
        showError('Session expired due to inactivity. Please sign in again.');
        signOut();
    }

    function startSessionTimer() {
        // Reset timer on any user activity
        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
        events.forEach(function(event) {
            document.addEventListener(event, resetSessionTimer, { passive: true });
        });
        
        // Also reset on AJAX/fetch activity
        const originalFetch = window.fetch;
        window.fetch = function(...args) {
            resetSessionTimer();
            return originalFetch.apply(this, args);
        };
        
        resetSessionTimer();
    }

    function stopSessionTimer() {
        clearTimeout(sessionTimeoutId);
        clearTimeout(sessionWarningId);
        hideWarning();
        
        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
        events.forEach(function(event) {
            document.removeEventListener(event, resetSessionTimer, { passive: true });
        });
        
        window.fetch = window.originalFetch || window.fetch;
    }

    // Initialize
    if (!activeClient) {
        showError('Supabase is not configured. Add your project URL and publishable key in supabase-config.js.');
        return;
    }

    // Event Listeners
    // Sidebar toggle
    sidebarToggle.addEventListener('click', function() {
        const isOpen = sidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('open', isOpen);
        sidebarToggle.setAttribute('aria-expanded', String(isOpen));
    });

    sidebarOverlay.addEventListener('click', function() {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('open');
        sidebarToggle.setAttribute('aria-expanded', 'false');
    });

    // Navigation items
    document.querySelectorAll('.nav-item').forEach(function(item) {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            showPanel(page);
        });
    });

    // Auth
    // Hide authenticated UI by default (will be shown after successful login)
    hideAuthenticatedUI();
    
    activeClient.auth.getSession().then(function (result) {
        if (result.error) throw result.error;
        if (result.data.session) return openEditor(result.data.session.user);
        loginSection.hidden = false;
        loginNotice.textContent = 'Please sign in to continue.';
    }).catch(function (error) {
        loginSection.hidden = false;
        loginNotice.textContent = 'Session error: ' + formatError(error);
        loginNotice.classList.add('is-error');
    });

    // Listen for auth state changes (e.g., sign out from another tab)
    activeClient.auth.onAuthStateChange(function (event, session) {
        if (event === 'SIGNED_OUT') {
            stopSessionTimer();
            unsubscribeFromEnquiries();
            unreadCount = 0;
            updateNotificationBadge(0);
            hideAuthenticatedUI();
            contentSection.hidden = true;
            loginSection.hidden = false;
            loginForm.reset();
            loginNotice.textContent = 'You have been signed out.';
            loginNotice.classList.remove('is-error');
            
            // Redirect to home page
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 1500);
        } else if (event === 'SIGNED_IN' && session) {
            // Handle sign in from another tab
            openEditor(session.user);
        }
    });

    loginForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        loginNotice.textContent = 'Signing in...';
        loginNotice.classList.remove('is-error');
        
        try {
            const formData = new FormData(loginForm);
            const result = await activeClient.auth.signInWithPassword({
                email: formData.get('email'),
                password: formData.get('password')
            });
            if (result.error) throw result.error;
            await openEditor(result.data.user);
        } catch (error) {
            loginNotice.textContent = 'Sign-in failed: ' + formatError(error);
            loginNotice.classList.add('is-error');
        }
    });

    signoutBtn.addEventListener('click', async function () {
        const result = await activeClient.auth.signOut();
        if (result.error) {
            showError('Unable to sign out: ' + formatError(result.error));
            return;
        }
        // Stop session timer on sign out
        stopSessionTimer();
        // Unsubscribe from real-time enquiries
        unsubscribeFromEnquiries();
        unreadCount = 0;
        updateNotificationBadge(0);
        hideAuthenticatedUI();
        contentSection.hidden = true;
        loginSection.hidden = false;
        loginForm.reset();
        loginNotice.textContent = 'You have been signed out. Redirecting...';
        loginNotice.classList.remove('is-error');
        
        // Redirect to home page after short delay
        setTimeout(function() {
            window.location.href = 'index.html';
        }, 1500);
    });

    // Save buttons
    Object.keys(pageConfigs).forEach(function(section) {
        const btn = document.getElementById(pageConfigs[section].saveBtnId);
        if (btn) {
            btn.addEventListener('click', function() { saveContent(section); });
        }
    });

    // Enquiries
    document.getElementById('refreshEnquiries').addEventListener('click', loadEnquiries);
    document.getElementById('enquiryFilter').addEventListener('change', function() {
        renderEnquiries(enquiriesData, this.value);
    });
    document.getElementById('enquirySearch').addEventListener('input', function() {
        renderEnquiries(enquiriesData, document.getElementById('enquiryFilter').value);
    });

    // Media upload
    document.getElementById('uploadMedia').addEventListener('click', uploadMedia);

    // Reply modal
    document.getElementById('closeReplyModal').addEventListener('click', closeReplyModal);
    document.getElementById('cancelReply').addEventListener('click', closeReplyModal);
    document.getElementById('replyForm').addEventListener('submit', sendReply);
    document.getElementById('replyModal').querySelector('.modal-overlay').addEventListener('click', closeReplyModal);

}());