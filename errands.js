(function () {
  'use strict';

  var baseErrands = [
    { id: 'e1', category: 'Pickup & Delivery', city: 'Hong Kong', reward: '$28', rewardType: 'cash', rewardValue: 28, title: 'Collect a parcel from the locker', desc: 'Pick up one medium parcel from the locker near Central station and bring it to my office reception.', due: 'Today, 5:00 pm', posted: '2 hours ago', dueKey: 'today', dueOrder: 1, age: 1 },
    { id: 'e2', category: 'Waiting in Line', city: 'Macau', reward: 'FREE + 12 LT', rewardType: 'free', rewardValue: 12, title: 'Queue for a popular bakery', desc: 'Need a local to join the queue and pick up two boxes. Happy to offer Link Tokens and a coffee.', due: 'Saturday, 8:00 am', posted: '5 hours ago', dueKey: 'week', dueOrder: 2, age: 2 },
    { id: 'e3', category: 'Office Errands', city: 'Shenzhen', reward: '$52', rewardType: 'cash', rewardValue: 52, title: 'Drop off documents near the office', desc: 'Two envelopes to hand in before the end of the day. Pickup is close to the business district.', due: 'Today, 3:30 pm', posted: '1 day ago', dueKey: 'today', dueOrder: 3, age: 3 },
    { id: 'e4', category: 'Groceries', city: 'Guangzhou', reward: '20 LT', rewardType: 'tokens', rewardValue: 20, title: 'Help with a small grocery run', desc: 'Pick up five items from the corner market. I will send the list and pay by Link Tokens of Appreciation.', due: 'Tomorrow, 10:00 am', posted: '1 day ago', dueKey: 'week', dueOrder: 4, age: 4 },
    { id: 'e5', category: 'Pet Care', city: 'Zhuhai', reward: '$35', rewardType: 'cash', rewardValue: 35, title: 'Walk my dog for 30 minutes', desc: 'Friendly dog, easy route around the park. Flexible afternoon slot for a local and reliable walker.', due: 'Due Friday', posted: '2 days ago', dueKey: 'week', dueOrder: 5, age: 5 },
    { id: 'e6', category: 'Home Help', city: 'Hangzhou', reward: '$45', rewardType: 'cash', rewardValue: 45, title: 'Assemble a small bookshelf', desc: 'Flat-pack shelf, tools included. Looking for a careful local with 30 minutes to spare this weekend.', due: 'Due Sunday', posted: '2 days ago', dueKey: 'week', dueOrder: 6, age: 6 },
    { id: 'e7', category: 'Pharmacy Runs', city: 'XiAn', reward: '12 LT', rewardType: 'tokens', rewardValue: 12, title: 'Pick up a prescription', desc: 'Simple pickup from a pharmacy downtown. I can share the details by message and repay with tokens.', due: 'Today, 4:00 pm', posted: '3 days ago', dueKey: 'today', dueOrder: 7, age: 7 },
    { id: 'e8', category: 'Moving Help', city: 'Beijing', reward: '30 LT', rewardType: 'tokens', rewardValue: 30, title: 'Help move two boxes upstairs', desc: 'Two light boxes from the lobby to the third floor. Lift available, so no heavy work needed.', due: 'Tomorrow, 2:00 pm', posted: '4 days ago', dueKey: 'week', dueOrder: 8, age: 8 },
    { id: 'e9', category: 'Pickup & Delivery', city: 'Shanghai', reward: '$22', rewardType: 'cash', rewardValue: 22, title: 'Return two items to the store', desc: 'Need a quick return at the nearby shop. I will provide the receipts and a short note.', due: 'Today, 6:30 pm', posted: '5 days ago', dueKey: 'today', dueOrder: 9, age: 9 },
    { id: 'e10', category: 'Groceries', city: 'Hanoi Vietnam', reward: '$18', rewardType: 'cash', rewardValue: 18, title: 'Pick up fresh fruit from the market', desc: 'A short market run for fruit and milk. I will send the exact list and meet you at the entrance.', due: 'Tomorrow, 9:00 am', posted: '5 days ago', dueKey: 'week', dueOrder: 10, age: 10 },
    { id: 'e11', category: 'Pet Care', city: 'HCMC Vietnam', reward: '18 LT', rewardType: 'tokens', rewardValue: 18, title: 'Check in on my cat tonight', desc: 'Fifteen-minute visit to feed and check on a calm indoor cat. Link Tokens offered as appreciation.', due: 'Tonight, 9:00 pm', posted: '6 days ago', dueKey: 'today', dueOrder: 11, age: 11 },
    { id: 'e12', category: 'Pharmacy Runs', city: 'Bangkok Thailand', reward: '$26', rewardType: 'cash', rewardValue: 26, title: 'Pick up a small pharmacy order', desc: 'One prepared package from a pharmacy near the office. Easy pickup with a short confirmation message.', due: 'Due Monday', posted: '1 week ago', dueKey: 'later', dueOrder: 12, age: 12 },
    { id: 'e13', category: 'Waiting in Line', city: 'KL Malaysia', reward: 'FREE + 15 LT', rewardType: 'free', rewardValue: 15, title: 'Queue for a limited-time food stall', desc: 'Join the queue and pick up two takeaway boxes. Happy to say thanks with Link Tokens.', due: 'Saturday, 11:00 am', posted: '1 week ago', dueKey: 'week', dueOrder: 13, age: 13 },
    { id: 'e14', category: 'Pickup & Delivery', city: 'Singapore', reward: 'FREE + 10 LT', rewardType: 'free', rewardValue: 10, title: 'Collect a handmade card', desc: 'A small envelope is waiting at the front desk. Happy to say thanks with Link Tokens.', due: 'Due Saturday', posted: '1 week ago', dueKey: 'week', dueOrder: 14, age: 14 },
    { id: 'e15', category: 'Office Errands', city: 'Dubai UAE', reward: '$68', rewardType: 'cash', rewardValue: 68, title: 'Deliver documents to a nearby office', desc: 'One document folder to hand in before close of business. Pickup is near the metro station.', due: 'Due Tuesday', posted: '1 week ago', dueKey: 'later', dueOrder: 15, age: 15 },
    { id: 'e16', category: 'Home Help', city: 'USA', reward: '$60', rewardType: 'cash', rewardValue: 60, title: 'Water plants while I am away', desc: 'Three houseplants need a quick visit twice this week. Clear instructions and key handover provided.', due: 'Due next week', posted: '2 weeks ago', dueKey: 'later', dueOrder: 16, age: 16 }
  ];

  var form = document.getElementById('filterForm');
  var results = document.getElementById('errandResults');
  var countLabel = document.getElementById('resultsCount');
  var emptyState = document.getElementById('emptyState');
  var successNote = document.getElementById('postSuccess');
  var resetButton = document.getElementById('resetFilters');

  if (!form || !results) return;

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadPostedErrands() {
    try {
      var raw = window.localStorage.getItem('link1_posts');
      if (!raw) return [];
      var saved = JSON.parse(raw);
      if (!Array.isArray(saved)) return [];
      return saved.map(function (item, index) {
        return {
          id: item.id || 'posted-' + index,
          category: item.category || 'Other',
          city: item.city || 'Hong Kong',
          reward: item.reward || 'FREE',
          rewardType: item.rewardType || 'free',
          rewardValue: Number(item.rewardValue) || 0,
          title: item.title || 'New errand',
          desc: item.desc || '',
          due: item.due || 'Flexible',
          posted: item.posted || 'Just now',
          dueKey: item.dueKey || 'later',
          dueOrder: Number(item.dueOrder) || 13 + index,
          age: -1 - index
        };
      });
    } catch (error) {
      return [];
    }
  }

  var allErrands = baseErrands.concat(loadPostedErrands());

  function pinIcon() {
    return '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 2a6 6 0 0 0-6 6c0 4.2 5.1 9.4 5.3 9.6a1 1 0 0 0 1.4 0C10.9 17.4 16 12.2 16 8a6 6 0 0 0-6-6Zm0 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>';
  }

  function cardHtml(item) {
    var rewardClass = item.rewardType === 'cash' ? 'reward' : 'reward tokens';
    return '<article class="errand-card">' +
      '<div class="errand-top"><span class="tag">' + escapeHtml(item.category) + '</span>' +
      '<span class="' + rewardClass + '">' + escapeHtml(item.reward) + '</span></div>' +
      '<h3><a href="errands.html">' + escapeHtml(item.title) + '</a></h3>' +
      '<p class="errand-desc">' + escapeHtml(item.desc) + '</p>' +
      '<div class="errand-meta">' +
        '<span>' + pinIcon() + escapeHtml(item.city) + '</span>' +
        '<span>Due: ' + escapeHtml(item.due) + '</span>' +
        '<span>Posted: ' + escapeHtml(item.posted) + '</span>' +
      '</div>' +
      '<div class="card-actions"><a class="accept-link" href="post.html">Sign up to accept</a></div>' +
      '</article>';
  }

  function fieldValue(name) {
    var control = form.elements[name];
    return control ? String(control.value || '').trim() : '';
  }

  function applyFilters() {
    var keyword = fieldValue('search').toLowerCase();
    var category = fieldValue('category');
    var city = fieldValue('city');
    var rewardType = fieldValue('rewardType');
    var minReward = parseFloat(fieldValue('minReward'));
    var maxReward = parseFloat(fieldValue('maxReward'));
    var due = fieldValue('due');
    var sort = fieldValue('sort') || 'newest';

    var filtered = allErrands.filter(function (item) {
      var haystack = (item.title + ' ' + item.desc + ' ' + item.category + ' ' + item.city).toLowerCase();
      if (keyword && haystack.indexOf(keyword) === -1) return false;
      if (category && item.category !== category) return false;
      if (city && item.city !== city) return false;
      if (rewardType && item.rewardType !== rewardType) return false;
      if (!isNaN(minReward) && item.rewardValue < minReward) return false;
      if (!isNaN(maxReward) && item.rewardValue > maxReward) return false;
      if (due === 'today' && item.dueKey !== 'today') return false;
      if (due === 'week' && item.dueKey !== 'today' && item.dueKey !== 'week') return false;
      return true;
    });

    filtered.sort(function (a, b) {
      if (sort === 'reward_high') return b.rewardValue - a.rewardValue || a.age - b.age;
      if (sort === 'reward_low') return a.rewardValue - b.rewardValue || a.age - b.age;
      if (sort === 'due_soon') return a.dueOrder - b.dueOrder || a.age - b.age;
      return a.age - b.age;
    });

    results.innerHTML = filtered.map(cardHtml).join('');
    countLabel.textContent = filtered.length + (filtered.length === 1 ? ' open errand found' : ' open errands found');
    emptyState.style.display = filtered.length ? 'none' : 'block';
  }

  function prefillFromUrl() {
    var params = new URLSearchParams(window.location.search);
    ['search', 'city', 'category', 'rewardType', 'minReward', 'maxReward', 'due', 'sort'].forEach(function (name) {
      var value = params.get(name);
      if (value && form.elements[name]) form.elements[name].value = value;
    });
    if (params.get('posted') === '1' && successNote) successNote.style.display = 'block';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    applyFilters();
  });

  resetButton.addEventListener('click', function () {
    form.reset();
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', 'errands.html');
    }
    applyFilters();
  });

  prefillFromUrl();
  applyFilters();
})();
