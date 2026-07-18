import { MapeoManager } from '@comapeo/core'
import createFastifyPlugin from 'fastify-plugin'

/** @import { FastifyPluginAsync } from 'fastify' */

/**
 * Either options to construct a `MapeoManager` with, or an
 * externally-constructed manager to use instead. The latter allows tests
 * (e.g. cross-version sync tests in comapeo-core) to run this server against
 * a different version of `@comapeo/core` than the one this package depends
 * on.
 *
 * @typedef {(
 *   Omit<ConstructorParameters<typeof MapeoManager>[0], 'fastify'> |
 *   { comapeo: MapeoManager }
 * )} ComapeoPluginOptions
 */

/** @type {FastifyPluginAsync<ComapeoPluginOptions>} */
const comapeoPlugin = async (fastify, opts) => {
  const comapeo =
    'comapeo' in opts ? opts.comapeo : new MapeoManager({ ...opts, fastify })
  fastify.decorate('comapeo', comapeo)
}

export default createFastifyPlugin(comapeoPlugin, { name: 'comapeo' })
