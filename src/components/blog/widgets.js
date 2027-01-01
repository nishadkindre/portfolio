// Interactive pieces a post can embed with: <div data-widget="name"></div>
// Each one is loaded only when a post that uses it is opened.
import { lazy } from 'react';

export const widgets = {
  'bill-calculator': lazy(() => import('./BillCalculator'))
};
