(function () {
  'use strict';

  var form = document.getElementById('postForm');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var data = new FormData(form);
    var title = String(data.get('title') || '').trim();
    var category = String(data.get('category') || '').trim();
    var city = String(data.get('city') || '').trim();
    var desc = String(data.get('desc') || '').trim();
    var contact = String(data.get('contact') || '').trim();
    var rewardType = String(data.get('rewardType') || 'cash');
    var amount = parseInt(data.get('rewardValue'), 10);
    if (isNaN(amount) || amount < 0) amount = 0;

    var dueKey = String(data.get('due') || 'week');
    var dueMap = { today: 'Today', week: 'This week', later: 'Flexible' };
    var dueOrderMap = { today: 0, week: 1, later: 2 };

    var reward;
    if (rewardType === 'cash') {
      reward = '$' + amount;
    } else if (rewardType === 'tokens') {
      reward = amount + ' LT';
    } else {
      var tokenAmount = amount > 0 ? amount : 5;
      reward = 'FREE + ' + tokenAmount + ' LT';
      amount = tokenAmount;
    }

    var item = {
      id: 'posted-' + Date.now(),
      title: title,
      category: category,
      city: city,
      desc: contact ? desc + ' Contact: ' + contact : desc,
      reward: reward,
      rewardType: rewardType,
      rewardValue: amount,
      due: dueMap[dueKey] || 'Flexible',
      dueKey: dueKey,
      dueOrder: dueOrderMap[dueKey] != null ? dueOrderMap[dueKey] : 2,
      posted: 'Just now',
      age: -1
    };

    try {
      var existing = [];
      var raw = window.localStorage.getItem('link1_posts');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      }
      existing.unshift(item);
      window.localStorage.setItem('link1_posts', JSON.stringify(existing.slice(0, 30)));
    } catch (error) {
      // Continue with the redirect even when browser storage is unavailable.
    }

    window.location.href = 'errands.html?posted=1';
  });
})();
