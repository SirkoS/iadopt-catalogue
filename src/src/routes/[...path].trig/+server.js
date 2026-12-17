import { getRaw } from '#lib/store/variable.js';

export const prerender = 'auto';


/** @type {import('./$types').RequestHandler} */
export async function GET({ params }) {

  // retrieve file content
  const raw = await getRaw( params.path + '.trig' );

  return new Response( raw, {
    headers: {
      'Content-Type': 'application/trig'
    }
  });

};
