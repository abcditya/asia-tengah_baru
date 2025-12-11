// Deklarasi modul untuk file gambar agar TypeScript menerima import seperti `import x from './img.jpg'`
declare module '*.avif' {
  const src: string;
  export default src;
}

declare module '*.bmp' {
  const src: string;
  export default src;
}

declare module '*.gif' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.webp' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  // Untuk SVG, beberapa proyek mengekspor React component; jika Anda ingin
  // menggunakan SVG sebagai string url, gunakan deklarasi berikut.
  const src: string;
  export default src;
}

export {};
