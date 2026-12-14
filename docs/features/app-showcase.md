# AppShowcase Implementation Notes

Catatan teknis khusus showcase cards dan carousel. Baca hanya jika tugas berkaitan dengan fitur ini.

Home application and full-image showcase artwork currently uses the shared image template while new artwork is prepared.

- Showcase cards menggunakan container query height units. Render dalam frame 5:7 dengan ukuran yang ditentukan dan `container-type: size`.
- Carousel mengelola selection secara internal. Gunakan `defaultSelectedId` untuk initial selection, `onActiveChange` untuk observasi, dan `renderCard` untuk presentasi card. Gunakan React `key` baru untuk reset collection.
- CarouselNavigation menggunakan React Aria Button dengan native Spectrum ChevronLeft/ChevronRight. Pertahankan hit area bulat 44px dan overlay yang tidak menghalangi drag di luar tombol; native ActionButton tidak menyediakan bentuk dan surface yang sama melalui public API.
- AppShowcase preview menggunakan React Aria ModalOverlay, Modal, dan Dialog dengan Spectrum semantic styling serta native Button. Native Spectrum Modal S memiliki lebar nominal 400px, tetapi radius, surface, batas viewport, dan motion bawaan berbeda; native Dialog juga memiliki struktur spacing tersendiri. Pertahankan custom shell untuk menjaga visual dan dismissal behavior tanpa internal overrides.
- FullImageCard menghormati `prefers-reduced-motion` secara mandiri, termasuk di luar carousel. Tampilkan static artwork jika reduced motion aktif, card tidak aktif, atau video tidak tersedia. Gunakan shared `useReducedMotion` untuk perubahan preferensi browser dan fallback statis saat server rendering.
- Home loads and mounts AppShowcase only at the existing lg breakpoint (1024px). The showcase chunk is dynamically imported after the client viewport is known; mobile/tablet do not mount its carousel or request its artwork through Home. Other showcase playgrounds retain their independent rendering.
- Local PNG poster artwork under `/images/sub-apps/` uses Next Image responsive delivery within the existing fixed-ratio media frame. Original PNGs and non-poster native Spectrum images are retained. Verify network transfer and image quality in the deployed build.
- Lihat [AppShowcase](../../src/components/Home/AppShowcase/) dan [ShowcaseCardPlayground](../../src/components/ShowcaseCardPlayground/) untuk implementasi aktual.
