export const supportSections = [
  { id: "help", label: "Panduan" },
  { id: "report", label: "Laporkan kendala" },
  { id: "tickets", label: "Tiket saya" },
] as const;

export const features = ["Account", "Messages", "Notifications", "ODCS", "Creative Space", "Retail Store", "Form", "Lainnya"];

export const guideItems = [
    { title: "Pengaturan akun", description: "Kelola profil, keamanan, dan preferensi akun Anda.", href: "/account/settings" },
    { title: "Messages", description: "Buka percakapan dan temukan pesan Anda.", href: "/messages" },
    { title: "Notifikasi", description: "Lihat pembaruan dan pemberitahuan di portal.", href: "/notifications" },
  ];
