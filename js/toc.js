document.addEventListener('DOMContentLoaded', function () {
    var content = document.querySelector('.content__inner');
    if (!content) return;

    var headings = content.querySelectorAll('h2');
    if (headings.length < 2) return;

    var toc = document.createElement('nav');
    toc.className = 'page-toc';

    var title = document.createElement('div');
    title.className = 'page-toc__title';
    title.textContent = 'On this page';
    toc.appendChild(title);

    var ul = document.createElement('ul');
    headings.forEach(function (h) {
        if (!h.id) return;
        var li = document.createElement('li');
        var a  = document.createElement('a');
        a.href        = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        ul.appendChild(li);
    });
    toc.appendChild(ul);

    /* Insert after the first h1 */
    var h1 = content.querySelector('h1');
    if (h1 && h1.nextSibling) {
        h1.parentNode.insertBefore(toc, h1.nextSibling);
    }
});
