/*
 * File: app.js
Project: COMP2003HK - Group Project
 * Team / Author: Mandy Ngan Man Tik - Group 2
 * Date: 2027-01-01
 * Description: Client-side logic for the eForm selection state, dynamic
 *              theme switching, and storefront preview generation.
 */

let currentCategory = 'organic';
let selectedFeatures = [
  '100% pesticide-free & natural organic',
  'Freshly harvested every morning',
  'Family-grown with care for local neighbours'
];

// Switches CSS variable classes on <body> to update colours instantly
function applyTheme(themeName, btnEl) {
  document.body.classList.remove('theme-wood', 'theme-minimal');
  if (themeName === 'wood') document.body.classList.add('theme-wood');
  if (themeName === 'minimal') document.body.classList.add('theme-minimal');

  document.querySelectorAll('.demo-chip').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  document.querySelectorAll('[data-theme]').forEach(card => {
    card.classList.toggle('selected', card.getAttribute('data-theme') === themeName);
  });
}

// Updates active theme card inside Step 3 of the eForm
function pickThemeCard(btn, themeName) {
  document.querySelectorAll('[data-theme]').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  applyTheme(themeName, null);
}

// Tracks the selected shop category (organic, craft, or food)
function selectType(btn, type) {
  currentCategory = type;
  btn.parentElement.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

// Adds or removes selling points chosen by the seller
function toggleFeature(btn, text) {
  btn.classList.toggle('selected');
  if (selectedFeatures.includes(text)) {
    selectedFeatures = selectedFeatures.filter(item => item !== text);
  } else {
    selectedFeatures.push(text);
  }
}

// Populates the Buyer Homepage preview using the seller's eForm selections
function buildStorefront() {
  const shopName = document.getElementById('shopNameInput').value.trim() || "Granny Fong's Organic Farm";

  document.getElementById('shopTagline').textContent = `Local roots. Real care. · ${shopName}`;
  document.querySelectorAll('.shopNameText').forEach(el => {
    el.textContent = shopName;
  });

  if (currentCategory === 'organic') {
    document.getElementById('shopHeadline').innerHTML = 'Fresh Harvest.<br>Local Hearts.';
    document.getElementById('shopStory').textContent =
      `${shopName} is a family-run farm rooted in Yuen Long. We harvest chemical-free vegetables every morning so your family can enjoy truly fresh local produce.`;
  } else if (currentCategory === 'craft') {
    document.getElementById('shopHeadline').innerHTML = 'Handmade Warmth.<br>Eco Craft.';
    document.getElementById('shopStory').textContent =
      `${shopName} brings together local neighbours and seniors to craft everyday items using recycled materials—giving every piece a second life and a story.`;
  } else {
    document.getElementById('shopHeadline').innerHTML = 'Homestyle Taste.<br>Naturally Made.';
    document.getElementById('shopStory').textContent =
      `${shopName} preserves traditional homemade recipes using fresh local ingredients with no unnecessary additives, delivering comforting flavours to your home.`;
  }

  const listEl = document.getElementById('sellingPointsList');
  listEl.innerHTML = '';
  const items = selectedFeatures.length > 0 ? selectedFeatures : ['Locally made with care and quality'];
  items.forEach(text => {
    const li = document.createElement('li');
    li.textContent = text;
    listEl.appendChild(li);
  });

  showBuyer();
}

function showBuyer() {
  document.getElementById('formView').classList.add('hidden');
  document.getElementById('buyerView').classList.remove('hidden');
  document.getElementById('toggleViewBtn').textContent = 'Back to eForm';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showForm() {
  document.getElementById('buyerView').classList.add('hidden');
  document.getElementById('formView').classList.remove('hidden');
  document.getElementById('toggleViewBtn').textContent = 'Preview Storefront';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleView() {
  const isFormHidden = document.getElementById('formView').classList.contains('hidden');
  if (isFormHidden) showForm();
  else buildStorefront();
}