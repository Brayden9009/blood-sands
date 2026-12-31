// The same game works as a hosted app and a portable, single-file edition.
export const asset = (name) => window.bloodSandsAssets?.[name] || name;
