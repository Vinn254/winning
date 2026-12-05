(function () {
    'use strict';

    const defaultContent = {
        home: {
            badge: 'Marketing Strategy | Digital Advertising | Commercial Campaigns',
            title: 'Strategy Before Content.',
            highlight: 'Campaigns',
            titleEnd: 'Before Activity.',
            subtitle: 'Winning Creative helps businesses strengthen their brand positioning, reach the right audiences and pursue commercial objectives through strategy, digital advertising and creative campaigns.',
            primaryCta: 'Explore Services',
            secondaryCta: 'Get Started',
            backgroundImage: 'herobackground.jpeg'
        },
        about: {
            eyebrow: 'Company profile',
            homeTitle: 'Marketing strategy built for business growth',
            title: 'Marketing strategy built for business growth',
            subtitle: 'Based in Kisumu and Kisii, Kenya, we help businesses and organisations turn marketing ideas into practical, purposeful campaigns.',
            story: 'Winning Creative is a marketing strategy and campaign management team based in Kisii and Kisumu, Kenya. We help businesses and organisations understand their markets, strengthen their brand positioning and reach their audiences through strategic marketing and well-executed campaigns.',
            mission: 'To help businesses grow through practical marketing strategies, creative commercial campaigns and effective digital advertising. We bridge the gap between what businesses offer and what their target markets understand, value and choose.',
            vision: 'To become a leading marketing strategy and campaign management agency in Kenya, helping businesses and organisations build stronger brands and compete effectively in changing markets.',
            values: 'Strategy before content. Campaigns before activity. Results before vanity metrics.',
            founderName: 'Fidel Ouma',
            founderTitle: 'Founder & Marketing Strategist',
            founderBio: 'Fidel Ouma is a marketing practitioner with experience in creative production, digital marketing and campaign communication. His approach is grounded in understanding businesses, studying markets and identifying opportunities to connect brands with their audiences.',
            commitment: 'We are committed to understanding each business, developing relevant marketing strategies and executing campaigns with creativity, discipline and purpose. Marketing should be designed around an organisation’s objectives, audience and challenges—not a one-size-fits-all approach.',
            process: [
                { number: '01', title: 'Discover', description: 'Understand the business, its products or services, customers, competitors and commercial objectives.' },
                { number: '02', title: 'Strategise', description: 'Identify the marketing opportunity, define the audience, establish positioning and set the campaign direction.' },
                { number: '03', title: 'Create', description: 'Develop campaign concepts, advertising materials, videos, graphics and other communication assets.' },
                { number: '04', title: 'Execute', description: 'Launch and manage campaigns across relevant digital platforms and other agreed marketing channels.' },
                { number: '05', title: 'Measure & improve', description: 'Evaluate performance and audience response, then identify opportunities and recommend improvements.' }
            ],
            industries: [
                { title: 'Agriculture & agribusiness', description: 'Agricultural processors, food manufacturers, input suppliers, distributors and agribusinesses.' },
                { title: 'Manufacturing & distribution', description: 'Consumer product manufacturers, wholesale distributors, building material suppliers and retailers.' },
                { title: 'Education & institutions', description: 'Schools, colleges, training institutions, educational programmes and professional institutions.' },
                { title: 'Healthcare', description: 'Hospitals, dental clinics, medical centres and healthcare service providers.' },
                { title: 'Hospitality, events & recreation', description: 'Resorts, restaurants, recreational facilities, event organisers and entertainment businesses.' },
                { title: 'Real estate & property', description: 'Real estate companies, property developers, property managers and accommodation providers.' }
            ],
            whyUs: [
                { title: 'We start with the business', description: 'Understanding a client’s business is essential to developing effective marketing.' },
                { title: 'We think beyond social media', description: 'Our approach considers customer acquisition, positioning, brand visibility, distribution and market opportunities.' },
                { title: 'We combine strategy with execution', description: 'We can develop creative materials, manage digital campaigns and support implementation—not just provide recommendations.' },
                { title: 'We adapt to each industry', description: 'A manufacturer does not necessarily need the same approach as a hospital, school or hospitality business.' },
                { title: 'We focus on purposeful marketing', description: 'Every campaign should have a clear objective, a defined audience and a way to assess its contribution.' }
            ],
            engagements: [
                { title: 'Marketing strategy & consultancy', description: 'Marketing direction, market research, positioning and campaign planning.' },
                { title: 'Campaign development & management', description: 'Campaigns developed, produced, launched and managed from start to finish.' },
                { title: 'Digital marketing management', description: 'Ongoing digital marketing, advertising and brand communication.' },
                { title: 'Creative & commercial production', description: 'Marketing videos, product advertisements, photography and promotional materials.' }
            ],
            image: 'CEO.jpeg'
        },
        services: {
            eyebrow: 'What we do',
            title: 'Strategy, advertising and commercial creativity',
            subtitle: 'Our three departments work together to connect business objectives with the right audiences, campaigns and creative materials.',
            departments: [
                {
                    title: 'Marketing Strategy & Consultancy',
                    description: 'We help businesses make informed marketing decisions by understanding their objectives, customers, competitors and market opportunities.',
                    services: ['Marketing strategy development', 'Brand positioning and communication strategy', 'Market and competitor research', 'Customer and audience segmentation', 'Marketing campaign planning', 'Market entry and expansion strategy', 'Marketing audits and consultancy']
                },
                {
                    title: 'Digital Marketing & Advertising',
                    description: 'We develop and manage digital initiatives that help businesses reach relevant audiences, communicate their value and generate customer interest.',
                    services: ['Digital marketing strategy', 'Social media management', 'Paid digital advertising', 'Meta advertising campaigns', 'Lead generation campaigns', 'Brand awareness campaigns', 'Product and service marketing', 'Digital campaign optimisation', 'Campaign performance reporting']
                },
                {
                    title: 'Creative & Commercial Production',
                    description: 'We produce marketing materials that communicate products, services, people and brand stories, guided by the marketing objective.',
                    services: ['Commercial video production', 'Corporate and brand documentaries', 'Product advertisements', 'Promotional videos', 'Event and activation coverage', 'Product photography', 'Graphic design', 'Campaign creative development', 'Short-form marketing videos']
                }
            ],
            items: [
                { icon: 'fas fa-hashtag', title: 'Social Media Marketing', description: 'Strategic campaigns across social platforms to increase brand awareness, engagement and conversions.', features: ['Platform Strategy', 'Campaign Management', 'Analytics & Reporting', 'Paid Advertising'], link: 'projects.html', linkLabel: 'See our client work' },
                { icon: 'fas fa-users', title: 'Social Media Management', description: 'We manage and grow your brand presence through consistent, engaging and strategic content.', features: ['Content Scheduling', 'Community Management', 'Brand Voice Development', 'Reputation Monitoring'], link: 'contact.html', linkLabel: 'Discuss your social media' },
                { icon: 'fas fa-bullhorn', title: 'Physical & Experiential Marketing', description: 'We help businesses reach customers directly through brand activations, promotional campaigns, exhibitions and trade marketing.', features: ['Brand Activations', 'Promotional Campaigns', 'Exhibition Marketing', 'Trade Marketing'], link: 'contact.html', linkLabel: 'Plan an activation' },
                { icon: 'fas fa-code', title: 'Web Development', description: 'Modern, responsive websites that help visitors understand your organization and take action.', features: ['Custom Website Design', 'Responsive Development', 'E-commerce Solutions', 'Website Maintenance'], link: 'selam.html', linkLabel: 'See the Selam website project' },
                { icon: 'fas fa-palette', title: 'Content Creation', description: 'High-quality, engaging content including videos, graphics and campaigns that drive attention.', features: ['Visual Design', 'Copywriting', 'Video Production', 'Brand Identity'], link: 'contact.html', linkLabel: 'Discuss your project' },
                { icon: 'fas fa-search', title: 'SEO Optimization', description: 'We improve your online visibility so your business reaches the right audience through search.', features: ['Keyword Research', 'On-Page Optimization', 'Link Building', 'Performance Analytics'], link: 'contact.html', linkLabel: 'Talk to us about SEO' }
            ]
        },
        projectsIntro: {
            eyebrow: 'Selected work',
            title: 'Projects that make an impact',
            subtitle: 'We partner with organizations and businesses to strengthen their online presence and bring good ideas to life.'
        },
        portfolio: {
            eyebrow: 'Our Work',
            title: 'Featured Projects',
            subtitle: 'Explore selected campaigns and creative work from our digital marketing projects.',
            items: [
                { title: 'Campaign Launch', description: 'Social Media Marketing', category: 'social', image: 'socialmedia.PNG' },
                { title: 'Social Media Management', description: 'Account Management', category: 'social', image: 'socialmediamanagement.PNG' },
                { title: 'Brand Identity', description: 'Visual Design', category: 'branding', image: 'brandidentity.PNG' },
                { title: 'Website Design', description: 'Optimized Development', category: 'seo', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=450&fit=crop' },
                { title: 'Video Content', description: 'Content Creation', category: 'social', image: 'vediocontent.PNG' },
                { title: 'Website SEO', description: 'Technical Optimization', category: 'seo', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=450&fit=crop' }
            ]
        },
        projects: [
            {
                slug: 'sky-beach',
                title: 'SKY BEACH RESORT',
                category: 'Industry: Hospitality & Recreation',
                summary: 'Our work with Sky Beach Resort involves promotional marketing and creative communication for a hospitality brand.',
                description: 'Our work with Sky Beach Resort involves promotional marketing and creative communication for a hospitality brand. Experience demonstrated: Promoting hospitality experiences, communicating offers and developing creative materials for customer-facing campaigns.',
                deliverables: ['Promotional video content', 'Food and menu marketing', 'Event and experience promotion', 'Brand communication', 'Digital marketing support'],
                image: 'sky resort.PNG',
                link: 'https://www.kisumubnbs.company/',
                linkLabel: 'Visit Winning BnB website'
            },
            {
                slug: 'selam',
                title: 'SELAM NURU YA JAMII INITIATIVE',
                category: 'Sector: Community Development',
                summary: 'Selam Nuru Ya Jamii is a community-based initiative led by our founder.',
                description: 'Through its programmes, the initiative supports vulnerable families, children, girls and young people through community-focused activities. Experience demonstrated: Communicating community initiatives, presenting programmes to stakeholders and building awareness around social development activities. Note: Selam Nuru Ya Jamii is a founder-led initiative, not presented as an external agency client.',
                deliverables: ['Programme communication', 'Initiative visibility and awareness', 'Community engagement', 'Promotional communication', 'Communicating social impact programmes'],
                image: 'selam.PNG',
                link: 'https://www.selam.company/',
                linkLabel: 'Visit selam.company'
            },
            {
                slug: 'kisumu-smiles',
                title: 'KISUMU SMILES DENTAL CENTRE',
                category: 'Industry: Healthcare',
                summary: 'Our experience with Kisumu Smiles Dental Centre includes digital marketing and creative communication for a healthcare brand.',
                description: 'Our experience with Kisumu Smiles Dental Centre includes digital marketing and creative communication for a healthcare brand. Experience demonstrated: Communicating professional services, simplifying service information and developing audience-focused healthcare marketing materials.',
                deliverables: ['Dental service marketing', 'Educational and promotional content', 'Campaign creative development', 'Social media communication', 'Digital advertising support'],
                image: 'smile1.jpeg',
                image1: 'smile1.jpeg',
                image2: 'smile2.jpeg',
                link: '',
                linkLabel: 'Ask about this project'
            },
            {
                slug: 'home2home',
                title: 'HOME2HOME APP',
                category: 'Industry: Digital Products & Technology',
                summary: 'Our experience with the Home2Home App includes involvement in launch-related marketing and promotional communication.',
                description: 'Our experience with the Home2Home App includes involvement in launch-related marketing and promotional communication. Experience demonstrated: Communicating a digital product and supporting its introduction to potential users.',
                deliverables: ['Digital product promotion', 'Launch campaign communication', 'Creative marketing materials', 'Audience awareness initiatives'],
                image: 'home2 home logo.PNG',
                video: 'home2home.mp4',
                link: '',
                linkLabel: 'Ask us about the launch'
            }
        ],
        team: {
            eyebrow: 'Our leadership',
            title: 'Meet our leadership',
            subtitle: 'Winning Creative is led by a marketing practitioner focused on strategy, understanding markets and connecting brands with their target audiences.',
            members: [
                { name: 'Fidel Ouma', role: 'Founder & Marketing Strategist', image: 'CEO.jpeg' }
            ]
        },
        testimonials: {
            eyebrow: 'Client stories',
            title: 'What our clients say',
            subtitle: 'We are grateful to work alongside businesses growing their digital presence.',
            items: [
                { name: 'Kisumu Smiles Dental Clinic', location: 'Kisumu', quote: "We saw a huge growth in patient bookings thanks to Winning Creative's SEO and marketing strategies. Thank you team!", image: 'testimonial3.jpeg' },
                { name: 'Lumina Wax Bar', location: 'Kondele', quote: 'Winning Creative transformed our business! Our sales increased by 150% after their social media campaign. Highly recommended!', image: 'testimonial1.jpeg' },
                { name: 'Visly Mobile Spares', location: 'Kisumu', quote: 'Professional service and amazing results. Our online presence has never been better. The team is dedicated and creative!', image: 'testimonial2.jpeg' }
            ]
        },
        updates: {
            eyebrow: 'Coming soon',
            title: 'Master Marketing Classes',
            description: 'Join our upcoming master marketing training program designed to equip business owners and marketers with essential digital marketing skills. Learn from industry experts and take your business to the next level.',
            image: 'news.jpeg',
            cta: 'Register interest'
        },
        homeCta: {
            eyebrow: 'Have a project in mind?',
            title: "Let's grow your brand together.",
            button: 'Talk to our team'
        },
        contact: {
            eyebrow: 'Start a conversation',
            title: "Let's grow something together.",
            subtitle: 'Tell us what you are building, promoting or hoping to improve. We would love to hear from you.',
            location: 'Kisumu and Kisii, Kenya',
            email: 'winningugckenya@gmail.com',
            emailLink: 'mailto:winningugckenya@gmail.com',
            phone: '0758 413 152',
            phoneLink: 'tel:+254758413152'
        }
    };

    let supabaseClient;

    function getClient() {
        if (supabaseClient) return supabaseClient;
        const config = window.WINNING_SUPABASE_CONFIG;
        if (!config || !window.supabase || !config.url || !config.anonKey ||
            config.url.indexOf('YOUR-PROJECT') !== -1 || config.anonKey.indexOf('YOUR_') === 0) {
            return null;
        }
        supabaseClient = window.supabase.createClient(config.url, config.anonKey);
        return supabaseClient;
    }

    function getPath(object, path) {
        return path.split('.').reduce(function (value, key) {
            return value && Object.prototype.hasOwnProperty.call(value, key) ? value[key] : undefined;
        }, object);
    }

    function validImageUrl(value) {
        if (typeof value !== 'string' || !value.trim()) return '';
        if (/^https:\/\//i.test(value) || /^(?!\/|\.\/)[\w .\/-]+\.(jpeg|jpg|png|webp|gif)$/i.test(value)) return value;
        if (/^\.\/[\w .\/-]+\.(jpeg|jpg|png|webp|gif)$/i.test(value)) return value;
        return '';
    }

    function validVideoUrl(value) {
        if (typeof value !== 'string' || !value.trim()) return '';
        if (/^https:\/\//i.test(value) || /^(?!\/|\.\/)[\w .\/-]+\.mp4$/i.test(value)) return value;
        if (/^\.\/[\w .\/-]+\.mp4$/i.test(value)) return value;
        return '';
    }

    function setText(element, value) {
        if (typeof value === 'string' || typeof value === 'number') element.textContent = String(value);
    }

    function mergeWithDefaults(defaults, content, path) {
        if (Array.isArray(defaults)) {
            if (!Array.isArray(content)) return defaults;
            if (path === 'services.items') {
                const services = content.map(function (service) {
                    if (!service || typeof service !== 'object' || Array.isArray(service)) return service;
                    const defaultService = defaults.find(function (item) {
                        return item && item.title === service.title;
                    });
                    return defaultService ? mergeWithDefaults(defaultService, service, path + '[]') : service;
                });
                defaults.forEach(function (defaultService) {
                    if (!services.some(function (service) {
                        return service && service.title === defaultService.title;
                    })) services.push(defaultService);
                });
                return services;
            }
            if (path !== 'projects') return content;

            const projects = content.map(function (project) {
                if (!project || typeof project !== 'object' || Array.isArray(project)) return project;
                const defaultProject = defaults.find(function (item) {
                    return item && item.slug === project.slug;
                });
                return defaultProject ? mergeWithDefaults(defaultProject, project, path + '[]') : project;
            });
            defaults.forEach(function (defaultProject) {
                if (!projects.some(function (project) {
                    return project && project.slug === defaultProject.slug;
                })) projects.push(defaultProject);
            });
            return projects;
        }
        if (defaults && typeof defaults === 'object') {
            const source = content && typeof content === 'object' && !Array.isArray(content) ? content : {};
            const merged = {};
            Object.keys(defaults).forEach(function (key) {
                merged[key] = mergeWithDefaults(defaults[key], source[key], path ? path + '.' + key : key);
            });
            Object.keys(source).forEach(function (key) {
                if (path === 'contact' && key === 'whatsapp') return;
                if (!Object.prototype.hasOwnProperty.call(defaults, key)) merged[key] = source[key];
            });
            return merged;
        }
        return content !== undefined && content !== null && typeof content === typeof defaults ? content : defaults;
    }

    function renderProjectCards(projects) {
        document.querySelectorAll('[data-project-list]').forEach(function (container) {
            container.replaceChildren();
            projects.forEach(function (project) {
                const card = document.createElement('a');
                card.className = 'project-card';
                card.href = project.slug + '.html';

                const visual = document.createElement('div');
                visual.className = 'project-card-visual';
                const imageUrl = validImageUrl(project.image);
                if (imageUrl) {
                    visual.classList.add('has-project-image');
                    const image = document.createElement('img');
                    image.src = imageUrl;
                    image.alt = project.title;
                    visual.appendChild(image);
                } else {
                    const icon = document.createElement('i');
                    icon.className = project.slug === 'selam' ? 'fas fa-hands-holding-circle' :
                        project.slug === 'home2home' ? 'fas fa-mobile-screen-button' : 'fas fa-umbrella-beach';
                    icon.setAttribute('aria-hidden', 'true');
                    visual.appendChild(icon);
                }

                const body = document.createElement('div');
                body.className = 'project-card-body';
                const category = document.createElement('span');
                category.className = 'project-category';
                setText(category, project.category);
                const title = document.createElement('h2');
                setText(title, project.title);
                const summary = document.createElement('p');
                setText(summary, project.summary);
                const link = document.createElement('span');
                link.className = 'text-link';
                link.textContent = 'View project ';
                const arrow = document.createElement('i');
                arrow.className = 'fas fa-arrow-right';
                link.appendChild(arrow);
                body.append(category, title, summary, link);
                card.append(visual, body);
                container.appendChild(card);
            });
        });
    }

    function renderServices(items) {
        document.querySelectorAll('[data-service-list]').forEach(function (container) {
            container.replaceChildren();
            items.forEach(function (service) {
                if (container.dataset.serviceList === 'cards') {
                    const card = document.createElement('article');
                    card.className = 'service-card';
                    const iconBox = document.createElement('div');
                    iconBox.className = 'service-icon';
                    const cardIcon = document.createElement('i');
                    cardIcon.className = /^(fas|far|fab) fa-[a-z0-9-]+$/.test(service.icon || '') ? service.icon : 'fas fa-star';
                    iconBox.appendChild(cardIcon);
                    const title = document.createElement('h3');
                    setText(title, service.title);
                    const description = document.createElement('p');
                    setText(description, service.description);
                    const list = document.createElement('ul');
                    list.className = 'service-features';
                    (Array.isArray(service.features) ? service.features : []).forEach(function (feature) {
                        const item = document.createElement('li');
                        const check = document.createElement('i');
                        check.className = 'fas fa-check';
                        item.append(check, document.createTextNode(' ' + feature));
                        list.appendChild(item);
                    });
                    const link = document.createElement('a');
                    link.className = 'service-link';
                    link.href = /^[a-z0-9-]+\.html$/i.test(service.link || '') ? service.link : 'contact.html';
                    setText(link, service.linkLabel || 'Get started');
                    link.appendChild(document.createTextNode(' '));
                    const arrow = document.createElement('i');
                    arrow.className = 'fas fa-arrow-right';
                    link.appendChild(arrow);
                    card.append(iconBox, title, description, list, link);
                    container.appendChild(card);
                    return;
                }
                const article = document.createElement('article');
                article.className = 'service-detail';
                const iconBox = document.createElement('span');
                iconBox.className = 'value-icon';
                const icon = document.createElement('i');
                icon.className = /^(fas|far|fab) fa-[a-z0-9-]+$/.test(service.icon || '') ? service.icon : 'fas fa-star';
                icon.setAttribute('aria-hidden', 'true');
                iconBox.appendChild(icon);
                const body = document.createElement('div');
                const title = document.createElement('h2');
                setText(title, service.title);
                const description = document.createElement('p');
                setText(description, service.description);
                const link = document.createElement('a');
                link.className = 'text-link';
                link.href = /^[a-z0-9-]+\.html$/i.test(service.link || '') ? service.link : 'contact.html';
                setText(link, service.linkLabel || 'Contact us');
                const arrow = document.createElement('i');
                arrow.className = 'fas fa-arrow-right';
                link.appendChild(document.createTextNode(' '));
                link.appendChild(arrow);
                body.append(title, description, link);
                article.append(iconBox, body);
                container.appendChild(article);
            });
        });
    }

    function renderPortfolio(portfolio) {
        document.querySelectorAll('[data-portfolio-list]').forEach(function (container) {
            container.replaceChildren();
            (portfolio.items || []).forEach(function (item) {
                const card = document.createElement('article');
                card.className = 'portfolio-item';
                card.dataset.category = item.category || 'social';
                const imageContainer = document.createElement('div');
                imageContainer.className = 'portfolio-image';
                const imageUrl = validImageUrl(item.image);
                if (imageUrl) {
                    const image = document.createElement('img');
                    image.src = imageUrl;
                    image.alt = item.title || 'Winning Creative project';
                    imageContainer.appendChild(image);
                }
                const overlay = document.createElement('div');
                overlay.className = 'portfolio-overlay';
                const title = document.createElement('h4');
                setText(title, item.title);
                const description = document.createElement('p');
                setText(description, item.description);
                overlay.append(title, description);
                imageContainer.appendChild(overlay);
                card.appendChild(imageContainer);
                container.appendChild(card);
            });
        });
    }

    function renderImageCards(items, selector, cardClass, imageClass, bodyClass, detailKey) {
        document.querySelectorAll(selector).forEach(function (container) {
            container.replaceChildren();
            items.forEach(function (item) {
                const card = document.createElement('article');
                card.className = cardClass;
                const imageContainer = document.createElement('div');
                imageContainer.className = imageClass;
                const imageUrl = validImageUrl(item.image);
                if (imageUrl) {
                    const image = document.createElement('img');
                    image.src = imageUrl;
                    image.alt = item.name;
                    imageContainer.appendChild(image);
                }
                const body = document.createElement('div');
                body.className = bodyClass;
                const title = document.createElement('h3');
                setText(title, item.name);
                body.appendChild(title);
                if (item.location || item.role) {
                    const detail = document.createElement('p');
                    setText(detail, item.location || item.role);
                    body.appendChild(detail);
                }
                if (item[detailKey]) {
                    const quote = document.createElement('blockquote');
                    setText(quote, item[detailKey]);
                    body.appendChild(quote);
                }
                card.append(imageContainer, body);
                container.appendChild(card);
            });
        });
    }

    function renderServiceDepartments(departments) {
        document.querySelectorAll('[data-service-departments]').forEach(function (container) {
            container.replaceChildren();
            departments.forEach(function (department) {
                const card = document.createElement('article');
                card.className = 'department-card';
                const heading = document.createElement('h2');
                setText(heading, department.title);
                const description = document.createElement('p');
                setText(description, department.description);
                const list = document.createElement('ul');
                (department.services || []).forEach(function (service) {
                    const item = document.createElement('li');
                    item.textContent = service;
                    list.appendChild(item);
                });
                card.append(heading, description, list);
                container.appendChild(card);
            });
        });
    }

    function renderStructuredCards(items, selector, className) {
        document.querySelectorAll(selector).forEach(function (container) {
            container.replaceChildren();
            items.forEach(function (item) {
                const card = document.createElement('article');
                card.className = className;
                if (item.number) {
                    const number = document.createElement('span');
                    number.className = 'process-number';
                    setText(number, item.number);
                    card.appendChild(number);
                }
                const heading = document.createElement('h3');
                setText(heading, item.title);
                const description = document.createElement('p');
                setText(description, item.description);
                card.append(heading, description);
                container.appendChild(card);
            });
        });
    }

    function renderProjectDetail(project) {
        if (!project) return;
        document.querySelectorAll('[data-project-content]').forEach(function (element) {
            const value = project[element.getAttribute('data-project-content')];
            setText(element, value);
        });
        const list = document.querySelector('[data-project-deliverables]');
        if (list && Array.isArray(project.deliverables)) {
            list.replaceChildren();
            project.deliverables.forEach(function (item) {
                const entry = document.createElement('li');
                setText(entry, item);
                list.appendChild(entry);
            });
        }
        document.querySelectorAll('[data-project-content-image]').forEach(function (image) {
            const imageKey = image.getAttribute('data-project-content-image') || 'image';
            const imagePanel = image.closest('[data-project-image-panel]');
            const imageUrl = validImageUrl(project[imageKey]);
            if (imagePanel && imageUrl) {
                image.src = imageUrl;
                image.hidden = false;
                imagePanel.classList.add('has-project-image');
            }
        });
        const video = document.querySelector('[data-project-content-video]');
        const videoUrl = validVideoUrl(project.video);
        if (video && videoUrl && video.getAttribute('src') !== videoUrl) {
            video.src = videoUrl;
            video.load();
        }
        const link = document.querySelector('[data-project-link]');
        if (link) {
            const externalUrl = /^https:\/\//i.test(project.link || '');
            link.href = externalUrl ? project.link : 'contact.html';
            link.target = externalUrl ? '_blank' : '_self';
            link.rel = externalUrl ? 'noopener noreferrer' : '';
            if (project.linkLabel) link.firstChild.textContent = project.linkLabel + ' ';
        }
    }

    async function loadContent() {
        const defaults = JSON.parse(JSON.stringify(defaultContent));
        const client = getClient();
        if (!client) return defaults;
        const result = await client.from('site_content').select('content').eq('id', 'main').maybeSingle();
        if (result.error) {
            console.error('Unable to load published website content from Supabase:', result.error.message);
            return defaults;
        }
        return result.data && result.data.content ? mergeWithDefaults(defaults, result.data.content) : defaults;
    }

    function applyContent(content) {
        window.WinningSiteContent.current = content;
        document.querySelectorAll('[data-content]').forEach(function (element) {
            setText(element, getPath(content, element.getAttribute('data-content')));
        });
        document.querySelectorAll('[data-content-image]').forEach(function (element) {
            const imageUrl = validImageUrl(getPath(content, element.getAttribute('data-content-image')));
            if (imageUrl) element.src = imageUrl;
        });
        document.querySelectorAll('[data-content-href]').forEach(function (element) {
            const href = getPath(content, element.getAttribute('data-content-href'));
            if (typeof href === 'string' && /^(https:\/\/|mailto:|tel:)/i.test(href)) element.href = href;
        });
        const contact = content.contact || defaultContent.contact;
        document.querySelectorAll('[data-shell-content]').forEach(function (element) {
            setText(element, contact[element.getAttribute('data-shell-content')]);
        });
        document.querySelectorAll('[data-shell-href]').forEach(function (element) {
            const href = contact[element.getAttribute('data-shell-href')];
            if (typeof href === 'string' && /^(mailto:|tel:|https:\/\/)/i.test(href)) element.href = href;
        });
        renderProjectCards(Array.isArray(content.projects) ? content.projects : defaultContent.projects);
        renderServices(content.services && Array.isArray(content.services.items) ? content.services.items : defaultContent.services.items);
        renderServiceDepartments(content.services && Array.isArray(content.services.departments) ? content.services.departments : defaultContent.services.departments);
        renderPortfolio(content.portfolio || defaultContent.portfolio);
        const about = content.about || defaultContent.about;
        renderStructuredCards(about.process || [], '[data-about-list="process"]', 'process-card');
        renderStructuredCards(about.industries || [], '[data-about-list="industries"]', 'industry-card');
        renderStructuredCards(about.whyUs || [], '[data-about-list="why-us"]', 'reason-card');
        renderStructuredCards(about.engagements || [], '[data-about-list="engagements"]', 'engagement-card');
        renderImageCards(content.team && Array.isArray(content.team.members) ? content.team.members : defaultContent.team.members,
            '[data-team-list]', 'team-card', 'team-image', 'team-content', 'bio');
        renderImageCards(content.testimonials && Array.isArray(content.testimonials.items) ? content.testimonials.items : defaultContent.testimonials.items,
            '[data-testimonial-list]', 'testimonial-card', 'testimonial-image', 'testimonial-content', 'quote');
        if (document.body.dataset.projectSlug) {
            const project = (content.projects || []).find(function (entry) {
                return entry.slug === document.body.dataset.projectSlug;
            });
            renderProjectDetail(project);
        }
    }

    window.WinningSiteContent = {
        defaults: defaultContent,
        current: defaultContent,
        getClient: getClient,
        merge: function (content) { return mergeWithDefaults(defaultContent, content); }
    };

    loadContent().then(applyContent).catch(function (error) {
        console.error('Unable to load website content:', error);
        applyContent(defaultContent);
    });
}());
