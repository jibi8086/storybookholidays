const slugify = (value = "") =>
  value
    .toLowerCase()
    .trim()
    // Strip pasted domain prefixes that create spammy slugs
    .replace(/^(https?:\/\/)?(www\.)?storybookholidays\.com\/?/g, "")
    .replace(/^www-storybookholidays-com-/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");

module.exports = slugify;
