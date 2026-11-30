/**
 * Qwikvibe JSON-LD Structured Data Helpers & Templates
 * Fill in the business placeholders (phone, address, hours, socials) once confirmed.
 */
(function (window, document) {
  'use strict';

  var LIVE_DOMAIN = 'https://qwikvibe.flybirdmedia.store';

  function injectJsonLd(schemaObj) {
    if (!document.head || !schemaObj) return;
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemaObj);
    document.head.appendChild(script);
  }

  var QwikvibeSchema = {
    organizationTemplate: function () {
      return {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': LIVE_DOMAIN + '/#organization',
        name: 'Qwikvibe',
        url: LIVE_DOMAIN,
        logo: LIVE_DOMAIN + '/Qwikvibe%20(2)-09.png',
        telephone: '+91-XXXXXXXXXX',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '[STREET ADDRESS]',
          addressLocality: '[CITY]',
          addressRegion: '[STATE]',
          postalCode: '[PINCODE]',
          addressCountry: 'IN'
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '18:00'
          }
        ],
        sameAs: [
          'https://www.instagram.com/qwikvibe',
          'https://www.facebook.com/QWIKVIBE'
        ]
      };
    },

    productTemplate: function (product) {
      var p = product || {};
      return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: p.name || 'Qwikvibe Monkfruit-Infused Whey Protein Oats',
        image: p.image || [LIVE_DOMAIN + '/banner%202.png'],
        description: p.description || '21g whey protein oats infused with natural monkfruit and zero refined sugar.',
        sku: p.sku || 'QWIKVIBE-SKU',
        brand: {
          '@type': 'Brand',
          name: 'Qwikvibe'
        },
        offers: {
          '@type': 'Offer',
          url: p.url || LIVE_DOMAIN + '/products',
          priceCurrency: 'INR',
          price: p.price || '0',
          availability: p.inStock === false
            ? 'https://schema.org/OutOfStock'
            : 'https://schema.org/InStock'
        }
      };
    },

    breadcrumbList: function (items) {
      return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: (items || []).map(function (item, idx) {
          return {
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            item: item.url.indexOf('http') === 0 ? item.url : LIVE_DOMAIN + item.url
          };
        })
      };
    },

    faqPage: function (faqs) {
      return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (faqs || []).map(function (faq) {
          return {
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer
            }
          };
        })
      };
    },

    inject: injectJsonLd
  };

  window.QwikvibeSchema = QwikvibeSchema;
})(window, document);
