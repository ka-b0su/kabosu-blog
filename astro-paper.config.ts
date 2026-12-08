import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://astro-paper.pages.dev/",
    title: "kabosu-blog",
    description: "主に創作、ゲームについて語るブログ",
    author: "kabosu",
    profile: "",
    ogImage: "default-og.jpg",
    lang: "ja",
    timezone: "Asia/Tokyo",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
      //url: "https://github.com/satnaing/astro-paper/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "csrwiki", url: "https://ehime-u-csr.sakura.ne.jp/wiki/doku.php?id=member:%E3%81%8B%E3%81%BC%E3%81%99"},
    { name: "github",   url: "https://github.com/satnaing/astro-paper" },
    { name: "x",        url: "https://x.com/ka_b0su" },
    { name: "marshmallow", url: "https://marshmallow-qa.com/bckboj5m61merh1"},
    //{ name: "linkedin", url: "https://www.linkedin.com/in/username/" },
    //{ name: "mail",     url: "mailto:yourmail@gmail.com" },
  ],
  shareLinks: [
    //{ name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    //{ name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});