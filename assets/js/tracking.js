/**
 * Qwikvibe Tracking & Staging Noindex Guard
 * - GTM loads ONLY on the live production hostname when gtmId is configured.
 * - Never loads on localhost, 127.0.0.1, *.pages.dev, or staging hosts.
 */
(function (window, document) {
  'use strict';

  var defaultConfig = {
    liveHost: 'qwikvibe.flybirdmedia.store',
    gtmId: '' // Set GTM-XXXXXXX in production config when ready
  };

  var config = Object.assign({}, defaultConfig, window.QWIKVIBE_CONFIG || {});
  var hostname = (window.location && window.location.hostname) || '';
  var isProduction = hostname === config.liveHost;

  // Enforce noindex meta tag on any non-production host (staging / preview / local)
  if (!isProduction && document.head) {
    var existingRobots = document.querySelector('meta[name="robots"]');
    if (!existingRobots) {
      var meta = document.createElement('meta');
      meta.name = 'robots';
      meta.content = 'noindex, nofollow';
      document.head.appendChild(meta);
    }
  }

  window.dataLayer = window.dataLayer || [];

  // Load Google Tag Manager ONLY in production and when GTM ID is non-empty
  if (isProduction && config.gtmId && /^GTM-[A-Z0-9]+$/i.test(config.gtmId)) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var firstScript = document.getElementsByTagName('script')[0];
    var gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(config.gtmId);
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(gtmScript, firstScript);
    } else if (document.head) {
      document.head.appendChild(gtmScript);
    }

    // Body noscript fallback helper
    document.addEventListener('DOMContentLoaded', function () {
      if (!document.body || document.getElementById('gtm-noscript-frame')) return;
      var noscript = document.createElement('noscript');
      var iframe = document.createElement('iframe');
      iframe.id = 'gtm-noscript-frame';
      iframe.src = 'https://www.googletagmanager.com/ns.html?id=' + encodeURIComponent(config.gtmId);
      iframe.height = '0';
      iframe.width = '0';
      iframe.style.display = 'none';
      iframe.style.visibility = 'hidden';
      noscript.appendChild(iframe);
      document.body.insertBefore(noscript, document.body.firstChild);
    });
  }

  function pushEvent(eventName, payload) {
    if (!isProduction) return;
    var data = Object.assign({ event: eventName }, payload || {});
    window.dataLayer.push(data);
  }

  window.qwikvibeTrack = {
    generateLead: function (details) {
      pushEvent('generate_lead', details);
    },
    clickWhatsapp: function (details) {
      pushEvent('click_whatsapp', details);
    },
    clickCall: function (details) {
      pushEvent('click_call', details);
    },
    viewItem: function (item, value) {
      pushEvent('view_item', {
        ecommerce: {
          currency: 'INR',
          value: Number(value || (item && item.price) || 0),
          items: item ? [item] : []
        }
      });
    },
    addToCart: function (item, value) {
      pushEvent('add_to_cart', {
        ecommerce: {
          currency: 'INR',
          value: Number(value || (item && item.price * (item.quantity || 1)) || 0),
          items: item ? [item] : []
        }
      });
    },
    beginCheckout: function (items, value) {
      pushEvent('begin_checkout', {
        ecommerce: {
          currency: 'INR',
          value: Number(value || 0),
          items: Array.isArray(items) ? items : []
        }
      });
    },
    purchase: function (params) {
      var data = params || {};
      pushEvent('purchase', {
        ecommerce: {
          transaction_id: data.transaction_id || '',
          value: Number(data.value || 0),
          currency: 'INR',
          items: Array.isArray(data.items) ? data.items : []
        }
      });
    }
  };
})(window, document);
