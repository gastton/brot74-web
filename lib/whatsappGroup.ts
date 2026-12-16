/**
 * Links de invitación a los grupos de WhatsApp, uno por zona (solo servidor).
 * v75: WHATSAPP_GROUP_INVITE_URL es el de Zona norte (el de siempre) y
 * WHATSAPP_GROUP_INVITE_URL_SUR el de Zona sur. null si falta o no es un link
 * de invitación: /grupo muestra la zona como "Muy pronto" o, sin ninguno, el
 * texto de respaldo en lugar de los botones.
 */
export type GroupZone = "norte" | "sur";

function inviteUrl(value: string | undefined): string | null {
  const url = value?.trim();
  return url && /^https:\/\/chat\.whatsapp\.com\/\S+$/.test(url) ? url : null;
}

export function getGroupInviteUrls(): Record<GroupZone, string | null> {
  return {
    norte: inviteUrl(process.env.WHATSAPP_GROUP_INVITE_URL),
    sur: inviteUrl(process.env.WHATSAPP_GROUP_INVITE_URL_SUR),
  };
}
