(function () {
  document.documentElement.classList.add("is-reveal-ready");

  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav-link]"));
  var currentUrl = new URL(window.location.href);

  function samePath(url) {
    var linkPath = url.pathname.replace(/\/index\.html$/, "/");
    var currentPath = currentUrl.pathname.replace(/\/index\.html$/, "/");
    return linkPath === currentPath;
  }

  navLinks.forEach(function (link) {
    var linkUrl = new URL(link.href);
    if (!linkUrl.hash && samePath(linkUrl)) {
      link.setAttribute("aria-current", "page");
    }
  });

  var sectionLinks = navLinks.filter(function (link) {
    var url = new URL(link.href);
    return url.hash && samePath(url) && document.querySelector(url.hash);
  });

  if ("IntersectionObserver" in window && sectionLinks.length > 0) {
    var linkById = sectionLinks.reduce(function (map, link) {
      map.set(new URL(link.href).hash.slice(1), link);
      return map;
    }, new Map());

    var setActive = function (id) {
      sectionLinks.forEach(function (link) {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });

      var active = linkById.get(id);
      if (active) {
        active.classList.add("is-active");
        active.setAttribute("aria-current", "true");
      }
    };

    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sectionLinks.forEach(function (link) {
      spy.observe(document.querySelector(new URL(link.href).hash));
    });
  }

  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
    return;
  }

  var revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.12
    }
  );

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });
})();
