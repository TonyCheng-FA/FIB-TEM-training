// One GA4 stream for the public training pages. Local copies stay offline.
(() => {
  'use strict';
  if (location.origin !== 'https://tonycheng-fa.github.io' || window.__trainingGA) return;
  const page = document.currentScript.dataset.page;
  if (!['home', 'fib', 'tem'].includes(page)) return;
  window.__trainingGA = true;

  const id = 'G-NKVRP09YQ4';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  // config sends the only page_view. Keep URL parameters out of reports.
  gtag('config', id, {
    page_location: location.origin + location.pathname.replace(/\/index\.html$/, '/'),
    page_referrer: document.referrer.split(/[?#]/)[0],
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.referrerPolicy = 'origin';
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  let blocked = false;
  tag.onerror = () => { blocked = true; };
  document.head.append(tag);

  // Only named controls, never text, coordinates, specimen values or user IDs.
  const send = action => {
    if (action && !blocked) gtag('event', page + '_' + action, { send_to: id });
  };
  const listen = (type, fn, capture = false) => document.addEventListener(type, e => {
    if (e.isTrusted && !e.defaultPrevented && e.target instanceof Element) fn(e.target);
  }, capture);
  if (page === 'home') {
    listen('click', el => {
      if (el.closest('a.FIB')) send('open_fib');
      if (el.closest('a.TEM')) send('open_tem');
    });
    return;
  }

  const fib = page === 'fib';
  const tabs = fib ? ['angle','trench','step','gis','needle','post','view','show','help']
                   : ['path','mode','diff','cont','eds','loss','help'];
  const buttons = fib ? {
    'b-flowdemo':'demo_start', 'stop46':'demo_stop', 'b-guided':'guided', 'b-free':'free',
    'chip70':'sample_reset', 'b-play':'play', 'b-pause':'pause', 'b-replay':'replay',
    'b-gisin':'gis_insert', 'b-gisin2':'gis_insert_pt', 'b-gisout':'gis_retract',
    'b-ebid':'deposit_pt', 'b-ibid':'deposit_cw', 'b-depdemo':'demo_deposition',
    'nd-in':'probe_extend', 'nd-out':'probe_retract', 'b-contact':'probe_contact',
    'b-weld':'probe_weld', 'b-cut':'probe_cut', 'b-lift':'probe_lift', 'b-demo':'demo_lift',
    'b-pgo':'grid_move', 'b-pweld':'grid_weld', 'b-pfree':'grid_release',
    'b-pa':'polish_a', 'b-pb':'polish_b', 'demo7':'demo_polish', 'b-align':'align',
    'b-to0':'stage_tilt', 'b-totheta':'stage_tilt', 'b-fine77':'stage_tilt',
    'b-r0':'stage_rotate', 'b-r90':'stage_rotate', 'b-half77':'stage_rotate'
  } : {
    'b-img':'imaging', 'b-dif':'diffraction', 'b-bfpview':'back_focal_plane',
    'b-bf':'bright_field', 'b-dfp':'dark_field', 'b-dfm':'dark_field', 'apExit':'aperture_out',
    'astig4':'astigmatism', 'move6':'stage_z', 'comp6':'refocus', 'zero6':'reset_focus',
    'dual4':'compare', 'pin4':'pin', 'insetbig':'expand', 'scan4':'scan_toggle',
    'tilt5':'stage_tilt', 'zero5':'zone_reset', 'b-zero':'stage_reset', 'full6':'full_spectrum'
  };
  const controls = fib ? {
    tilt:'stage_tilt', rot:'stage_rotate', wd:'stage_z', sx:'stage_xy', sy:'stage_xy',
    'p-W':'trench_size', 'p-L':'trench_size', 'p-D':'trench_size', 'p-P':'trench_size',
    'p-T':'trench_size', 't-z':'target_depth', 't-x':'target_xy', 't-y':'target_xy',
    'n-az':'probe_angle', 'n-el':'probe_angle', angle7:'polish_angle', prog:'scrub'
  } : {
    alpha:'stage_tilt', beta:'stage_tilt', apx:'aperture_move', apy:'aperture_move',
    camL:'camera_length', thk:'thickness', z6:'stage_z', df4:'focus', k5:'kikuchi',
    'c-ew':'ewald', 'c-rod':'relrod', 'c-idx':'indices', 'c-forb':'forbidden',
    en6:'energy', slit6:'slit', pos6:'beam_position', diam6:'beam_size', ang6:'beam_angle',
    sadchk:'selected_area', 'c-post':'grid_toggle'
  };
  const lookup = (map, key) => Object.prototype.hasOwnProperty.call(map, key) && map[key];
  // Change fires on slider commit, not on every input frame.
  listen('change', el => send(lookup(controls, el.id)));
  listen('pointerdown', el => {
    if (fib && el.closest('#s-needle .jog button:enabled')) send('probe_move');
    if (!fib && el.id === 'padT7') send('aperture_move');
  }, true);
  if (fib) {
    // Direct selection and guided "next" dispatch only when a step starts.
    document.addEventListener('training-step', e => {
      const step = ['mark','protection','trench','u_cut','coarse','fine','j_cut'][e.detail];
      if (step) send('step_' + step);
    });
  }
  listen('click', el => {
    const b = el.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (b.closest('#tabs') && tabs.includes(d.t)) return send('tab_' + d.t);
    if (lookup(buttons, b.id)) return send(buttons[b.id]);
    if (fib) {
      if (['front','ebeam','ibeam','reset','needle','post','postface','under'].includes(d.v))
        return send('view_' + d.v);
      if (d.nudge) return send(lookup(controls, d.nudge));
      if (d.axis) return send('axis_lock');
      return;
    }
    if (['eds','stem','nbd'].includes(d.v)) return send(d.v);
    if (d.kind) return send(['eels','gif','eftem'][d.kind]);
    if (d.lesson) return send(d.lesson === 'focus' ? 'lesson_focus' : 'lesson_contrast');
    if (d.work7) return send(d.work7 === 'ap' ? 'tool_aperture' : 'tool_stage');
    if (d.delta || d.deg) return send(b.closest('#apT7') ? 'aperture_move' : 'stage_tilt');
    if (d.m || d.c || d.sample) return send('crystal');
    if (d.s || d.shape) return send('shape');
    const keys = {z:'zone_axis', k:'voltage', t5:'thickness', v:'magnification',
      o:'objective_aperture', area:'selected_area', r:'aperture_size', focus:'focus',
      band:'energy_band', area6:'material', site:'beam_position', d:'detector'};
    for (const key of Object.keys(keys)) if (d[key]) return send(keys[key]);
  });
})();
