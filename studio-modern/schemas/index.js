// Preserve the schema type and field names used by the existing Content Lake
// documents and Gatsby GraphQL queries. These are not new content types.
import category from './documents/category.js'
import person from './documents/person.js'
import sampleProject from './documents/sampleProject.js'
import siteSettings from './documents/siteSettings.js'

import bioPortableText from './objects/bioPortableText.js'
import figure from './objects/figure.js'
import projectMember from './objects/projectMember.js'
import projectPortableText from './objects/projectPortableText.js'
import simplePortableText from './objects/simplePortableText.js'

export default [
  bioPortableText,
  figure,
  projectMember,
  projectPortableText,
  simplePortableText,
  category,
  person,
  sampleProject,
  siteSettings,
]
