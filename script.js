// ========================================
// 나의 첫 JavaScript - 버튼을 누르면 인사 메시지가 나와요
// ========================================

// 페이지가 다 로드된 다음에 실행
document.addEventListener("DOMContentLoaded", function () {
  // 홈(index)에서만 존재하는 요소들이 있을 수 있어서, 안전하게 체크해요.
  var helloBtn = document.getElementById("helloBtn");
  var messageEl = document.getElementById("message");
  var themeToggle = document.getElementById("themeToggle");

  // ----------------------------
  // 1) 인사하기 버튼
  // ----------------------------
  if (helloBtn && messageEl) {
    helloBtn.addEventListener("click", function () {
      var messages = [
        "안녕하세요! 방문해 주셔서 감사해요.",
        "반가워요 :) 좋은 하루 보내세요!",
        "들러주셔서 고마워요. 편하게 둘러봐 주세요!",
      ];
      var idx = Math.floor(Math.random() * messages.length);
      messageEl.textContent = messages[idx];
    });
  }

  // ----------------------------
  // 2) 테마(라이트/다크) 토글
  // ----------------------------
  function getSavedTheme() {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  }

  function setSavedTheme(theme) {
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      // 저장 불가 환경이면 무시
    }
  }

  function applyTheme(theme) {
    // theme: "light" | "dark"
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  }

  var saved = getSavedTheme();
  var initialTheme = saved || "dark";
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "dark";
      var next = current === "light" ? "dark" : "light";
      applyTheme(next);
      setSavedTheme(next);
    });
  }

  // ----------------------------
  // 3) 부드러운 스크롤 (해시 링크)
  // ----------------------------
  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!target) return;

    // a 태그 내부 클릭도 처리
    var link = target.closest ? target.closest('a[href^="#"]') : null;
    if (!link) return;

    var href = link.getAttribute("href");
    if (!href || href === "#") return;

    var el = document.querySelector(href);
    if (!el) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", href);
  });

  // ----------------------------
  // 4) 연락처 복사 버튼
  // ----------------------------
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-copy]") : null;
    if (!btn) return;

    var text = btn.getAttribute("data-copy") || "";
    if (!text) return;

    function showCopied() {
      btn.setAttribute("data-copied", "true");
      var original = btn.querySelector(".contact-action");
      var previousText = original ? original.textContent : null;
      if (original) original.textContent = "복사됨";
      setTimeout(function () {
        btn.removeAttribute("data-copied");
        if (original && previousText != null) original.textContent = previousText;
      }, 1200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(showCopied)
        .catch(function () {
          // 클립보드 권한 이슈 시 fallback
          try {
            var temp = document.createElement("textarea");
            temp.value = text;
            temp.style.position = "fixed";
            temp.style.left = "-9999px";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
            showCopied();
          } catch (err) {
            // 최후에는 아무것도 안 함
          }
        });
    } else {
      // fallback
      try {
        var temp2 = document.createElement("textarea");
        temp2.value = text;
        temp2.style.position = "fixed";
        temp2.style.left = "-9999px";
        document.body.appendChild(temp2);
        temp2.select();
        document.execCommand("copy");
        document.body.removeChild(temp2);
        showCopied();
      } catch (err2) {
        // 무시
      }
    }
  });
});
