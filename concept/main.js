/***********************************************************************
*
* Saharsh Anand
* Source - github.com/guywhogeek
* Created - 17 May, 2017; 00:07 AM
*
* Renders the posts array (concept/post.js), routes the hash links and
* powers the search. Plain JavaScript, no dependencies.
*
************************************************************************/

'use strict';

(function () {

	var MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun',
		'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

	var VIEWS = ['front', 'posts', 'stuffs', 'searches', 'mores'];

	// Hash -> section id. Unknown hashes fall back to the front page.
	var ROUTES = {
		'': 'front',
		'#': 'front',
		'#home': 'front',
		'#post': 'posts',
		'#posts': 'posts',
		'#stuff': 'stuffs',
		'#stuffs': 'stuffs',
		'#search': 'searches',
		'#searches': 'searches',
		'#more': 'mores',
		'#more!': 'mores',
		'#mores': 'mores'
	};

	function byId(id) {
		return document.getElementById(id);
	}

	/* Text that comes from the author as plain text (title, date, tag). */
	function escapeHTML(value) {
		return String(value === null || value === undefined ? '' : value)
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	}

	/* Post content is author-written HTML, so strip the markup before
	   matching so that searching "a" does not hit every "<a ...>" tag.
	   Link targets are kept, otherwise a post's URLs become unsearchable. */
	function plainText(html) {
		return String(html === null || html === undefined ? '' : html)
			.replace(/<a\b[^>]*?\bhref\s*=\s*["']([^"']*)["'][^>]*>/gi, ' $1 ')
			.replace(/<[^>]*>/g, ' ')
			.replace(/&nbsp;/gi, ' ')
			.replace(/&quot;/gi, '"')
			.replace(/&#39;|&apos;/gi, "'")
			.replace(/&lt;/gi, '<')
			.replace(/&gt;/gi, '>')
			.replace(/&amp;/gi, '&');
	}

	/* "23 May, 2017" -> timestamp. Unparseable dates sort last. */
	function parseDate(value) {
		var match = /^\s*(\d{1,2})\s+([A-Za-z]+)\s*,?\s*(\d{4})\s*$/.exec(
			String(value === null || value === undefined ? '' : value)
		);

		if (match) {
			var month = MONTHS.indexOf(match[2].slice(0, 3).toLowerCase());
			if (month !== -1) {
				return new Date(Number(match[3]), month, Number(match[1])).getTime();
			}
		}

		var fallback = Date.parse(value);
		return isNaN(fallback) ? NaN : fallback;
	}

	/* Newest first. Posts with an unreadable date keep their file order. */
	function getPosts() {
		var list = (typeof posts !== 'undefined' && Array.isArray(posts)) ? posts : [];

		return list.map(function (post, index) {
			return {
				post: post || {},
				index: index,
				time: parseDate((post || {}).date)
			};
		}).sort(function (a, b) {
			var timeA = isNaN(a.time) ? -Infinity : a.time;
			var timeB = isNaN(b.time) ? -Infinity : b.time;
			return timeA === timeB ? a.index - b.index : timeB - timeA;
		});
	}

	function card(post) {
		return '<article class="post-item">' +
			'<h2 class="title">' + (escapeHTML(post.title) || 'untitled') + '</h2>' +
			'<span class="info">' + (escapeHTML(post.date) || 'undated') +
			' | Tag: ' + (escapeHTML(post.tag) || 'untagged') + '</span>' +
			'<div class="post">' +
			(post.content === null || post.content === undefined ? '' : post.content) +
			'</div>' +
			'</article>' +
			'<hr class="divider">';
	}

	function cards(entries) {
		return entries.map(function (entry) {
			return card(entry.post);
		}).join('');
	}

	function show(id) {
		VIEWS.forEach(function (viewId) {
			var view = byId(viewId);
			if (view) {
				view.hidden = viewId !== id;
			}
		});
	}

	function renderPosts() {
		var container = byId('posts');
		if (!container) {
			return;
		}

		var entries = getPosts();
		container.innerHTML = entries.length
			? cards(entries)
			: '<p class="alert">no posts yet. add one to <code>concept/post.js</code>.</p>';
	}

	function runSearch() {
		var input = byId('tag');
		var pane = byId('search-pane');
		if (!input || !pane) {
			return;
		}

		var entries = getPosts();
		var query = String(input.value || '').trim();

		if (!query) {
			pane.innerHTML = '<p class="alert">' + entries.length + ' post' +
				(entries.length === 1 ? '' : 's') + ' to search. type a word below.</p>';
			return;
		}

		var needle = query.toLowerCase();
		var matches = entries.filter(function (entry) {
			var post = entry.post;
			return plainText(post.tag).toLowerCase().indexOf(needle) !== -1 ||
				plainText(post.title).toLowerCase().indexOf(needle) !== -1 ||
				plainText(post.content).toLowerCase().indexOf(needle) !== -1;
		});

		pane.innerHTML = matches.length
			? cards(matches)
			: '<h3 class="alert">nothing found 😕</h3>';
	}

	function route() {
		var hash = String(location.hash || '').toLowerCase();
		var id = ROUTES[hash] || 'front';
		show(id);
		if (id === 'searches') {
			runSearch();
		}
	}

	function init() {
		renderPosts();
		route();

		var ghost = byId('walkingbug');
		if (ghost) {
			ghost.addEventListener('click', function () {
				ghost.hidden = true;
			});
		}

		var form = byId('search-form');
		var input = byId('tag');
		var timer = null;

		if (input) {
			input.addEventListener('input', function () {
				clearTimeout(timer);
				timer = setTimeout(runSearch, 150);
			});
		}

		if (form) {
			form.addEventListener('submit', function (event) {
				event.preventDefault();
				clearTimeout(timer);
				runSearch();
			});
		}

		window.addEventListener('hashchange', route);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}

})();
