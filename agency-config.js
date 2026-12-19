/**
 * ============================================================================
 * PERSONAL AGENCY LANDING PAGE — 1-FILE CONFIGURATION
 * ============================================================================
 * Update these details with YOUR name, WhatsApp number, and pricing before
 * sending this link to restaurant owners!
 */
window.AGENCY_CONFIG = {
  brandName: "TableFill Studio",
  ownerName: "Your Name",
  badgeText: "Restaurant Growth & Web Specialist",
  city: "Serving Local Restaurants & Cafes",

  // Your Contact Details (Used for all "Hire Me / Book Demo" buttons)
  whatsappNumber: "919876543210", // Replace with YOUR WhatsApp number (country code + digits)
  phoneDisplay: "+91 98765 43210",
  email: "hello@tablefillstudio.com",

  // Pricing Packages (Customize currency & prices for your market)
  currency: "₹",
  packages: [
    {
      name: "Starter Launch",
      price: "4,999",
      period: "one-time",
      popular: false,
      description: "Perfect for walk-in restaurants that need a crisp digital front door fast.",
      features: [
        "Custom mobile-first restaurant landing page",
        "Walk-In Welcome Offer & 10-sec WhatsApp table hold",
        "Interactive menu with direct WhatsApp order builder",
        "1-Tap Google Maps directions & live Open Now badge",
        "Launched in 48 hours"
      ]
    },
    {
      name: "Walk-In Growth System",
      price: "8,999",
      period: "one-time",
      popular: true,
      description: "Complete customer & Google review engine built to fill empty weekday tables.",
      features: [
        "Everything in Starter Launch",
        "5★ Google Review Magnet + Private WhatsApp Complaint Shield",
        "Birthday, Family & Office Catering inquiry section",
        "Printable Table QR card design for instant table reviews",
        "Custom dish photography polish & copywriting",
        "30 days of free menu & offer updates"
      ]
    },
    {
      name: "Full Growth Partner",
      price: "3,999",
      period: "/ month",
      popular: false,
      description: "Hands-off ongoing updates, seasonal promos, and Google Business tuning.",
      features: [
        "Full Walk-In Growth System included",
        "Monthly seasonal offers & festival combo updates",
        "Google Business Profile photo & post optimization",
        "Monthly WhatsApp inquiry & review growth check-in",
        "Priority same-day menu & price edits"
      ]
    }
  ]
};
