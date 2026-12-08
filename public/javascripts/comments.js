const form = document.querySelector('#comment-form');
const nameInput = document.querySelector('#comment-name');
const messageInput = document.querySelector('#comment-message');
const postButton = form.querySelector('button[type="submit"]');
const formStatus = document.querySelector('#form-status');
const commentsStatus = document.querySelector('#comments-status');
const commentList = document.querySelector('#comment-list');
const loadMoreButton = document.querySelector('#load-more');

let currentPage = 0;
let busy = false;

function setBusy(value) {
  busy = value;
  postButton.disabled = value;
  loadMoreButton.disabled = value;
}

function showLoadButton(label) {
  loadMoreButton.textContent = label;
  loadMoreButton.hidden = !label;
  loadMoreButton.style.display = label ? '' : 'none';
}

async function requestComments(url, options) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => null);

  if (!response.ok || !data) {
    throw new Error(data?.message || 'The comments service is unavailable.');
  }

  return data;
}

function displayComment(comment) {
  const item = document.createElement('li');
  const author = document.createElement('strong');
  const date = document.createElement('time');
  const message = document.createElement('p');
  const postedAt = new Date(comment.created_at);

  author.textContent = comment.name;
  date.dateTime = postedAt.toISOString();
  date.textContent = postedAt.toLocaleDateString();
  message.textContent = comment.message;

  item.append(author, ' · ', date, message);
  commentList.append(item);
}

async function loadComments(page) {
  commentsStatus.textContent = 'Loading comments…';

  try {
    const data = await requestComments(`/api/comments?page=${page}`);

    if (page === 1) {
      commentList.replaceChildren();
    }

    data.comments.forEach(displayComment);
    currentPage = page;
    commentsStatus.textContent = commentList.children.length
      ? ''
      : 'No comments yet. Be the first to leave one.';

    showLoadButton(data.hasMore ? 'Load more' : '');
  } catch {
    commentsStatus.textContent = 'Couldn’t load comments. Please try again.';
    showLoadButton('Try again');
  }
}

loadMoreButton.addEventListener('click', async function () {
  if (busy) return;

  setBusy(true);
  try {
    await loadComments(currentPage + 1);
  } finally {
    setBusy(false);
  }
});

form.addEventListener('submit', async function (event) {
  event.preventDefault();
  if (busy) return;

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !message) {
    formStatus.textContent = 'Enter your name and a comment.';
    (name ? messageInput : nameInput).focus();
    return;
  }

  setBusy(true);
  formStatus.textContent = 'Posting your comment…';

  try {
    await requestComments('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message })
    });

    form.reset();
    formStatus.textContent = 'Your comment was posted.';
    currentPage = 0;
    commentList.replaceChildren();
    await loadComments(1);
  } catch (error) {
    formStatus.textContent = error instanceof TypeError
      ? 'Couldn’t connect to the comments service. Please try again.'
      : error.message;
  } finally {
    setBusy(false);
  }
});

setBusy(true);
loadComments(1).finally(() => setBusy(false));