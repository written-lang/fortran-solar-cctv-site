export function getPhoneHref(phone: string) {
  const normalized = phone.replace(/[^\d+]/g, "");
  return /^\+?\d{8,15}$/.test(normalized) ? `tel:${normalized}` : null;
}

export function getWhatsAppHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const international = digits.startsWith("0") && digits.length === 10
    ? `254${digits.slice(1)}`
    : digits;
  return /^\d{8,15}$/.test(international) ? `https://wa.me/${international}` : null;
}
