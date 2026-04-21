# IBM Slack Announcement Generator

A simple, user-friendly web application that helps you create professional Slack announcements with IBM styling. Perfect for designers and non-coders who need to generate Slack Block Kit JSON code quickly.

## Features

✨ **7 Pre-built Templates:**
- Program Introduction
- Reminder Announcement
- 5 Minute Reminder
- 15 Minute Reminder
- Playback Recording
- Coming Soon
- Launch Announcement

🎨 **IBM Design System Styling:**
- IBM Blue branding
- IBM Plex Sans font
- Professional, clean interface

📋 **Easy to Use:**
1. Select announcement type from dropdown
2. Fill in the form fields
3. Click "Generate Slack Code"
4. Copy the JSON code
5. Paste directly into Slack

🔍 **Live Preview:**
- See how your announcement will look in Slack
- Preview updates as you fill in details

## How to Use

### Step 1: Open the Application
Simply open `index.html` in your web browser. No installation or server required!

### Step 2: Select Template
Choose the type of announcement you want to create from the dropdown menu.

### Step 3: Fill in Details
Complete the form fields that appear. Required fields are marked with an asterisk (*).

**Common Fields:**
- **Program Title**: The main title of your announcement
- **Description**: Brief description of the program/event
- **Speakers**: Names of presenters (use @ mentions like @Name)
- **Date**: Event date (e.g., Wednesday, 22 April 2026)
- **Time**: Event time (e.g., 10:00 AM - 10:59 AM CT)
- **URLs**: Links for enrollment, joining, or replay
- **Banner Image URL**: Optional image URL for visual appeal

### Step 4: Generate Code
Click the "Generate Slack Code" button to create your announcement.

### Step 5: Copy and Use
Click "Copy JSON Code" to copy the Slack Block Kit JSON to your clipboard, then paste it into Slack.

## Using in Slack

### Method 1: Slack Block Kit Builder
1. Go to [Slack Block Kit Builder](https://app.slack.com/block-kit-builder)
2. Paste your generated JSON code
3. Preview and send to your channel

### Method 2: Slack API
1. Use the generated JSON in your Slack app or bot
2. Send via `chat.postMessage` API with the blocks parameter

### Method 3: Workflow Builder
1. Create a workflow in Slack
2. Use "Send a message" action
3. Paste the JSON in the message composer

## Template Details

### Program Introduction
Perfect for announcing new programs, webinars, or training sessions.
- Includes learning points
- Enrollment button
- Speaker information
- Date and time details

### Reminder Announcement
Send reminders for upcoming events.
- Event details
- Speaker highlights
- Enrollment link
- Custom emoji support

### 5 Minute / 15 Minute Reminder
Last-minute reminders before an event starts.
- Urgent notification style
- Quick join button
- Minimal details for fast reading

### Playback Recording
Share recordings after an event.
- Thank you message for speakers
- Replay link
- Essential resource links
- Feedback request

### Coming Soon
Tease upcoming programs.
- Build anticipation
- Launch date
- Teaser description

### Launch Announcement
Announce program launches.
- Celebration style
- Call-to-action button
- Launch details

## Customization Tips

### Creating Banner Images
1. Use the **IBM Compose Slack Banner Creator**: [https://pages.github.ibm.com/Noah-Trevino/ibm-compose/build/slack-banner](https://pages.github.ibm.com/Noah-Trevino/ibm-compose/build/slack-banner)
2. Design your banner with IBM branding and styling
3. Download or get the URL for your banner
4. Paste the URL in the "Banner Image URL" field
5. Recommended size: 800x400 pixels

**Quick Access:** The banner creator link is also available in the header of the application for easy access.

### Formatting Text
- Use `@username` for mentions
- Use `*bold*` for bold text
- Use `_italic_` for italic text
- Use `` `code` `` for inline code

### Multiple Speakers
Separate speakers with commas or "and":
- `@John Doe and @Jane Smith`
- `@John, @Jane, @Bob`

## Technical Details

**Built with:**
- Pure HTML, CSS, and JavaScript
- No dependencies or frameworks
- Works offline
- Mobile responsive

**Browser Compatibility:**
- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # IBM-styled CSS
├── script.js           # Template logic and JSON generation
└── README.md          # This file
```

## Block Order

The generated Slack announcements follow this structure:
1. **Header** (with emoji and title)
2. **Description** (program description)
3. **Banner Image** (appears after header and description)
4. **Additional Details** (speakers, date, time, learning points)
5. **Action Buttons** (enroll, join, replay, etc.)

## Tips for Best Results

1. **Keep titles concise** - Aim for 60 characters or less
2. **Use clear descriptions** - Explain what attendees will learn
3. **Include speaker mentions** - Use @ to tag speakers
4. **Add banner images** - Visual elements increase engagement
5. **Test in Slack** - Preview before sending to large channels

## Troubleshooting

**Form fields not appearing?**
- Make sure you've selected a template from the dropdown

**Copy button not working?**
- Ensure you've clicked "Generate Slack Code" first
- Try using a modern browser

**Preview looks different in Slack?**
- Slack's rendering may vary slightly
- Always test in Slack Block Kit Builder first

**Banner image not showing?**
- Verify the image URL is publicly accessible
- Check that the URL ends with .jpg, .png, or .gif

## Support

For issues or questions:
1. Check that all required fields are filled
2. Verify URLs are complete and valid
3. Test the JSON in Slack Block Kit Builder

## License

Free to use for IBM internal communications and announcements.

---

**Created for IBM Software teams** to simplify Slack announcement creation with consistent branding and professional styling.