---
pubDatetime: 2026-12-07T15:00:03.000+09:00
modDatetime: 
title: ハングマンを遊べるサイトを自作したーい！
featured: false
draft: true
tags:
  - ゲーム制作
  - ブログ
description: なんか書く
---
英語の講義の最後、時間が余ったのでちょっとしたゲームをしようと先生がはじめたのがハングマンというゲームでした。  
そんなゲームがあるんだなぁと思いながらみているとどっかで見覚えのある絵が完成していく。
あっomoriの文字集めるやつだこれ
ただ適当にキーキャップを集めれば良いのかーって遊んでましたが外したらダメなやつだったんだあれ。
そのときかぼすに電流走る。これくらいなら自分でもwebで作れそうじゃね
というわけでハングマンが遊べるサイトを自作しようの回です。
###  どこにページ作れば良いんだよ
astroは記事のレイアウトや部品は.astroで、ブログの記事などは.mdで書いていくものだと思います  
@/pages/hangman
今回はロジックをメインにするハングマンをつくるので.astroのファイルを作るのですが、実はastro-paperをよくわからないままつかっているのでどのコンポーネントやレイアウトをインポートすればいいのかわからない。
すでにつくられているaboutとかのページを参考にしつつフロントマターを読み解くところからはじめます。  

どうやらLayoutとHeaderとMainそしてfooterがあれば良い様子。
取り敢えず原型を作ります。
``` astro
---
import Layout from "@/layouts/Layout.astro";
import Header from "@/components/Header.astro";
import Main from "@/components/Main.astro";
import Footer from "@/components/Footer.astro";
---

<Layout title="hangman" description="hangmanが遊べるページ">
  <Header/>
  <Main pageTitle="ハングマン">
    <!-- ここにhtmlを書く -->
  </Main>
  <Footer/>
</Layout>

<style>
  /*ここにcssを書く*/
</style>

<script>
  //ここにjavascriptを書く
</script>
```
これでハングマンを作る土台はできてそうですね

### ハングマンのプログラミングをする
