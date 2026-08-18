import * as l from './node_modules/lucide-react/dist/esm/lucide-react.mjs';
const wanted = ['Bell','X','Minus','Plus','ShoppingBag','ChevronDown','MessageCircle','FlaskConical','Music2','Instagram'];
const found = wanted.filter(k => k in l);
const missing = wanted.filter(k => !(k in l));
console.log('FOUND:', found.join(', '));
console.log('MISSING:', missing.join(', '));
