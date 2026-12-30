// Validación del formulario de contacto en el navegador, sin zod.
// zod (incluso zod/mini) mete ~400 KB de JS sin comprimir en la home con Turbopack, porque sus
// índices reexportan el módulo entero (locales incluidos) y no se puede podar. El servidor sigue
// validando con zod en `validations.ts`; estas reglas son las mismas, con los mismos mensajes.
import { SERVICES } from "@/lib/constants";

export interface ContactFormData {
  nombre: string;
  telefono: string;
  email?: string;
  servicio: string;
  mensaje?: string;
}

export const serviceOptions = [
  ...SERVICES.map((service) => ({
    value: service.id,
    label: service.title,
    // Nombre en inglés que ya publica la web; si faltara, se muestra el español.
    labelEn: service.titleEn ?? service.title,
  })),
  { value: "otro", label: "Otro Servicio", labelEn: "Other service" },
];

const PHONE = /^[\d\s\-\(\)\+]+$/;
// La misma expresión que usa zod para `.email()`.
const EMAIL = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;

// Los mismos avisos que `contactFormSchema` (es) y `contactFormSchemaEn` (en) de `validations.ts`.
const MESSAGES = {
  es: {
    nombreMin: "El nombre debe tener al menos 2 caracteres",
    nombreMax: "El nombre no puede exceder 100 caracteres",
    telefonoMin: "Ingrese un número de teléfono válido",
    telefonoChars: "El teléfono solo puede contener números, espacios, guiones y paréntesis",
    email: "Ingrese un correo válido",
    servicio: "Seleccione un servicio",
    mensajeMax: "El mensaje no puede exceder 500 caracteres",
  },
  en: {
    nombreMin: "Name must be at least 2 characters",
    nombreMax: "Name cannot exceed 100 characters",
    telefonoMin: "Please enter a valid phone number",
    telefonoChars: "Phone can only contain numbers, spaces, hyphens and parentheses",
    email: "Please enter a valid email",
    servicio: "Please select a service",
    mensajeMax: "Message cannot exceed 500 characters",
  },
};

export type ContactFormLocale = keyof typeof MESSAGES;

/** Primer error de cada campo, o un objeto vacío si todo es válido. Las reglas no dependen del idioma. */
export function validateContactForm(
  v: ContactFormData,
  locale: ContactFormLocale = "es"
): Partial<Record<keyof ContactFormData, string>> {
  const m = MESSAGES[locale];
  const e: Partial<Record<keyof ContactFormData, string>> = {};
  const nombre = v.nombre ?? "";
  if (nombre.length < 2) e.nombre = m.nombreMin;
  else if (nombre.length > 100) e.nombre = m.nombreMax;
  const telefono = v.telefono ?? "";
  if (telefono.length < 10) e.telefono = m.telefonoMin;
  else if (!PHONE.test(telefono)) e.telefono = m.telefonoChars;
  if (v.email && !EMAIL.test(v.email)) e.email = m.email;
  if (!v.servicio) e.servicio = m.servicio;
  if (v.mensaje && v.mensaje.length > 500) e.mensaje = m.mensajeMax;
  return e;
}
