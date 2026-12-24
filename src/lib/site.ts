// Site-wide contact details. Set whatsappNumber (digits only, with country code) once known.
export const whatsappNumber = "";

const greeting = "Hi ARRAY, I'd like to start a project.";

export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(greeting)}`;
