# Blog Json

Functioning preview [here](https://5aharsh.github.io/blog-json/).

A blog structure built on top of JavaScript and JSON

In case you're searching for a light weight structure where your only concern is to deploy your content to the viewers and eliminate all tedious hassle then this might be the way to go.

## What's in here

    index.html            the page (opened from the repo root on GitHub Pages)
    main.html             old address, redirects to index.html
    concept/post.js       the posts array - this is the only file you edit
    concept/main.js       renders posts, routes the hash links, search
    concept/concept.css   the whole look
    concept/pixels/       ghost sprite + hero picture + favicon

## Adding a post

Append an object to the `posts` array in `concept/post.js`:

    {
        "title": "write the title here",
        "date": "23 May, 2017",
        "tag": "one word to describe the post",
        "content": "<p>write your post with all HTML formatting here</p>"
    }

`content` is inserted as HTML, so `<p>`, `<code>`, `<ul>` and friends work. Posts are
sorted newest first by `date`, so the entry can go anywhere in the array. Nothing to
build, just reload.

## Notes

Search matches the title, tag, body text and link targets, case-insensitively, and
starts as you type. Section links are plain hashes (`#post`, `#stuff`, `#search`,
`#more`), so they can be bookmarked and the back button works.

Everyone is welcome to improve, create new themes or find bugs.
