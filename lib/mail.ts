// Opens a mailto: link without ever leaving SamOS. It opens in a small centred
// popup: a web mail (Gmail, Outlook web) shows its compose form there like a
// modal, with the site behind it; a desktop mail app takes the link and leaves
// the popup empty, so it closes itself.
export const openMail = (url: string) => {
  const width = 760;
  const height = 640;
  const left = Math.round(window.screenX + (window.outerWidth - width) / 2);
  const top = Math.round(window.screenY + (window.outerHeight - height) / 2);
  const popup = window.open(url, "samos-mail", `popup=yes,width=${width},height=${height},left=${left},top=${top}`);
  if (!popup) {
    // Popups blocked: a new tab still keeps the site open.
    window.open(url, "_blank", "noopener");
    return;
  }
  window.setTimeout(() => {
    try {
      if (popup.location.href === "about:blank") popup.close();
    } catch {
      // A web mail loaded (another origin): keep it open.
    }
  }, 1500);
};
