# Varsha Setup Instructions

This site has been restructured based on the reference design from `onyekachi-mn.com/about`. Follow these steps to personalize it with your information.

## 📋 What Has Been Updated

✅ **Home Section** - Hero section with greeting and CTA buttons
✅ **About Section** - Profile photo + bio + timeline of experience
✅ **Work Section** - Project showcase with cards and tags
✅ **Contact Section** - Contact methods and social links
✅ **Navigation** - Enhanced navbar with smooth navigation

## 🎨 Key Features

- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Timeline component for experience/education
- Project grid layout
- Social links integration
- Gradient backgrounds

---

## ⚙️ Personalization Steps

### 1. **Update Navbar & Home**
Edit: `src/components/Home.tsx`
Edit: `src/components/Navbar.tsx`

**Find and replace:**
- `Your Name` → Your actual name
- `A passionate developer and designer creating impactful digital experiences` → Your tagline

---

### 2. **Update About Section**
Edit: `src/components/About.tsx`

**Update the timeline data array with your experience:**

```typescript
const timelineData: TimelineItem[] = [
  {
    date: 'Now',
    title: 'Your Current Role',
    company: 'Your Company',
    description: 'What are you doing?',
    tools: ['Tool 1', 'Tool 2', 'Tool 3']
  },
  // Add more entries following the same format
];
```

**Update your bio:**
```typescript
I'm passionate about **your field of interest**. Replace this with your story...
```

**Update social links:**
- Replace `https://www.linkedin.com/in/yourprofile`
- Replace `https://github.com/yourprofile`
- Replace `mailto:your@email.com`

**Update profile photo:**
- Replace the image path: `../assets/IMG_20240317_191015_134.jpg`
- Add your profile photo to `src/assets/` folder

---

### 3. **Update Work/Projects Section**
Edit: `src/components/Work.tsx`

**Update the projects array:**

```typescript
const projects: Project[] = [
  {
    title: 'Project Name',
    description: 'What did you build? What problem did it solve?',
    tags: ['React', 'TypeScript', 'CSS'],
    link: 'https://github.com/yourprofile/project-name'
  },
  // Add more projects
];
```

---

### 4. **Update Contact Section**
Edit: `src/components/Contact.tsx`

**Update:**
- Email address: `mailto:your@email.com`
- LinkedIn: `https://www.linkedin.com/in/yourprofile`
- GitHub: `https://github.com/yourprofile`
- Twitter/X: `https://twitter.com/yourprofile`
- Footer: © 2025 Your Name

---

### 5. **Optional: Update Colors**
Edit: `src/styles/main.css`

**Update CSS variables:**
```css
:root {
  --dusty: #96858F;        /* Primary accent color */
  --lavender: #6D7993;     /* Secondary accent color */
  --overcast: #9099A2;     /* Tertiary color */
  --paper: #D5D5D5;        /* Background color */
}
```

---

## 🚀 Running Varsha

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📱 File Structure Reference

```
src/
├── components/
│   ├── Home.tsx          ← Hero section
│   ├── Navbar.tsx        ← Navigation
│   ├── About.tsx         ← Profile & timeline
│   ├── Work.tsx          ← Projects showcase
│   ├── Contact.tsx       ← Contact methods
│   └── styles/
│       └── main.css      ← All styling
├── assets/               ← Add your profile photo here
├── App.tsx               ← Main component
└── main.tsx              ← Entry point
```

---

## 💡 Tips

1. **Profile Photo**: Recommended size is 270×340px. Replace the placeholder image in `src/assets/`
2. **Timeline**: The timeline displays from newest (Now) to oldest. Add multiple entries for different roles/education
3. **Projects**: Keep descriptions concise (2-3 sentences)
4. **Links**: Always verify external links work before deploying
5. **Responsive Design**: Varsha automatically adapts to mobile, tablet, and desktop views

---

## 🎯 Example Timeline Entry

```typescript
{
  date: '2024 February',
  title: 'Senior Frontend Developer',
  company: 'Tech Company XYZ',
  description: 'Led a team of 5 developers in rebuilding the company website. Improved performance by 40% and increased user engagement by 25%.',
  tools: ['React', 'TypeScript', 'Next.js', 'TailwindCSS']
}
```

---

## ✅ Checklist Before Deploying

- [ ] Updated your name in navbar and home section
- [ ] Replaced profile photo
- [ ] Updated bio and intro text
- [ ] Added your work experience to timeline
- [ ] Added your projects to the work section
- [ ] Updated all social/contact links
- [ ] Verified all links are working
- [ ] Tested on mobile, tablet, and desktop
- [ ] Updated color scheme (optional)
- [ ] Replaced placeholder URLs with your actual links

Good luck! 🎉
