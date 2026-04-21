// Template configurations
const templates = {
    'program-intro': {
        name: 'Program Introduction',
        fields: [
            { id: 'title', label: 'Program Title', type: 'text', placeholder: 'e.g., Time to Value (TTV) gaps: Creating value out of nothing', required: true },
            { id: 'description', label: 'Program Description', type: 'textarea', placeholder: 'Brief description of what attendees will learn', required: true },
            { id: 'speakers', label: 'Speakers', type: 'text', placeholder: 'e.g., @Anisha Patro and @Alina Jacob', required: true },
            { id: 'date', label: 'Date', type: 'text', placeholder: 'e.g., Wednesday, 22 April 2026', required: true },
            { id: 'time', label: 'Time', type: 'text', placeholder: 'e.g., 10:00 AM - 10:59 AM CT', required: true },
            { id: 'enrollUrl', label: 'Enrollment URL', type: 'text', placeholder: 'https://ec.yourlearning.ibm.com/...', required: true },
            { id: 'bannerUrl', label: 'Banner Image URL', type: 'text', placeholder: 'https://github.com/.../Banner.jpg (Create at: https://pages.github.ibm.com/Noah-Trevino/ibm-compose/build/slack-banner)', required: false },
            { id: 'learningPoints', label: 'Learning Points (comma separated)', type: 'textarea', placeholder: 'What makes a strong empty state, Carbon\'s approach, Real examples', required: false }
        ]
    },
    'reminder': {
        name: 'Reminder Announcement',
        fields: [
            { id: 'title', label: 'Program Title', type: 'text', placeholder: 'e.g., 2026 Enablement Strategy: Becoming an AI+ Content Creator', required: true },
            { id: 'description', label: 'Description', type: 'textarea', placeholder: 'Brief reminder message', required: true },
            { id: 'speakers', label: 'Speakers', type: 'text', placeholder: 'e.g., @jenniferchen | @kschlamb | @bmcgrat', required: true },
            { id: 'date', label: 'Date', type: 'text', placeholder: 'e.g., Wednesday, 18 March 2026', required: true },
            { id: 'time', label: 'Time', type: 'text', placeholder: 'e.g., 10:00 AM - 10:59 AM CT', required: true },
            { id: 'enrollUrl', label: 'Enrollment URL', type: 'text', placeholder: 'https://ec.yourlearning.ibm.com/...', required: true },
            { id: 'bannerUrl', label: 'Banner Image URL', type: 'text', placeholder: 'https://github.com/.../Banner.jpg (Create at: https://pages.github.ibm.com/Noah-Trevino/ibm-compose/build/slack-banner)', required: false },
            { id: 'emoji', label: 'Emoji', type: 'text', placeholder: 'e.g., 📚', required: false }
        ]
    },
    '5min-reminder': {
        name: '5 Minute Reminder',
        fields: [
            { id: 'title', label: 'Program Title', type: 'text', placeholder: 'e.g., Amplitude AI in Action', required: true },
            { id: 'description', label: 'Description', type: 'textarea', placeholder: 'Brief description', required: true },
            { id: 'speakers', label: 'Speakers', type: 'text', placeholder: 'e.g., @Arthi Vijayaraghavan and @andy', required: true },
            { id: 'joinUrl', label: 'Join Session URL', type: 'text', placeholder: 'https://...', required: true },
            { id: 'bannerUrl', label: 'Banner Image URL', type: 'text', placeholder: 'https://github.com/.../Banner.jpg (Create at: https://pages.github.ibm.com/Noah-Trevino/ibm-compose/build/slack-banner)', required: false }
        ]
    },
    '15min-reminder': {
        name: '15 Minute Reminder',
        fields: [
            { id: 'title', label: 'Program Title', type: 'text', placeholder: 'e.g., Product Launches: NPI Updates, GTM Launch Playbook', required: true },
            { id: 'description', label: 'Description', type: 'textarea', placeholder: 'Brief description', required: true },
            { id: 'joinUrl', label: 'Join Session URL', type: 'text', placeholder: 'https://...', required: true },
            { id: 'bannerUrl', label: 'Banner Image URL', type: 'text', placeholder: 'https://github.com/.../Banner.jpg (Create at: https://pages.github.ibm.com/Noah-Trevino/ibm-compose/build/slack-banner)', required: false }
        ]
    },
    'playback': {
        name: 'Playback Recording',
        fields: [
            { id: 'title', label: 'Program Title', type: 'text', placeholder: 'e.g., Figma AI & Make Enablement Webinar replay', required: true },
            { id: 'description', label: 'Description', type: 'textarea', placeholder: 'Message for those who missed the webinar', required: true },
            { id: 'speakers', label: 'Speakers (Thank you message)', type: 'text', placeholder: 'e.g., @Steve Kim, @Ben, @Sutop Mukherjee', required: true },
            { id: 'replayUrl', label: 'Replay URL', type: 'text', placeholder: 'https://...', required: true },
            { id: 'links', label: 'Essential Links (JSON format)', type: 'textarea', placeholder: '[{"title": "Figma Enablement for Designers", "url": "https://..."}, {"title": "Enablement for PMs", "url": "https://..."}]', required: false },
            { id: 'feedbackMessage', label: 'Feedback Message', type: 'textarea', placeholder: 'What topics are you excited to learn more about?', required: false }
        ]
    },
    'coming-soon': {
        name: 'Coming Soon',
        fields: [
            { id: 'title', label: 'Program Title', type: 'text', placeholder: 'e.g., Winning Products Series', required: true },
            { id: 'description', label: 'Teaser Description', type: 'textarea', placeholder: 'What to expect from the upcoming program', required: true },
            { id: 'date', label: 'Launch Date', type: 'text', placeholder: 'e.g., Coming in May 2026', required: true },
            { id: 'bannerUrl', label: 'Banner Image URL', type: 'text', placeholder: 'https://github.com/.../Banner.jpg (Create at: https://pages.github.ibm.com/Noah-Trevino/ibm-compose/build/slack-banner)', required: false }
        ]
    },
    'launch': {
        name: 'Launch Announcement',
        fields: [
            { id: 'title', label: 'Program Title', type: 'text', placeholder: 'e.g., Winning Products Series - Now Live!', required: true },
            { id: 'description', label: 'Launch Description', type: 'textarea', placeholder: 'Announce the program launch', required: true },
            { id: 'ctaText', label: 'Call to Action Text', type: 'text', placeholder: 'e.g., EXPLORE NOW', required: true },
            { id: 'ctaUrl', label: 'Call to Action URL', type: 'text', placeholder: 'https://...', required: true },
            { id: 'bannerUrl', label: 'Banner Image URL', type: 'text', placeholder: 'https://github.com/.../Banner.jpg (Create at: https://pages.github.ibm.com/Noah-Trevino/ibm-compose/build/slack-banner)', required: false }
        ]
    }
};

// DOM Elements
const announcementTypeSelect = document.getElementById('announcementType');
const formFieldsContainer = document.getElementById('formFields');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const previewBox = document.getElementById('preview');
const codeOutput = document.getElementById('codeOutput');
const jsonCodePre = document.getElementById('jsonCode');

let currentFormData = {};

// Event Listeners
announcementTypeSelect.addEventListener('change', handleTemplateChange);
generateBtn.addEventListener('click', generateAnnouncement);
copyBtn.addEventListener('click', copyToClipboard);

function handleTemplateChange(e) {
    const templateType = e.target.value;
    
    if (!templateType) {
        formFieldsContainer.innerHTML = '';
        generateBtn.disabled = true;
        return;
    }
    
    const template = templates[templateType];
    renderFormFields(template.fields);
    generateBtn.disabled = false;
    
    // Reset preview
    previewBox.innerHTML = '<p class="placeholder">Fill in the details and click "Generate Slack Code"</p>';
    codeOutput.style.display = 'none';
    copyBtn.disabled = true;
}

function renderFormFields(fields) {
    formFieldsContainer.innerHTML = '';
    
    fields.forEach(field => {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const label = document.createElement('label');
        label.textContent = field.label + (field.required ? ' *' : '');
        label.setAttribute('for', field.id);
        
        let input;
        if (field.type === 'textarea') {
            input = document.createElement('textarea');
        } else {
            input = document.createElement('input');
            input.type = field.type;
        }
        
        input.id = field.id;
        input.name = field.id;
        input.placeholder = field.placeholder;
        input.className = 'form-control';
        if (field.required) {
            input.required = true;
        }
        
        formGroup.appendChild(label);
        formGroup.appendChild(input);
        
        if (field.placeholder) {
            const small = document.createElement('small');
            small.textContent = field.placeholder;
            formGroup.appendChild(small);
        }
        
        formFieldsContainer.appendChild(formGroup);
    });
}

function generateAnnouncement() {
    const templateType = announcementTypeSelect.value;
    const template = templates[templateType];
    
    // Collect form data
    currentFormData = {};
    let isValid = true;
    
    template.fields.forEach(field => {
        const input = document.getElementById(field.id);
        const value = input.value.trim();
        
        if (field.required && !value) {
            input.style.borderColor = '#da1e28';
            isValid = false;
        } else {
            input.style.borderColor = '#8d8d8d';
            currentFormData[field.id] = value;
        }
    });
    
    if (!isValid) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Generate Slack blocks based on template
    const slackBlocks = generateSlackBlocks(templateType, currentFormData);
    
    // Display preview
    displayPreview(templateType, currentFormData);
    
    // Display JSON code
    jsonCodePre.textContent = JSON.stringify(slackBlocks, null, 2);
    codeOutput.style.display = 'block';
    copyBtn.disabled = false;
    
    // Scroll to preview
    previewBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function generateSlackBlocks(templateType, data) {
    const blocks = [];
    
    // Header block with emoji
    const emojiMap = {
        'program-intro': '🎓',
        'reminder': '⏰',
        '5min-reminder': '🔔',
        '15min-reminder': '🔔',
        'playback': '📺',
        'coming-soon': '🚀',
        'launch': '🎉'
    };
    
    blocks.push({
        type: "header",
        text: {
            type: "plain_text",
            text: `${data.emoji || emojiMap[templateType]} ${data.title}`,
            emoji: true
        }
    });
    
    // Description section
    if (data.description) {
        blocks.push({
            type: "section",
            text: {
                type: "mrkdwn",
                text: data.description
            }
        });
    }
    
    // Banner image - Add AFTER header and description
    if (data.bannerUrl) {
        blocks.push({
            type: "image",
            image_url: data.bannerUrl,
            alt_text: "Program Banner"
        });
    }
    
    // Template-specific blocks
    switch (templateType) {
        case 'program-intro':
        case 'reminder':
            // Speakers
            if (data.speakers) {
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: `🎤 *Speakers:*\n${data.speakers}`
                    }
                });
            }
            
            // Date and Time
            if (data.date && data.time) {
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: `📅 *Date:* ${data.date}\n⏰ *Time:* ${data.time}`
                    }
                });
            }
            
            // Learning points
            if (data.learningPoints) {
                const points = data.learningPoints.split(',').map(p => `▶ ${p.trim()}`).join('\n');
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: `💡 *What you'll learn:*\n${points}`
                    }
                });
            }
            
            // Enroll button
            if (data.enrollUrl) {
                blocks.push({
                    type: "actions",
                    elements: [{
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "ENROLL NOW",
                            emoji: true
                        },
                        url: data.enrollUrl,
                        action_id: "enroll_button"
                    }]
                });
            }
            break;
            
        case '5min-reminder':
        case '15min-reminder':
            const minutes = templateType === '5min-reminder' ? '5 minutes' : '15 minutes';
            
            blocks[0].text.text = `🔔 Live in ${minutes} — ${data.title}`;
            
            if (data.speakers) {
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: `Learn from ${data.speakers}`
                    }
                });
            }
            
            if (data.joinUrl) {
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: "Step in and level up your next launch"
                    }
                });
                
                blocks.push({
                    type: "actions",
                    elements: [{
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "JOIN THE SESSION",
                            emoji: true
                        },
                        url: data.joinUrl,
                        action_id: "join_button"
                    }]
                });
            }
            break;
            
        case 'playback':
            if (data.speakers) {
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: `A special thanks to our speakers ${data.speakers} for sharing valuable insights.`
                    }
                });
            }
            
            if (data.replayUrl) {
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: "▶️ *Watch the webinar playback*"
                    }
                });
                
                blocks.push({
                    type: "actions",
                    elements: [{
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "REPLAY",
                            emoji: true
                        },
                        url: data.replayUrl,
                        action_id: "replay_button"
                    }]
                });
            }
            
            // Essential links
            if (data.links) {
                try {
                    const links = JSON.parse(data.links);
                    blocks.push({
                        type: "section",
                        text: {
                            type: "mrkdwn",
                            text: "🔗 *Essential links*"
                        }
                    });
                    
                    const linkElements = links.map(link => ({
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Link",
                            emoji: true
                        },
                        url: link.url,
                        action_id: `link_${link.title.replace(/\s+/g, '_')}`
                    }));
                    
                    blocks.push({
                        type: "actions",
                        elements: linkElements
                    });
                } catch (e) {
                    console.error('Invalid JSON for links');
                }
            }
            
            // Feedback
            if (data.feedbackMessage) {
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: `💡 ${data.feedbackMessage}`
                    }
                });
            }
            break;
            
        case 'coming-soon':
            if (data.date) {
                blocks.push({
                    type: "section",
                    text: {
                        type: "mrkdwn",
                        text: `📅 *${data.date}*`
                    }
                });
            }
            break;
            
        case 'launch':
            if (data.ctaUrl) {
                blocks.push({
                    type: "actions",
                    elements: [{
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: data.ctaText || "LEARN MORE",
                            emoji: true
                        },
                        url: data.ctaUrl,
                        action_id: "cta_button"
                    }]
                });
            }
            break;
    }
    
    return { blocks };
}

function displayPreview(templateType, data) {
    const emojiMap = {
        'program-intro': '🎓',
        'reminder': '⏰',
        '5min-reminder': '🔔',
        '15min-reminder': '🔔',
        'playback': '📺',
        'coming-soon': '🚀',
        'launch': '🎉'
    };
    
    let previewHTML = `
        <div class="slack-message">
            <div class="slack-header">
                <div class="slack-app-icon">IBM</div>
                <strong>Your App</strong> <span style="color: #616061; margin-left: 8px;">APP 11:07 PM</span>
            </div>
            <div class="slack-title">${data.emoji || emojiMap[templateType]} ${data.title}</div>
    `;
    
    if (data.description) {
        previewHTML += `<div class="slack-text">${data.description}</div>`;
    }
    
    // Banner comes right after description
    if (data.bannerUrl) {
        previewHTML += `<img src="${data.bannerUrl}" alt="Banner" class="slack-banner" onerror="this.style.display='none'">`;
    }
    
    if (data.speakers) {
        previewHTML += `<div class="slack-text">🎤 <strong>Speakers:</strong><br>${data.speakers}</div>`;
    }
    
    if (data.date && data.time) {
        previewHTML += `<div class="slack-text">📅 <strong>Date:</strong> ${data.date}<br>⏰ <strong>Time:</strong> ${data.time}</div>`;
    }
    
    if (data.learningPoints) {
        const points = data.learningPoints.split(',').map(p => `<li>${p.trim()}</li>`).join('');
        previewHTML += `<div class="slack-section"><strong>💡 What you'll learn:</strong><ul class="slack-list">${points}</ul></div>`;
    }
    
    if (data.enrollUrl) {
        previewHTML += `<a href="${data.enrollUrl}" class="slack-button" target="_blank">ENROLL NOW</a>`;
    }
    
    if (data.joinUrl) {
        previewHTML += `<a href="${data.joinUrl}" class="slack-button" target="_blank">JOIN THE SESSION</a>`;
    }
    
    if (data.replayUrl) {
        previewHTML += `<a href="${data.replayUrl}" class="slack-button" target="_blank">REPLAY</a>`;
    }
    
    if (data.ctaUrl) {
        previewHTML += `<a href="${data.ctaUrl}" class="slack-button" target="_blank">${data.ctaText || 'LEARN MORE'}</a>`;
    }
    
    previewHTML += `</div>`;
    
    previewBox.innerHTML = previewHTML;
}

function copyToClipboard() {
    const jsonText = jsonCodePre.textContent;
    
    navigator.clipboard.writeText(jsonText).then(() => {
        // Show success message
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.style.background = '#24a148';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '#393939';
        }, 2000);
    }).catch(err => {
        alert('Failed to copy to clipboard. Please copy manually.');
        console.error('Copy failed:', err);
    });
}

// Initialize
announcementTypeSelect.value = '';
generateBtn.disabled = true;

// Made with Bob
