import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import {
  buildSupplierAutomationNavigation,
  isSupplierDetailContext,
} from '../../../react/pages/supplierAutomation.js';

const details = fs.readFileSync(new URL('../../../react/pages/details.js', import.meta.url), 'utf8');

test('Automatizar opens the existing integrations hub filtered to supplier and scoped to the supplier id', () => {
  assert.deepEqual(buildSupplierAutomationNavigation({id: 12, name: '  Fornecedor   X '}), [
    'IntegrationsPage',
    {category: 'supplier', peopleId: '12', peopleName: 'Fornecedor X'},
  ]);
  assert.equal(buildSupplierAutomationNavigation({'@id': '/people/45'})[1].peopleId, '45');
  assert.equal(buildSupplierAutomationNavigation({}), null);
});

test('the button only shows in the provider context of the details screen', () => {
  assert.equal(isSupplierDetailContext('provider'), true);
  assert.equal(isSupplierDetailContext('providers'), true);
  assert.equal(isSupplierDetailContext('clients'), false);
  assert.match(details, /isSupplierDetailContext\(detailContext\)/);
  assert.match(details, /buildSupplierAutomationNavigation\(client\)/);
});
