// "Automatizar" shortcut of the supplier registration (ui-providers#14). It opens the existing integrations hub
// (ui-common IntegrationsPage) filtered to supplier integrations and scoped to this supplier; nothing is duplicated.

export const SUPPLIER_AUTOMATION_ROUTE = 'IntegrationsPage';

export const isSupplierDetailContext = detailContext =>
  ['provider', 'providers'].includes(String(detailContext || '').toLowerCase());

/** Returns [routeName, params] for navigation.navigate, or null when the supplier has no id yet. */
export const buildSupplierAutomationNavigation = client => {
  const peopleId = String(client?.id || client?.['@id'] || '').split('/').pop().replace(/\D+/g, '');
  if (!peopleId) {
    return null;
  }

  return [
    SUPPLIER_AUTOMATION_ROUTE,
    {
      category: 'supplier',
      peopleId,
      peopleName: String(client?.name || '').replace(/\s+/g, ' ').trim(),
    },
  ];
};
