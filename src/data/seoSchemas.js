// Structured Data JSON-LD definitions according to Schema.org standards
// Only verified, factual information from the active business assets is included.

export const homeSchemas = [
  {
    "@type": "WebSite",
    "name": "Dr. Amol Mourya",
    "url": "https://dramolmourya.com/",
    "description": "Official website of Dr. Amol Mourya - Real Estate Growth Coach, Mentor & Systems Architect."
  },
  {
    "@type": "Person",
    "name": "Dr. Amol Mourya",
    "jobTitle": "Real Estate Growth Coach & Business Mentor",
    "description": "India's 1st PhD in Real Estate with 20+ years of experience and 3.5 Lakh+ professionals trained.",
    "url": "https://dramolmourya.com/",
    "sameAs": [
      "https://youtube.com/@dramolmourya",
      "http://instagram.com/realestatewithdr.amol",
      "http://linkedin.com/in/dr-amol-mourya",
      "http://facebook.com/amolmouryaofficial"
    ]
  },
  {
    "@type": "EducationalOrganization",
    "name": "Real Estate Growth Club",
    "alternateName": "RGC",
    "url": "https://dramolmourya.com/",
    "logo": "https://dramolmourya.com/favicon-text.svg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "304-05-06, Anandam Business Centre, Ganeshpeth Colony",
      "addressLocality": "Nagpur",
      "addressRegion": "Maharashtra",
      "postalCode": "440018",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-8767538186",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi", "Marathi"]
    }
  }
];

export const aboutSchemas = [
  {
    "@type": "Person",
    "name": "Dr. Amol Mourya",
    "jobTitle": "Real Estate Growth Coach & Author",
    "honorificPrefix": "Dr.",
    "hasCredential": "PhD in Real Estate",
    "description": "Pioneering real estate coach with two decades of experience helping brokers, developers, and agency owners install predictable deal closing systems.",
    "url": "https://dramolmourya.com/about",
    "sameAs": [
      "https://youtube.com/@dramolmourya",
      "http://instagram.com/realestatewithdr.amol",
      "http://linkedin.com/in/dr-amol-mourya",
      "http://facebook.com/amolmouryaofficial"
    ]
  },
  {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://dramolmourya.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About",
        "item": "https://dramolmourya.com/about"
      }
    ]
  }
];

export const programsSchemas = [
  {
    "@type": "ItemList",
    "name": "Real Estate Growth Programs by Dr. Amol Mourya",
    "description": "Comprehensive coaching and enterprise programs for real estate professionals.",
    "itemListElement": [
      {
        "@type": "Course",
        "position": 1,
        "name": "RGC Champions Launchpad",
        "description": "2-Month Sales & Marketing Mastery for real estate brokers, developers, and agency owners.",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Real Estate Growth Club",
          "url": "https://dramolmourya.com/"
        },
        "url": "https://dramolmourya.com/programs#champions-launchpad"
      },
      {
        "@type": "Course",
        "position": 2,
        "name": "The RGC Mastermind",
        "description": "1-Year Growth Coaching exclusive to Champions Launchpad graduates.",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Real Estate Growth Club",
          "url": "https://dramolmourya.com/"
        },
        "url": "https://dramolmourya.com/programs#rgc-mastermind"
      },
      {
        "@type": "Course",
        "position": 3,
        "name": "RGC CEO Coaching",
        "description": "3–4 Month Private 1-on-1 Advisory for developers and operators with ₹1 Cr+ turnover.",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Real Estate Growth Club",
          "url": "https://dramolmourya.com/"
        },
        "url": "https://dramolmourya.com/programs#ceo-coaching"
      },
      {
        "@type": "Course",
        "position": 4,
        "name": "Corporate System Training",
        "description": "18–24 Month Whole-Team Implementation for organizations with ₹25–30 Cr+ turnover.",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Real Estate Growth Club",
          "url": "https://dramolmourya.com/"
        },
        "url": "https://dramolmourya.com/programs#corporate-training"
      },
      {
        "@type": "Course",
        "position": 5,
        "name": "RGC System Consultation",
        "description": "Elite Strategic Advisory and Priority Hotline for organizations with ₹100 Cr+ turnover.",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Real Estate Growth Club",
          "url": "https://dramolmourya.com/"
        },
        "url": "https://dramolmourya.com/programs#system-consultation"
      }
    ]
  },
  {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://dramolmourya.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Programs",
        "item": "https://dramolmourya.com/programs"
      }
    ]
  }
];

export const reviewsSchemas = [
  {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://dramolmourya.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Reviews & Results",
        "item": "https://dramolmourya.com/reviews"
      }
    ]
  }
];

export const contactSchemas = [
  {
    "@type": "LocalBusiness",
    "name": "Dr. Amol Mourya - Real Estate Growth Club Headquarters",
    "url": "https://dramolmourya.com/contact",
    "telephone": "+91 8767538186",
    "email": "dramolmourya@gmail.com",
    "image": "https://dramolmourya.com/images/Rgc-Champions-Launchpad-Banner-1024x1024.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "304-05-06, Anandam Business Centre, Ganeshpeth Colony",
      "addressLocality": "Nagpur",
      "addressRegion": "Maharashtra",
      "postalCode": "440018",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "19:00"
      }
    ]
  },
  {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://dramolmourya.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Contact",
        "item": "https://dramolmourya.com/contact"
      }
    ]
  }
];

export const workshopSchemas = [
  {
    "@type": "EducationEvent",
    "name": "3.5-Hour Online Real Estate Workshop with Dr. Amol Mourya",
    "description": "Master high-converting lead generation, site visits, and predictable property deal closures.",
    "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
    "eventStatus": "https://schema.org/EventScheduled",
    "organizer": {
      "@type": "Person",
      "name": "Dr. Amol Mourya",
      "url": "https://dramolmourya.com/"
    },
    "location": {
      "@type": "VirtualLocation",
      "url": "https://dramolmourya.com/workshop"
    }
  },
  {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://dramolmourya.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Workshop",
        "item": "https://dramolmourya.com/workshop"
      }
    ]
  }
];
