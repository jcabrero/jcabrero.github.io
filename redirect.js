(function () {
  var target = "https://jose.cabreroholgueras.com";
  var routes = {
    "/about_me": "/cv",
    "/about": "/cv",
    "/contact_me": "/cv",
    "/cv.pdf": "/print",
    "/papers": "/cv/publications",
    "/posts": "/blog",
  };
  var path = location.pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  var dest = "/";
  for (var prefix in routes) {
    if (path === prefix || path.indexOf(prefix + "/") === 0) {
      dest = routes[prefix];
      break;
    }
  }
  location.replace(target + dest);
})();
