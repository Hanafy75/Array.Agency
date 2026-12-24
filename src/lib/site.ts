// Site-wide contact details. whatsappNumber is digits only, with country code (Egypt, 20).
export const whatsappNumber = "201124832394";

const greeting = "Hi ARRAY, I'd like to start a project.";

export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(greeting)}`;
