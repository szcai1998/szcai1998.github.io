const topicLinks = [...document.querySelectorAll('.topics a')];
const topics = [...document.querySelectorAll('.essay-feed .topic')];
const topicsByHash = new Map(topics.map((topic) => [
  '#' + topic.getAttribute('aria-labelledby'),
  topic,
]));

for (const link of topicLinks) {
  const section = topicsByHash.get(link.hash) ?? document.querySelector('.essay-feed');
  const count = section.querySelectorAll('article').length;
  const label = link.querySelector('.topic-count');
  label.textContent = count;
}

function showSelectedTopic() {
  const selected = topicsByHash.get(location.hash);
  for (const topic of topics) {
    topic.hidden = Boolean(selected && topic !== selected);
  }
  for (const link of topicLinks) {
    if (link.hash === (selected ? location.hash : '#essays')) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

showSelectedTopic();
window.addEventListener('hashchange', showSelectedTopic);
