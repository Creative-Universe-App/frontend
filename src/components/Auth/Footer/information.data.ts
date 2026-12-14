export const information = [
  { title: "Bantuan & umpan balik", description: "Gunakan Laporkan Kendala Login untuk melaporkan masalah akses portal." },
  { title: "Ketentuan penggunaan", description: "Ketentuan penggunaan resmi belum tersedia pada prototipe ini." },
  { title: "Privasi & cookie", description: "Prototipe ini tidak mengirim atau menyimpan kredensial login. Informasi kebijakan resmi akan tersedia pada portal." },
  { title: "Pelajari selengkapnya", description: "Pada perangkat bersama, gunakan jendela penjelajahan privat dan tutup setelah selesai." },
];

export type InformationItem = (typeof information)[number];

export const englishInformation: InformationItem[] = [
  { title: "Help & feedback", description: "Use Report a sign-in issue to report problems accessing the portal." },
  { title: "Terms of use", description: "Official terms of use are not yet available in this prototype." },
  { title: "Privacy & cookies", description: "This prototype does not send or store sign-in credentials. Official policy information will be available on the portal." },
  { title: "Learn more", description: "On a shared device, use a private browsing window and close it when finished." },
];
