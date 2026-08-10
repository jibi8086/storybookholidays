import en from './en';
import ar from './ar';
import fr from './fr';
import de from './de';
import es from './es';

const catalogs = { en, ar, fr, de, es };

export const getCatalog = (locale) => catalogs[locale] || catalogs.en;

export default catalogs;
