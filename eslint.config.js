import {
  defineConfig,
<<<<<<< HEAD
  globalIgnores,
} = require('eslint/config');
=======
} from 'eslint/config';
>>>>>>> 0a29755 (v7.8.0...v7.9.0)

import config from '@kellyselden/eslint-config';

export default defineConfig([
  config,

  globalIgnores([
    'files/',
  ]),
]);
