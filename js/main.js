$(function () {
  // -------------------------------------
  // ヘッダー:FV を過ぎたら小さい形に切り替え
  // -------------------------------------
  const $header = $("#header");
  const $fv = $(".fv");

  // FV があるページ(トップ)だけ切り替え
  if ($fv.length) {
    const toggleHeader = function () {
      const fvBottom = $fv.offset().top + $fv.outerHeight();
      if ($(window).scrollTop() > fvBottom - $header.outerHeight()) {
        $header.addClass("is-scrolled");
      } else {
        $header.removeClass("is-scrolled");
      }
    };
    $(window).on("scroll resize", toggleHeader);
    toggleHeader();
  }

  // -------------------------------------
  // ハンバーガーメニュー
  // -------------------------------------
  const $toggle = $(".header__toggle");

  $toggle.on("click", function () {
    const isOpen = $header.toggleClass("is-open").hasClass("is-open");
    $toggle.attr("aria-expanded", isOpen);
    $toggle.find(".header__toggle-label").text(isOpen ? "close" : "menu");
    $("body").toggleClass("is-fixed", isOpen); // 開いている間は背面スクロール禁止
  });

  // メニュー内のリンクを押したら閉じる(ページ内リンク対策)
  $(".header__menu a").on("click", function () {
    $header.removeClass("is-open");
    $toggle.attr("aria-expanded", false);
    $toggle.find(".header__toggle-label").text("menu");
    $("body").removeClass("is-fixed");
  });

  // -------------------------------------
  // FV メイン写真スライドショー(フェード)
  // -------------------------------------
  $(".fv__slider").slick({
    fade: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 1200,
    arrows: false,
    dots: false,
    pauseOnHover: false,
    pauseOnFocus: false,
    infinite: true,
  });

  // -------------------------------------
  // top_our-team スライダー(止まらず流れ続ける)
  // -------------------------------------
  $(".team__slider").slick({
    slidesToShow: 4, // 画面に見せる枚数(後述の注意参照)
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0, // 待ち時間なし
    speed: 9000, // 1枚進む時間(ms)。大きいほどゆっくり
    cssEase: "linear", // 一定速度
    infinite: true,
    arrows: false,
    dots: false,
    pauseOnHover: false,
    pauseOnFocus: false,
    swipe: false, // 手動操作なし(必要なら true)
    variableWidth: true, // スライド幅を CSS(310px)で決める
  });

  // -----------------------------------------------
  // fadein
  // -----------------------------------------------
  function fadeInOnScroll() {
    $(".fadein").each(function () {
      const elemTop = $(this).offset().top;
      const scroll = $(window).scrollTop();
      const windowHeight = $(window).height();

      if (scroll > elemTop - windowHeight + 100) {
        $(this).addClass("active-fadein");
      }
    });
  }

  // 最初の実行
  fadeInOnScroll();

  // スクロールごとに実行
  $(window).on("scroll", function () {
    fadeInOnScroll();
  });

  // -------------------------------------
  // トップ:ブログ(tb 以下でスライダー / tb 2枚・sp 1枚)
  // -------------------------------------
  const $blogList = $(".blog__list");
  const blogMq = window.matchMedia("(max-width: 900px)");

  function toggleBlogSlider() {
    if (blogMq.matches) {
      if (!$blogList.hasClass("slick-initialized")) {
        $blogList.slick({
          arrows: true,
          dots: true,
          infinite: true,
          slidesToShow: 2, // tb:2枚
          slidesToScroll: 1,
          responsive: [
            {
              breakpoint: 431, // 430px 以下(sp)
              settings: { slidesToShow: 1 },
            },
          ],
        });
      }
    } else if ($blogList.hasClass("slick-initialized")) {
      $blogList.slick("unslick");
    }
  }

  blogMq.addEventListener("change", toggleBlogSlider);
  toggleBlogSlider();

  // -------------------------------------
  // value:SP のみ、スクロールで円を切り替え
  // -------------------------------------
  const valueScroll = document.querySelector(".value__scroll");
  const valueItems = document.querySelectorAll(".value__item");
  const valueMq = window.matchMedia("(max-width: 430px)");

  function updateValue() {
    if (!valueMq.matches) {
      valueItems.forEach((el) => el.classList.remove("active"));
      return;
    }

    const rect = valueScroll.getBoundingClientRect();
    const total = rect.height - window.innerHeight; // 固定されている間のスクロール量
    const progress = Math.min(Math.max(-rect.top / total, 0), 0.999);
    const index = Math.floor(progress * valueItems.length);

    valueItems.forEach((el, i) => el.classList.toggle("active", i === index));
  }

  if (valueScroll && valueItems.length) {
    window.addEventListener("scroll", updateValue);
    window.addEventListener("resize", updateValue);
    updateValue();
  }

  // FAQ アコーディオン(全ブラウザで滑らかに開閉)
  $(".faq-item__question").on("click", function (e) {
    e.preventDefault(); // details の標準の開閉を止める

    const $item = $(this).closest(".faq-item");
    const $answer = $item.find(".faq-item__answer");

    if ($item.hasClass("is-open")) {
      $item.removeClass("is-open");
      $answer.stop(true, true).slideUp(300, function () {
        $item.removeAttr("open");
      });
    } else {
      $item.attr("open", "").addClass("is-open");
      $answer.hide().stop(true, true).slideDown(300);
    }
  });

  // -------------------------------------
  // ページトップへ戻るボタン
  // -------------------------------------
  $(".page-top").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, 600);
  });
});
