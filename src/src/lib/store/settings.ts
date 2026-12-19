import { promises as Fs } from 'node:fs';
import Path from 'node:path';
import { parse } from 'yaml';
import getRootPath from './settings/getRootPath';

export type SettingsType = {
  /** title on top of the page */
  title: string;
  /** subtitle shown directly below the title */
  subtitle: string;
  /** footer */
  footer: string;
  /** supported formats */
  formats: ('ttl' | 'trig' | 'nq')[];
  /** visualization settings */
  vis: {
    /** mode of rendering */
    mode: ('hor' | 'ver'),
    /** order of components */
    order: 'pomsc',
  }
}

// memoization and default settings
let SETTINGS : SettingsType = {
  title:    'IAdopt Catalogue',
  subtitle: 'Collection of IAdopt Variables',
  footer:   '&copy; 2026 I-ADOPT. All rights reserved.',

  formats:  [ 'ttl', 'trig', 'nq' ],
  vis: {
    mode: 'hor',
    order: 'pomsc',
  }
};
let SETTINGS_LOADED = false;

// root path for TTL files & config
export const PATH_ROOT = getRootPath();

/**
 * load config
 */
export async function getSettings() {

  // short-circuit
  if( SETTINGS_LOADED ) {
    return SETTINGS;
  }

  let filePath;
  try {

    // path to file
    filePath = Path.join( PATH_ROOT, '.iadopt-catalogue.yml' );

    // retrieve file content
    const raw = await Fs.readFile( filePath, 'utf8' );
    const loadedSettings = await parse( raw );

    // update memorized settings
    SETTINGS = {
      ... SETTINGS,
      ... loadedSettings,
      vis: {
        ... SETTINGS.vis,
        ... loadedSettings?.vis
      },

      // prevent some injections
      formats: loadedSettings?.formats?.filter( (f: string) => SETTINGS.formats.includes( f ) ) || SETTINGS.formats,

    };
    SETTINGS_LOADED = true;

    return SETTINGS;

  } catch {
    console.error( `Could not find configuration at ${filePath}. Using defaults.` );
    return SETTINGS;
  }

}
