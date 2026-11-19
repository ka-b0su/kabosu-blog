import type { UIStrings } from "../types";

export default {
  nav: {
    home: "ホーム",
    posts: "記事",
    tags: "タグ",
    about: "サイトについて",
    archives: "アーカイブ",
    search: "検索",
  },
  post: {
    publishedAt: "公開日",
    updatedAt: "更新日",
    sharePostIntro: "投稿をシェア:",
    sharePostOn: "この投稿を{{platform}}でシェアする",
    sharePostViaEmail: "この投稿をメールでシェアする",
    tagLabel: "タグ",
    backToTop: "トップに戻る",
    tableOfContents: "目次",
    goBack: "戻る",
    editPage: "ページを編集",
    previousPost: "前の記事",
    nextPost: "次の記事",
  },
  pagination: {
    prev: "前へ",
    next: "次へ",
    page: "ページ",
  },
  home: {
    socialLinks: "SNSリンク",
    featured: "ピックアップ",
    recentPosts: "最近の記事",
    allPosts: "すべての記事",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "タグ",
    tagDesc: "タグの付いたすべての記事",

    tagsTitle: "タグ一覧",
    tagsDesc: "投稿に使用されているすべてのタグ",

    postsTitle: "記事一覧",
    postsDesc: "これまでのすべての記事",

    archivesTitle: "アーカイブ",
    archivesDesc: "アーカイブされたすべての記事",

    searchTitle: "検索",
    searchDesc: "記事を検索...",
  },
  a11y: {
    skipToContent: "本文へスキップ",
    skipTableOfContents: "目次をスキップ",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    toggleTheme: "テーマを切り替え",
    searchPlaceholder: "記事を検索...",
    noResults: "検索結果が見つかりませんでした",
    goToPreviousPage: "前のページへ",
    goToNextPage: "次のページへ",
  },
  notFound: {
    title: "404 Not Found",
    message: "ページが見つかりませんでした",
    goHome: "ホームに戻る",
  },
} satisfies UIStrings;