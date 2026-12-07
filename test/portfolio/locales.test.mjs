import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const publicDir = new URL('../../public/', import.meta.url);
const scripts = ['data.js', 'i18n.js'].map(file => readFileSync(new URL(file, publicDir), 'utf8'));

function portfolio(language) {
  const document = {documentElement: {}, querySelectorAll: () => []};
  const window = {};
  const context = {window, document, navigator: {language}};
  scripts.forEach(script => runInNewContext(script, context));
  return {data: window.JP, lang: document.documentElement.lang};
}

const en = portfolio('en-GB');
const zh = portfolio('zh-CN');
const localized = (english, chinese) => {
  assert.ok(english, 'missing English copy');
  assert.doesNotMatch(english, /\p{Script=Han}/u);
  assert.match(chinese, /\p{Script=Han}/u);
};

test('job focus and job market are localized and separate from current location', () => {
  assert.equal(en.lang, 'en');
  assert.equal(zh.lang, 'zh-CN');
  assert.equal(portfolio('zh-Hant').lang, 'zh-CN');
  assert.equal(portfolio('fr-FR').lang, 'en');
  for (const [view, role, market, location] of [
    [en, 'Game Designer', 'Mainland China', 'Paris, France'],
    [zh, '游戏策划', '中国大陆', '法国巴黎'],
  ]) {
    assert.equal(view.data.profile.role, role);
    assert.equal(view.data.profile.status.targetMarket, market);
    assert.equal(view.data.profile.status.location, location);
  }
});

for (const id of ['path-drop', 'avalon', 'goblin-king-heist']) {
  test(`${id} has bilingual case copy and captions for the same real assets`, () => {
    const [a, b] = [en, zh].map(({data}) => data.projects.find(p => p.id === id));
    for (const key of ['kind', 'year', 'oneliner', 'problem', 'solution', 'lessons']) localized(a[key], b[key]);
    assert.equal(a.architecture.length, b.architecture.length);
    a.architecture.forEach((step, i) => {
      localized(step.label, b.architecture[i].label);
      localized(step.desc, b.architecture[i].desc);
    });
    assert.equal(a.challenges.length, b.challenges.length);
    a.challenges.forEach((item, i) => localized(item, b.challenges[i]));
    assert.equal(a.images.length, b.images.length);
    a.images.forEach((image, i) => {
      localized(image.label, b.images[i].label);
      assert.equal(image.src, b.images[i].src);
      assert.ok(statSync(new URL('.' + image.src, publicDir)).size > 0);
    });
    if (id === 'avalon') {
      localized(a.playLabel, b.playLabel);
      assert.equal(a.playUrl, '/avalon/');
      assert.equal(b.playUrl, a.playUrl);
    }
  });
}

test('both hackathon entries keep the documented role, team and case link', () => {
  const [a, b] = [en, zh].map(({data}) => data.experience.find(e => e.id === 'gaming-hackathon'));
  for (const key of ['title', 'kind', 'period', 'location', 'summary']) localized(a[key], b[key]);
  assert.equal(a.points.length, b.points.length);
  a.points.forEach((point, i) => localized(point, b.points[i]));
  assert.match(a.title, /Front-End Developer/);
  assert.match(b.title, /前端开发/);
  for (const entry of [a, b]) {
    assert.match(entry.title, /Red Box/);
    assert.equal(entry.projectId, 'goblin-king-heist');
  }
  assert.equal(a.eventUrl, b.eventUrl);
});
