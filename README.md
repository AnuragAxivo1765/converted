# Axivo Website - Converted Version

This folder contains the fully functional HTML, CSS, and JavaScript version of the Axivo website with working EmailJS integration.

## ✅ What's Been Implemented

### 1. **EmailJS Integration**
- ✅ EmailJS SDK loaded from CDN
- ✅ Initialized with public key: `CTyckwV3sTJM02ilU`
- ✅ Service ID: `service_tinpl7d`
- ✅ Template ID: `template_n93c3yu`

### 2. **Form Submission Features**
- ✅ Real-time form validation
- ✅ Loading state during submission (button shows "Sending...")
- ✅ Success notification via toast message
- ✅ Error handling with user-friendly alerts
- ✅ Form reset after successful submission
- ✅ Console logging for debugging

### 3. **Form Fields**
The contact form captures:
- **Name** (`user_name` in EmailJS)
- **Email** (`user_email` in EmailJS)
- **Message** (`message` in EmailJS)

## 📁 Files

- **index.html** - Main HTML structure with EmailJS SDK
- **styles.css** - Complete styling with glassmorphism effects
- **script.js** - JavaScript with EmailJS integration

## 🔧 How It Works

1. User fills out the contact form
2. Form validation runs on submit
3. Button enters loading state ("Sending...")
4. EmailJS sends the email to your configured service
5. On success:
   - Success toast appears
   - Form is reset
   - Button returns to normal state
6. On error:
   - Alert shows error message
   - Button returns to normal state
   - User can try again

## 🚀 Usage

Simply open `index.html` in a web browser. The form will automatically work with the configured EmailJS service.

## 📝 Notes

- The EmailJS configuration is already set up with the same credentials from the `/new` folder
- All form submissions will be sent through EmailJS
- Toast notifications provide user feedback
- The form includes client-side validation for better UX

## 🔐 EmailJS Configuration

If you need to change the EmailJS settings, update these values in `script.js`:

```javascript
// In the DOMContentLoaded event listener
emailjs.init("YOUR_PUBLIC_KEY");

// In the handleSubmit function
emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    user_name: userName,
    user_email: userEmail,
    message: message
})
```

## ✨ Additional Features

- Smooth scrolling navigation
- Mobile-responsive design
- Animated sections on scroll
- Glassmorphism UI effects
- Toast notifications
- Loading states
- Error handling
