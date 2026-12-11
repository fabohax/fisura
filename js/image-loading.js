document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('img').forEach(function (image) {
    function finishLoading() {
      image.classList.remove('is-loading', 'loading');
      image.removeEventListener('load', finishLoading);
      image.removeEventListener('error', finishLoading);
    }

    if (image.complete) {
      finishLoading();
      return;
    }

    image.classList.add('is-loading');
    image.addEventListener('load', finishLoading);
    image.addEventListener('error', finishLoading);
  });
});
