// Editable site content. Image and sound paths are relative to the repository root.
const siteData = {
  timeline: [
    { year: "1980", title: "Tome I", description: "Official story details will be added when available." },
    { year: "1990", title: "Eclipse Returns / Tome II", description: "Official story details will be added when available." },
    { year: "2000", title: "Find Sarah", description: "A horror game in development by Swan Studio.", link: "pages/find-sarah.html" },
    { year: "2010", title: "Tome III", description: "Official story details will be added when available." }
  ],
  archive: [
    { id: "MER-001", title: "Institutional index", category: "Historical records", classification: "PUBLIC", timestamp: "Not available", preview: "A placeholder for a historical record.", body: "PLACEHOLDER RECORD\n\nOfficial historical documents have not yet been provided.\n\n[REDACTED]" },
    { id: "MER-002", title: "Patient record", category: "Patient records", classification: "RESTRICTED", timestamp: "Not available", preview: "Access to this record is restricted.", body: "ACCESS DENIED\n\nThis placeholder record is restricted. No patient information is available." },
    { id: "MER-003", title: "Investigation report", category: "Investigation reports", classification: "CLASSIFIED", timestamp: "Not available", preview: "A placeholder for an investigation report.", body: "PLACEHOLDER REPORT\n\nDetails pending official materials.\n\n[REDACTED]" },
    { id: "MER-004", title: "Photograph index", category: "Photographs", classification: "UNAVAILABLE", timestamp: "Not available", preview: "The image file is currently unavailable.", body: "FILE UNAVAILABLE\n\nNo official photograph has been supplied." },
    { id: "MER-005", title: "Recovered document", category: "Corrupted files", classification: "CORRUPTED", timestamp: "Not available", preview: "The contents of this file cannot be read.", body: "READ ERROR\n\nThe placeholder file could not be reconstructed.\n\n[DATA UNAVAILABLE]" }
  ],
  characters: [
    { name: "Profile pending", game: "To be announced", classification: "UNFILED", description: "Official character details and portrait have not yet been provided.", image: "assets/images/character-placeholder.svg" }
  ],
  media: [
    { title: "Screenshot placeholder", category: "SCREENSHOTS", image: "assets/images/media-placeholder.svg", alt: "Placeholder for a future official screenshot" },
    { title: "Character illustration placeholder", category: "CHARACTERS", image: "assets/images/media-placeholder.svg", alt: "Placeholder for a future character illustration" },
    { title: "Promotional poster placeholder", category: "POSTERS", image: "assets/images/media-placeholder.svg", alt: "Placeholder for a future promotional poster" },
    { title: "Environment artwork placeholder", category: "ENVIRONMENTS", image: "assets/images/media-placeholder.svg", alt: "Placeholder for future environment artwork" },
    { title: "Development artwork placeholder", category: "DEVELOPMENT", image: "assets/images/media-placeholder.svg", alt: "Placeholder for future development artwork" },
    { title: "Concept art placeholder", category: "CONCEPT ART", image: "assets/images/media-placeholder.svg", alt: "Placeholder for future concept artwork" }
  ],
  news: [
    { title: "Development log placeholder", date: "Date to be announced", tag: "PLACEHOLDER", image: "assets/images/media-placeholder.svg", summary: "Future studio updates will appear in this directory.", body: "This is an editable placeholder, not an official development update. Replace it with a title, date, image and article when a report is ready." }
  ],
  // Add a licensed local audio file here to enable the optional sound control.
  sound: ""
};
