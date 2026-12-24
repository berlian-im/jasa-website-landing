import { siteConfig } from "@/config/site";

/** Link WhatsApp umum dengan pesan sapaan */
export function waLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsapp}`;
  const text =
    message ??
    `Halo ${siteConfig.brand.name}, saya ingin konsultasi pembuatan website untuk bisnis saya.`;
  return `${base}?text=${encodeURIComponent(text)}`;
}

/** Link WhatsApp kontekstual per paket harga */
export function waPackageLink(packageName: string, price: string): string {
  return waLink(
    `Halo ${siteConfig.brand.name}, saya tertarik dengan paket "${packageName}" (${price}). Boleh info lebih lanjut dan jadwal pengerjaannya?`
  );
}

/** Link WhatsApp untuk audit website gratis */
export function waAuditLink(): string {
  return waLink(
    `Halo ${siteConfig.brand.name}, saya ingin audit gratis untuk website saya. Apakah bisa dibantu?`
  );
}
