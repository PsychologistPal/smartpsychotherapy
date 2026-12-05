(function () {
  var root = document.getElementById('quiz');
  if (!root) return;
  var base = root.getAttribute('data-base') || '../';

  var Q = [
    { q: 'When a disagreement starts, what usually happens?', a: [
      ['One of us pushes to talk it out, the other goes quiet or leaves the room', 'C'],
      ['We both get louder and point out what the other did wrong', 'B'],
      ['We both drop it and move on without really resolving anything', 'F'],
      ['We can usually talk it through, even when it is uncomfortable', 'S']] },
    { q: 'After a fight, home feels…', a: [
      ['Uneven: one of us keeps trying to fix it, the other needs space', 'C'],
      ['Tense: we are both still keeping score', 'B'],
      ['Polite but distant, a bit like roommates', 'F'],
      ['Back to normal fairly soon, once we have repaired', 'S']] },
    { q: 'Which pair of sentences sounds most like you two?', a: [
      ['"Why won\'t you talk to me?" / "Why are you always upset?"', 'C'],
      ['"This is your fault." / "No, it\'s yours."', 'B'],
      ['"What\'s the point of bringing it up?" / "Fine."', 'F'],
      ['"I\'m hurt, can we talk?" / "Yes, tell me."', 'S']] },
    { q: 'When one of you needs comfort from the other…', a: [
      ['They ask, then ask louder when it does not come', 'C'],
      ['They get angry that it did not come without asking', 'B'],
      ['They have mostly stopped asking and handle it alone', 'F'],
      ['They usually ask, and usually get it', 'S']] },
    { q: 'Affection and closeness lately:', a: [
      ['One of us wants more closeness, the other feels pressured', 'C'],
      ['Hard to feel close when we are arguing so much', 'B'],
      ['It has faded; we rarely reach for each other', 'F'],
      ['Still there, even in busy seasons', 'S']] },
    { q: 'How do arguments usually end?', a: [
      ['Someone shuts down or walks away, the other is left chasing', 'C'],
      ['Nobody wins; we are both exhausted and resentful', 'B'],
      ['They hardly happen anymore; we avoid them', 'F'],
      ['With some repair: a hug, an apology, a laugh', 'S']] },
    { q: 'How lonely do you feel in the relationship?', a: [
      ['Often. One of us always feels like the one reaching, the other always feels criticized', 'C'],
      ['Sometimes, mostly after fights', 'B'],
      ['A lot, even when we are in the same room', 'F'],
      ['Rarely', 'S']] },
    { q: 'What do you want most right now?', a: [
      ['To trust that my partner will show up when I reach for them', 'C'],
      ['To stop fighting and feel like a team again', 'B'],
      ['To feel the warmth and closeness we used to have', 'F'],
      ['To keep what we have strong as life changes', 'S']] }
  ];

  var R = {
    C: { name: 'The Chase', art: 'illos/eft-cycle.svg',
      what: 'One of you reaches harder for connection while the other pulls back to keep the peace. Each move makes sense on its own, but together they feed the loop: the more one chases, the more the other retreats.',
      under: 'The partner who reaches is often asking, "Do I matter to you? Will you be there?" The partner who steps back is often thinking, "I can\'t get this right; if I stay, it will get worse."',
      help: 'In EFT we slow these moments down, name the chase together, and help the quieter partner step in and the reaching partner soften. This is one of the patterns EFT was built for.' },
    B: { name: 'The Blame Loop', art: 'illos/couple-apart.svg',
      what: 'Both of you fight hard to be heard, and arguments become a contest about who is at fault. Conversations escalate quickly and leave you both drained.',
      under: 'Beneath the heat there are usually two people who each feel unseen, hurt, and alone, and who are protecting themselves the only way they know how.',
      help: 'EFT helps you step out of the blame game, see the cycle as the shared enemy, and talk about the softer feelings underneath, so you can be on the same team again.' },
    F: { name: 'The Big Freeze', art: 'illos/individual.svg',
      what: 'Fights have quieted, but so has closeness. You have both stopped reaching, and life runs in parallel lines. It can look calm from the outside.',
      under: 'Often both partners feel lonely and unsure whether reaching out is still safe. This pattern deserves care, because distance tends to grow when nobody names it.',
      help: 'EFT gently warms things up: we explore what made reaching feel risky, help each of you re-engage, and create new moments of real connection.' },
    S: { name: 'Steady Ground', art: 'illos/couple-together.svg',
      what: 'You can disagree and repair. When things get hard, you still find your way back to each other most of the time.',
      under: 'You have a secure base, which is a wonderful thing to protect, especially before big transitions like marriage, a move, or a new baby.',
      help: 'Couples on steady ground use EFT to deepen their bond, prepare for a new chapter, or get through a hard season before old patterns take hold.' }
  };

  var i = 0, answers = [];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function start() {
    root.innerHTML = '<p class="q-count">Ready when you are</p><h2 class="q-title">Think about the last few months together.</h2>' +
      '<p style="color:var(--muted)">There are no right or wrong answers. Pick the option that feels most true, most of the time. You can take it alone or together.</p>' +
      '<div class="hero-actions" style="margin-top:1.4rem"><button class="btn" id="q-go" type="button">Start the quiz →</button></div>';
    document.getElementById('q-go').addEventListener('click', function () { i = 0; answers = []; ask(); });
  }

  function ask() {
    var item = Q[i];
    var opts = item.a.map(function (o, k) { return '<button type="button" data-k="' + k + '">' + esc(o[0]) + '</button>'; }).join('');
    root.innerHTML = '<div class="q-progress" aria-hidden="true"><span style="width:' + Math.round(i / Q.length * 100) + '%"></span></div>' +
      '<p class="q-count">Question ' + (i + 1) + ' of ' + Q.length + '</p>' +
      '<h2 class="q-title">' + esc(item.q) + '</h2><div class="q-opts">' + opts + '</div>' +
      '<div class="q-nav">' + (i > 0 ? '<button type="button" id="q-back">← Back</button>' : '<span></span>') + '<span></span></div>';
    root.querySelectorAll('.q-opts button').forEach(function (b) {
      b.addEventListener('click', function () {
        answers[i] = item.a[+b.getAttribute('data-k')][1];
        i++; if (i < Q.length) ask(); else result();
      });
    });
    var back = document.getElementById('q-back');
    if (back) back.addEventListener('click', function () { i--; ask(); });
    var first = root.querySelector('.q-opts button'); if (first) first.focus({ preventScroll: true });
  }

  function result() {
    var c = { C: 0, B: 0, F: 0, S: 0 };
    answers.forEach(function (a) { c[a]++; });
    var key = ['C', 'B', 'F', 'S'].sort(function (x, y) { return c[y] - c[x]; })[0];
    var r = R[key];
    root.innerHTML = '<div class="q-result"><div class="q-progress" aria-hidden="true"><span style="width:100%"></span></div>' +
      '<p class="q-count">Your couple dance is…</p><p class="r-name">' + r.name + '</p>' +
      '<img class="r-art" src="' + base + r.art + '" alt="" width="600" height="420">' +
      '<h4>What it looks like</h4><p>' + esc(r.what) + '</p>' +
      '<h4>What is often underneath</h4><p>' + esc(r.under) + '</p>' +
      '<h4>How EFT can help</h4><p>' + esc(r.help) + '</p>' +
      '<div class="hero-actions" style="margin-top:1.6rem"><a class="btn" href="' + base + 'contact/index.html#book">Email for a free 15-min call</a>' +
      '<a class="btn btn-ghost" href="' + base + 'services/couples-therapy/index.html">How EFT works</a></div>' +
      '<div class="q-nav"><button type="button" id="q-again">Take it again</button><span></span></div>' +
      '<p class="q-disclaimer">This quiz is for reflection only and is not a diagnosis. If you ever feel unsafe with your partner, couples therapy is not the right first step; please reach out for individual support, or call 911 in an emergency.</p></div>';
    document.getElementById('q-again').addEventListener('click', start);
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  start();
})();
